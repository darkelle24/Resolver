using System.Diagnostics;
using System.Text.Json;
using VMRuntime;
using VMRuntime.Diagnostics;

internal static class ProfileTests
{
    private static readonly VmExecutionOptions Enabled = new() { Profile = true };
    private const string Loop = """
        {"operation":"sequence","steps":[
          {"operation":"set_local","name":"i","value":0},
          {"operation":"while","condition":{"operation":"less_than","left":{"operation":"get_local","name":"i"},"right":12},
           "body":{"operation":"sequence","steps":[
             {"operation":"if","condition":{"operation":"less_than","left":{"operation":"get_local","name":"i"},"right":4},
              "then":{"operation":"array","items":[1,2,3,4,5,6]},"else":{"operation":"array","items":[7,8]}},
             {"operation":"set_local","name":"i","value":{"operation":"add","left":{"operation":"get_local","name":"i"},"right":1}}]}},
          {"operation":"get_local","name":"i"}]}
        """;
    private const string Branch = """
        {"operation":"if","condition":true,"then":{"operation":"multiply","left":7,"right":3},"else":{"variable":"unused"}}
        """;

    internal static void Register(Action<string, Action> test)
    {
        test("profile is opt-in and preserves typed output and callback order", () =>
        {
            var engine = new VmEngine();
            var calls = new List<string>();
            engine.RegisterFunction("first", _ => { calls.Add("first"); return DynValue.FromInt(7); });
            engine.RegisterFunction("second", _ => { calls.Add("second"); return DynValue.FromInt(8); });
            var script = Compile(engine, """
                {"operation":"add","left":{"operation":"call","function":"first"},"right":{"operation":"call","function":"second"}}
                """);
            var plain = engine.Execute(script);
            Check(calls.SequenceEqual(["first", "second"]));
            calls.Clear();
            var profiled = engine.Execute(script, options: Enabled);
            Check(calls.SequenceEqual(["first", "second"]));
            Check(plain.Success && profiled.Success && plain.Value.AsInt() == profiled.Value.AsInt());
            Check(plain.Profile is null && profiled.Explanation is null);
            using var oldJson = JsonDocument.Parse(plain.ToJson());
            using var newJson = JsonDocument.Parse(profiled.ToJson());
            var report = profiled.Profile!;
            Check(!oldJson.RootElement.TryGetProperty("profile", out _));
            Check(newJson.RootElement.GetProperty("profile").GetProperty("format_version").GetInt32() == 1);
            Check(report.Instructions == script.InstructionCount && !report.Partial && report.SourceHash == script.SourceHash);
            CheckTotals(report);
        });

        test("profile aggregates repeats, excludes inactive branches and ignores trace limits", () =>
        {
            var engine = new VmEngine();
            var script = Compile(engine, Loop);
            var result = engine.Execute(script, options: new() { Profile = true, Explain = true, MaxTraceSteps = 0 });
            Check(result.Success && result.Value.AsInt() == 12 && result.Explanation!.Truncated);
            var report = result.Profile!;
            var arrays = report.Nodes.Where(node => node.Operation == "array").OrderBy(node => node.Entries).ToArray();
            Check(!report.Partial && arrays.Length == 2 && arrays[0].Entries == 4 && arrays[1].Entries == 8);
            Check(arrays[0].AllocationUnits == 28 && arrays[1].AllocationUnits == 24 && report.AllocationUnits == 53);
            CheckTotals(report);
            var second = engine.Execute(script, options: Enabled).Profile!;
            Check(report.InvocationId != second.InvocationId && report.Instructions == second.Instructions);
            var branch = engine.Execute(Compile(engine, Branch), options: Enabled).Profile!;
            Check(branch.Nodes.All(node => node.Operation != "variable"));
        });

        test("profile caps rows, keeps updating retained entries and preserves totals", () =>
        {
            var engine = new VmEngine();
            var script = Compile(engine, Loop);
            var full = engine.Execute(script, options: Enabled).Profile!;
            foreach (int cap in new[] { 0, 5 })
            {
                var capped = engine.Execute(script, options: new() { Profile = true, MaxProfileNodes = cap }).Profile!;
                Check(capped.Truncated && capped.Partial && capped.Nodes.Count == cap && capped.ErrorCode is null);
                Check(capped.Instructions == full.Instructions && capped.AllocationUnits == full.AllocationUnits);
                Check(capped.Nodes.All(row => row.ToJson() == full.Nodes.Single(node => node.NodeId == row.NodeId).ToJson()));
                CheckTotals(capped);
            }
            var options = new VmExecutionOptions { Profile = true, MaxProfileNodes = 1025 };
            try { engine.Execute(script, options: options); }
            catch (ArgumentOutOfRangeException error) when (error.ParamName == nameof(options.MaxProfileNodes)) { return; }
            throw new Exception("An invalid profile cap was accepted.");
        });

        test("profile describes instruction and allocation failures without counting blocked dispatch", () =>
        {
            var engine = new VmEngine();
            var script = Compile(engine, """{"operation":"array","items":[1,2,3]}""");
            var instructionLimit = engine.Execute(script, options: new() { Profile = true, MaxInstructions = 1 }).Profile!;
            Check(instructionLimit.Partial && !instructionLimit.Truncated && instructionLimit.ErrorCode == "EXECUTION_LIMIT");
            Check(instructionLimit.Instructions == 1 && instructionLimit.Nodes.Single().Entries == 1);
            CheckTotals(instructionLimit);
            var allocationLimit = engine.Execute(script, options: new() { Profile = true, MaxAllocatedValues = 3 }).Profile!;
            Check(allocationLimit.Partial && allocationLimit.ErrorCode == "ALLOCATION_LIMIT" && allocationLimit.AllocationUnits == 4);
            Check(allocationLimit.Instructions == script.InstructionCount - 1 && allocationLimit.Nodes.Single(n => n.Operation == "array").AllocationUnits == 4);
            CheckTotals(allocationLimit);
        });

        test("profile bounds export size for long provenance without losing totals", () =>
        {
            var engine = new VmEngine();
            string json = "{\"operation\":\"sequence\",\"steps\":[" + string.Join(',', Enumerable.Repeat("1", 1023)) + "]}";
            var script = engine.CompileFragmentJson(json, new() { RootPath = "/" + new string('é', 5_000) }).Script;
            Check(script is not null);
            var result = engine.Execute(script!, options: new() { Profile = true, MaxProfileNodes = 1024 });
            Check(result.Success && result.Profile is { IdentityTruncated: true, DetailLimitedBySize: true, Truncated: true, Partial: true });
            var profile = result.Profile!;
            Check(profile.Nodes.Count > 0 && profile.Nodes.Count < 1024);
            Check(System.Text.Encoding.UTF8.GetByteCount(profile.ToJson()) <= 8 * 1024 * 1024);
            CheckTotals(profile);
        });
    }

    internal static void ExportExample(string path)
    {
        var engine = new VmEngine();
        var result = engine.Execute(Compile(engine, Loop),
            options: new() { Profile = true, MaxInstructions = 1_000, MaxAllocatedValues = 80, MaxProfileNodes = 32 });
        Check(result.Success);
        File.WriteAllText(path, result.Profile!.ToJson() + "\n");
    }

    internal static void Benchmark()
    {
        var engine = new VmEngine();
        var disabled = new VmExecutionOptions();
        foreach (var (name, json, iterations) in new[] { ("boucle", Loop, 1_000), ("branche", Branch, 10_000) })
        {
            var script = Compile(engine, json);
            // Warm up both paths, then alternate the order to reduce timing bias.
            Measure(disabled, iterations);
            Measure(Enabled, iterations);
            var baseline = new double[7];
            var profile = new double[baseline.Length];
            for (int i = 0; i < baseline.Length; i++)
            {
                if (i % 2 == 0) { baseline[i] = Measure(disabled, iterations); profile[i] = Measure(Enabled, iterations); }
                else { profile[i] = Measure(Enabled, iterations); baseline[i] = Measure(disabled, iterations); }
            }
            Array.Sort(baseline);
            Array.Sort(profile);
            double off = baseline[baseline.Length / 2], on = profile[profile.Length / 2];
            Console.WriteLine($"{name} ({iterations} appels/série) : {off:F2} µs sans profil, {on:F2} µs avec profil ({on / off - 1:+0.0%;-0.0%}).");

            double Measure(VmExecutionOptions options, int count)
            {
                var start = Stopwatch.GetTimestamp();
                for (int i = 0; i < count; i++) Check(engine.Execute(script, options: options).Success);
                return Stopwatch.GetElapsedTime(start).TotalMicroseconds / count;
            }
        }
    }

    private static CompiledScript Compile(VmEngine engine, string json)
    {
        var result = engine.CompileJson(json, "scenarios/boucle-inventaire.json", "inventaire");
        return result.Script ?? throw new Exception(result.Error?.ToJson());
    }

    private static void CheckTotals(VmExecutionProfile report)
    {
        Check(report.Nodes.Sum(n => n.Instructions) + report.OmittedInstructions + report.UnattributedInstructions == report.Instructions);
        Check(report.Nodes.Sum(n => n.AllocationUnits) + report.OmittedAllocationUnits + report.UnattributedAllocationUnits == report.AllocationUnits);
    }

    private static void Check(bool success)
    {
        if (!success) throw new Exception("Profile assertion failed.");
    }
}
