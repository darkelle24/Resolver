using System.Text;
using System.Text.Json;
using System.Text.Json.Nodes;
using VMRuntime;
using VMRuntime.Diagnostics;

internal static class InspectionTests
{
    private static void Check(bool value, string message = "Inspection assertion failed") { if (!value) throw new Exception(message); }
    private static VmContextSchema Schema() => new() { Variables = new Dictionary<string, IReadOnlyList<string>> { ["hp_max_target"] = new[] { "int" } }, ResultTypes = ["int", "float"] };
    private const string Attack = """
        {
          "operation": "multiply",
          "inputs": {
            "left": { "operation": "read_variable", "name": "hp_max_target" },
            "right": 10
          }
        }
        """;
    private static VmCompilationMetadata Metadata() => new() { ScriptId = "items/sword:onAttack", SourceFile = "<merged>", RootPath = "/items/sword/onAttack",
        SourceMap = new Dictionary<string, VmSourceLocation> { [""] = new("mods/sword.json", "/onAttack", 3, 3), ["/inputs/right"] = new("mods/balance.json", "/damage_multiplier", 2, 3) } };

    internal static void Register(Action<string, Action> test)
    {
        test("event preparation validates before custom compilation and rejects cached handles for invalid contexts", () =>
        {
            var engine = new VmEngine(); int compiles = 0;
            engine.Nodes.RegisterCompiler(new() { Operation = "project_event", Description = "Compile guard.",
                Inputs = [new() { Name = "value", Description = "Event value." }], Output = new() { Types = ["int"] } }, context => { compiles++; context.CompileInput("value"); });
            const string json = """{"operation":"project_event","value":{"variable":"hp_max_target"}}""";
            var good = engine.PrepareFragmentJson(json, Schema(), Metadata());
            Check(good.Success && compiles == 1);
            var bad = engine.PrepareFragmentJson(json, new(), Metadata());
            Check(!bad.Success && bad.Script is null && compiles == 1 && bad.Validation.Diagnostics.Single().Code == "VALIDATION_UNKNOWN_VARIABLE");
            Check(engine.Execute(good.Script!, new Dictionary<string, DynValue> { ["hp_max_target"] = DynValue.FromInt(25) }).Value.AsInt() == 25);
        });
        test("event preparation reuses handles and snapshots parsed fragments and schemas", () =>
        {
            var engine = new VmEngine(); var item = JsonNode.Parse("""{"name":"Sword","onAttack":10}""")!;
            var variables = new Dictionary<string, IReadOnlyList<string>>();
            var schema = new VmContextSchema { Variables = variables, ResultTypes = ["int"] };
            var prepared = engine.PrepareFragment(item["onAttack"], schema, Metadata());
            Check(prepared.Success && ReferenceEquals(prepared.Script, engine.PrepareFragment(item["onAttack"], schema, Metadata()).Script));
            item["name"] = "Changed"; item["onAttack"] = 20; variables["later"] = new[] { "bool" };
            Check(prepared.SourceJson == "10" && engine.Execute(prepared.Script!).Value.AsInt() == 10 && !prepared.ContextSchema!.Variables.ContainsKey("later"));
            using var document = JsonDocument.Parse("20");
            Check(engine.PrepareFragment(document.RootElement, schema).Success);
        });
        test("event preparation separates static and compiler diagnostics", () =>
        {
            var engine = new VmEngine();
            engine.Nodes.RegisterCompiler(new() { Operation = "refuse", Description = "Compilation failure.", Output = new() { Types = ["int"] } }, _ => throw new InvalidOperationException("No code emitted"));
            var result = engine.PrepareFragmentJson("""{"operation":"refuse"}""", Schema(), Metadata());
            Check(!result.Success && result.Validation.Success && result.Script is null && result.CompilationError!.Code == "NODE_COMPILER_ERROR");
            using var export = JsonDocument.Parse(result.ExportInspectionJson());
            Check(export.RootElement.GetProperty("program").ValueKind == JsonValueKind.Null && export.RootElement.GetProperty("compilation_error").GetProperty("code").GetString() == "NODE_COMPILER_ERROR");
        });
        test("event preparation freezes the registry across validation and custom compilation", () =>
        {
            var engine = new VmEngine();
            engine.Nodes.RegisterCompiler(new() { Operation = "change_registry", Description = "Registers while compiling.", Output = new() { Types = ["int"] } }, context =>
            {
                engine.RegisterNode(new() { Operation = "later", Description = "New registry revision." }, _ => DynValue.Null, true);
                context.Emit(OpcodeId.PushConstant, a: context.AddConstant(DynValue.FromInt(1)));
            });
            long before = engine.GetNodeCatalog().RegistryVersion;
            var prepared = engine.PrepareFragmentJson("""{"operation":"change_registry"}""", Schema());
            Check(prepared.Success && prepared.Script!.RegistryVersion == before && engine.GetNodeCatalog().RegistryVersion > before);
        });
        test("inspection exports source snapshots provenance and execution without repeating callbacks", () =>
        {
            var engine = new VmEngine(); int calls = 0;
            engine.RegisterFunction("count", _ => DynValue.FromInt(++calls));
            var prepared = engine.PrepareFragmentJson("""{"operation":"call","function":"count"}""", Schema(), Metadata());
            var result = engine.Execute(prepared.Script!, options: new() { Explain = true });
            var sources = new Dictionary<string, string> { ["mods/sword.json"] = "{\"onAttack\":1}" };
            using var exported = JsonDocument.Parse(prepared.ExportInspectionJson(result, sources));
            var root = exported.RootElement;
            Check(calls == 1 && root.GetProperty("kind").GetString() == "resolver_inspection" && root.GetProperty("format_version").GetInt32() == 1);
            Check(root.GetProperty("source_json").GetString() == prepared.SourceJson && root.GetProperty("source_hash").GetString() == prepared.Script!.SourceHash);
            Check(root.GetProperty("program").GetProperty("metadata_hash").GetString() == root.GetProperty("execution").GetProperty("explanation").GetProperty("metadata_hash").GetString());
            Check(root.GetProperty("source_documents").GetProperty("mods/sword.json").GetString() == sources["mods/sword.json"]);
        });
        test("inspection rejects missing explanations and mismatched script identities", () =>
        {
            var engine = new VmEngine(); var a = engine.PrepareFragmentJson("1", Schema(), new() { ScriptId = "a" });
            var b = engine.PrepareFragmentJson("1", Schema(), new() { ScriptId = "b" });
            int rejected = 0;
            foreach (var result in new[] { engine.Execute(a.Script!), engine.Execute(b.Script!, options: new() { Explain = true }) })
                try { a.ExportInspectionJson(result); } catch (ArgumentException) { rejected++; }
            Check(rejected == 2);
            var failed = engine.PrepareFragmentJson("""{"variable":"missing"}""", Schema());
            try { failed.ExportInspectionJson(engine.Execute(a.Script!, options: new() { Explain = true })); } catch (ArgumentException) { rejected++; }
            Check(rejected == 3);
            var otherEngine = new VmEngine();
            var identical = otherEngine.PrepareFragmentJson("1", Schema(), new() { ScriptId = "a" });
            try { a.ExportInspectionJson(otherEngine.Execute(identical.Script!, options: new() { Explain = true })); } catch (ArgumentException) { rejected++; }
            Check(rejected == 4); // Export identities alone cannot distinguish separately bound handles.
        });
        test("failed event preparation preserves editable source and all diagnostics", () =>
        {
            var engine = new VmEngine(); const string json = """{"operation":"add","left":{"variable":"a"},"right":{"variable":"b"}}""";
            var preparation = engine.PrepareFragmentJson(json, Schema(), Metadata());
            using var exported = JsonDocument.Parse(preparation.ExportInspectionJson());
            Check(!preparation.Success && preparation.Validation.Diagnostics.Count == 2 && exported.RootElement.GetProperty("source_json").GetString() == json);
            Check(exported.RootElement.GetProperty("program").ValueKind == JsonValueKind.Null && exported.RootElement.GetProperty("execution").ValueKind == JsonValueKind.Null);
            Check(engine.PrepareFragmentJson("{", Schema()).Validation.Diagnostics.Single().Code == "JSON_SYNTAX");
            Check(engine.PrepareFragmentJson("1", Schema(), new() { RootPath = "invalid" }).Validation.Diagnostics.Single().Code == "INVALID_METADATA");
        });
        test("viewer examples are produced by real preparation and explained execution", () =>
        {
            var examples = Examples(); Check(examples.Count == 6);
            foreach (var example in examples)
            {
                var doc = example.Document;
                Check(doc.GetProperty("kind").GetString() == "resolver_inspection" && doc.GetProperty("source_json").ValueKind == JsonValueKind.String);
                if (doc.GetProperty("execution").ValueKind != JsonValueKind.Null) Check(doc.GetProperty("execution").GetProperty("explanation").ValueKind == JsonValueKind.Object);
            }
            Check(examples[0].Document.GetProperty("execution").GetProperty("value").GetProperty("value").GetInt32() == 500);
            Check(!examples[1].Document.GetProperty("validation").GetProperty("success").GetBoolean());
            Check(examples[2].Document.GetProperty("execution").GetProperty("error").GetProperty("code").GetString() == "DIVISION_BY_ZERO");
            Check(examples[5].Document.GetProperty("execution").GetProperty("explanation").GetProperty("truncated").GetBoolean());
        });
    }

    internal sealed record Example(string Label, JsonElement Document);
    internal static List<Example> Examples()
    {
        var examples = new List<Example>(); var engine = new VmEngine();
        var variables = new Dictionary<string, DynValue> { ["hp_max_target"] = DynValue.FromInt(50) };
        var sources = new Dictionary<string, string>
        {
            ["mods/sword.json"] = "{\n  \"name\": \"Excalibur\",\n  \"onAttack\": " + Attack.Replace("10", "5").Replace("\n", "\n  ") + "\n}",
            ["mods/balance.json"] = "{\n  \"damage_multiplier\": 10,\n  \"attack_stat\": { \"variable\": \"hp_max_targte\" }\n}"
        };
        void Add(string label, string json, bool execute = true, VmExecutionOptions? options = null, VmCompilationMetadata? metadata = null)
        {
            var documents = new Dictionary<string, string>(sources);
            if (metadata is null && json != Attack)
            {
                string file = $"mods/scenario-{examples.Count}.json";
                metadata = new() { ScriptId = $"scenario-{examples.Count}:onAttack", SourceFile = "<merged>", RootPath = "/onAttack",
                    SourceMap = new Dictionary<string, VmSourceLocation> { [""] = new(file, "/onAttack", 0, 0) } };
                documents[file] = "{\"onAttack\":" + json + "}";
            }
            var prepared = engine.PrepareFragmentJson(json, Schema(), metadata ?? Metadata());
            var execution = execute && prepared.Success ? engine.Execute(prepared.Script!, variables, options ?? new() { Explain = true }) : null;
            using var document = JsonDocument.Parse(prepared.ExportInspectionJson(execution, documents), new() { MaxDepth = 512 });
            examples.Add(new(label, document.RootElement.Clone()));
        }
        Add("Attack · 500 damage", Attack);
        Add("Validation · unknown variable", Attack.Replace("hp_max_target", "hp_max_targte"), false, metadata: new()
        {
            ScriptId = "items/sword:onAttack", RootPath = "/items/sword/onAttack", SourceFile = "<merged>",
            SourceMap = new Dictionary<string, VmSourceLocation> { [""] = new("mods/sword.json", "/onAttack", 3, 3), ["/inputs/left"] = new("mods/balance.json", "/attack_stat", 3, 3) }
        });
        Add("Execution · division by zero", """{"operation":"divide","inputs":{"left":{"variable":"hp_max_target"},"right":0}}""");
        Add("Condition · selected branch", """{"operation":"if","condition":true,"then":500,"else":{"operation":"call","function":"never_called"}}""");
        int count = 0; engine.RegisterFunction("condition", _ => DynValue.FromBool(count < 3)); engine.RegisterFunction("body", _ => DynValue.FromInt(++count));
        Add("Loop · repeated occurrences", """{"operation":"while","condition":{"operation":"call","function":"condition"},"body":{"operation":"call","function":"body"}}""");
        Add("Partial trace · failure preserved", """{"operation":"sequence","steps":[1,2,3,{"operation":"divide","left":10,"right":0}]}""", options: new() { Explain = true, MaxTraceSteps = 2 });
        return examples;
    }
    internal static void ExportExamples(string path)
    {
        var content = JsonSerializer.Serialize(Examples().Select(example => new { label = example.Label, document = example.Document }), new JsonSerializerOptions { WriteIndented = true, MaxDepth = 512 });
        File.WriteAllText(path, "// Generated from real Resolver runs. See tests/InspectionTests.cs.\n" + "globalThis.ResolverExamples = " + content + ";\n", new UTF8Encoding(false));
    }
}
