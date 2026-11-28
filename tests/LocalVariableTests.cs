using VMRuntime;

internal static class LocalVariableTests
{
    private static void Check(bool value, string message = "Local variable assertion failed")
    { if (!value) throw new Exception(message); }
    private static CompiledScript Compile(VmEngine engine, string json)
    {
        var result = engine.CompileJson(json, "locals.json");
        Check(result.Success, result.Error?.ToJson() ?? "Compilation failed.");
        return result.Script!;
    }

    internal static void Register(Action<string, Action> test)
    {
        test("locals evaluate assignment once and return the assigned value", () =>
        {
            var engine = new VmEngine();
            int calls = 0;
            engine.RegisterFunction("next", _ => DynValue.FromInt(++calls));
            var script = Compile(engine, """
                {"operation":"array","items":[
                  {"operation":"set_local","name":"x","value":{"operation":"call","function":"next"}},
                  {"operation":"get_local","name":"x"},
                  {"operation":"set_local","name":"x","value":"changed"},
                  {"operation":"get_local","name":"x"},
                  {"operation":"set_local","name":"x","value":null},
                  {"operation":"get_local","name":"x"}]}
                """);
            var result = engine.Execute(script);
            Check(result.Success, result.Error?.ToJson() ?? "");
            var values = result.Value.AsArray();
            Check(calls == 1 && values[0].AsInt() == 1 && values[1].AsInt() == 1);
            Check(values[2].AsString() == "changed" && values[3].AsString() == "changed");
            Check(values[4].IsNull && values[5].IsNull);
        });

        test("locals are separate from host inputs even with the same name", () =>
        {
            var engine = new VmEngine();
            var host = new Dictionary<string, DynValue> { ["hp"] = DynValue.FromInt(7) };
            var script = Compile(engine, """
                {"operation":"sequence","steps":[
                  {"operation":"set_local","name":"hp","value":123},
                  {"operation":"array","items":[{"operation":"get_local","name":"hp"},{"variable":"hp"}]}]}
                """);
            var result = engine.Execute(script, host);
            Check(result.Success && result.Value.AsArray()[0].AsInt() == 123 && result.Value.AsArray()[1].AsInt() == 7);
            Check(host["hp"].AsInt() == 7);
            Check(engine.Execute(Compile(engine, """{"operation":"get_local","name":"hp"}"""), host).Error?.Code == "LOCAL_VARIABLE_NOT_FOUND");
            var localOnly = Compile(engine, """{"operation":"sequence","steps":[{"operation":"set_local","name":"hp","value":1},{"variable":"hp"}]}""");
            Check(engine.Execute(localOnly).Error?.Code == "VARIABLE_NOT_FOUND");
        });

        test("locals support loop counters shared across nested expressions", () =>
        {
            var engine = new VmEngine();
            const string json = """
                {"operation":"sequence","steps":[
                  {"operation":"set_local","name":"i","value":0},
                  {"operation":"while","condition":{"operation":"less_than","left":{"operation":"get_local","name":"i"},"right":3},
                   "body":{"operation":"set_local","name":"i","value":{"operation":"add","left":{"operation":"get_local","name":"i"},"right":1}}},
                  {"operation":"get_local","name":"i"}]}
                """;
            var prepared = engine.PrepareFragmentJson(json, new());
            Check(prepared.Success, prepared.Validation.ToJson());
            for (int run = 0; run < 2; run++)
            {
                var result = engine.Execute(prepared.Script!);
                Check(result.Success && result.Value.AsInt() == 3, result.Error?.ToJson() ?? "");
            }
        });

        test("locals reset between cached executions including after failures", () =>
        {
            var engine = new VmEngine();
            var script = Compile(engine, """
                {"operation":"sequence","steps":[
                  {"operation":"if","condition":{"variable":"assign"},"then":{"operation":"set_local","name":"x","value":null}},
                  {"operation":"if","condition":{"variable":"fail"},"then":{"operation":"divide","left":1,"right":0}},
                  {"operation":"get_local","name":"x"}]}
                """);
            Dictionary<string, DynValue> Context(bool assign, bool fail) => new()
                { ["assign"] = DynValue.FromBool(assign), ["fail"] = DynValue.FromBool(fail) };
            var first = engine.Execute(script, Context(true, false));
            Check(first.Success && first.Value.IsNull);
            Check(engine.Execute(script, Context(false, false)).Error?.Code == "LOCAL_VARIABLE_NOT_FOUND");
            Check(!engine.Execute(script, Context(true, true)).Success);
            Check(engine.Execute(script, Context(false, false)).Error?.Code == "LOCAL_VARIABLE_NOT_FOUND");
            Check(engine.Execute(Compile(engine, """{"operation":"get_local","name":"x"}""")).Error?.Code == "LOCAL_VARIABLE_NOT_FOUND");
        });

        test("local names are case sensitive and skipped branches do not assign", () =>
        {
            var engine = new VmEngine();
            var differentCase = Compile(engine, """{"operation":"sequence","steps":[{"operation":"set_local","name":"X","value":1},{"operation":"get_local","name":"x"}]}""");
            Check(engine.Execute(differentCase).Error?.Code == "LOCAL_VARIABLE_NOT_FOUND");
            var skipped = Compile(engine, """{"operation":"sequence","steps":[{"operation":"and","left":false,"right":{"operation":"set_local","name":"x","value":true}},{"operation":"get_local","name":"x"}]}""");
            Check(engine.Execute(skipped).Error?.Code == "LOCAL_VARIABLE_NOT_FOUND");
        });

        test("locals preserve collection aliases within one execution and isolate literal values between calls", () =>
        {
            var engine = new VmEngine();
            var script = Compile(engine, """
                {"operation":"sequence","steps":[
                  {"operation":"set_local","name":"a","value":[1]},
                  {"operation":"set_local","name":"b","value":{"operation":"get_local","name":"a"}},
                  {"operation":"array_push","array":{"operation":"get_local","name":"b"},"value":2},
                  {"operation":"get_local","name":"a"}]}
                """);
            var first = engine.Execute(script);
            Check(first.Success && first.Value.AsArray().Select(v => v.AsInt()).SequenceEqual([1, 2]));
            first.Value.AsArray().Add(DynValue.FromInt(3));
            var second = engine.Execute(script);
            Check(second.Success && second.Value.AsArray().Select(v => v.AsInt()).SequenceEqual([1, 2]));
        });

        test("local shape errors are rejected during both compilation and preparation", () =>
        {
            var engine = new VmEngine();
            foreach (var name in new[] { "null", "1", "false", "[]", "{}", "\"\"", "\"  \"" })
                foreach (var operation in new[] { "get_local", "set_local" })
                {
                    var json = "{\"operation\":\"" + operation + "\",\"name\":" + name + ",\"value\":1}";
                    Check(!engine.CompileJson(json).Success, json);
                    Check(!engine.PrepareFragmentJson(json, new()).Success, json);
                }
            foreach (var json in new[] { """{"operation":"get_local"}""", """{"operation":"set_local","name":"x"}""" })
            {
                Check(!engine.CompileJson(json).Success, json);
                Check(!engine.PrepareFragmentJson(json, new()).Success, json);
            }
            var valid = engine.PrepareFragmentJson("""{"operation":"set_local","inputs":{"name":"x","value":true}}""", new() { ResultTypes = ["bool"] });
            Check(valid.Success && valid.Validation.InferredTypes.SequenceEqual(["bool"]));
            Check(!engine.PrepareFragmentJson("""{"operation":"set_local","name":"x","value":true}""", new() { ResultTypes = ["int"] }).Success);
            // Reads remain conservative: runtime assignment can depend on a branch or loop.
            Check(engine.PrepareFragmentJson("""{"operation":"get_local","name":"x"}""", new()).Success);
        });

        test("missing local diagnostics and assignment traces retain source and values", () =>
        {
            var engine = new VmEngine();
            var script = engine.CompileFragmentJson("""{"operation":"get_local","name":"missing"}""", new() { SourceFile = "mod.json", RootPath = "/onAttack" }).Script!;
            var failure = engine.Execute(script, options: new() { Explain = true });
            Check(failure.Error?.Code == "LOCAL_VARIABLE_NOT_FOUND");
            Check(failure.Error!.Source.Path == "/onAttack" && failure.Error.Source.File == "mod.json");
            Check(failure.Error.ToJson().Contains("LoadLocal") && failure.Error.ToJson().Contains("missing"));
            var assigned = engine.Execute(Compile(engine, """{"operation":"set_local","name":"x","value":42}"""), options: new() { Explain = true });
            Check(assigned.Success && assigned.Explanation!.Tree!.Operation == "set_local");
            Check(assigned.Explanation!.Tree!.Output!.Value.GetInt32() == 42);
        });

        test("new local slots obey allocation and collection budgets while overwrites reuse the slot", () =>
        {
            var engine = new VmEngine();
            var two = Compile(engine, """{"operation":"sequence","steps":[{"operation":"set_local","name":"x","value":1},{"operation":"set_local","name":"y","value":2}]}""");
            Check(engine.Execute(two, options: new() { MaxAllocatedValues = 1 }).Error?.Code == "ALLOCATION_LIMIT");
            Check(engine.Execute(two, options: new() { MaxCollectionItems = 1 }).Error?.Code == "COLLECTION_LIMIT");
            Check(engine.Execute(two, options: new() { MaxAllocatedValues = 2, MaxCollectionItems = 2 }).Success);
            var overwrite = Compile(engine, """{"operation":"sequence","steps":[{"operation":"set_local","name":"x","value":1},{"operation":"set_local","name":"x","value":2}]}""");
            Check(engine.Execute(overwrite, options: new() { MaxAllocatedValues = 1, MaxCollectionItems = 1 }).Value.AsInt() == 2);
        });

        test("local name constants relocate when appended by the legacy assembler", () =>
        {
            var engine = new VmEngine();
            var vm = new VMRuntime.VM();
            var assembler = new Assembler(vm.Program);
            assembler.Append(Compile(engine, "99"));
            assembler.Append(Compile(engine, """{"operation":"sequence","steps":[{"operation":"set_local","name":"x","value":10},{"operation":"get_local","name":"x"}]}"""));
            assembler.Append(Compile(engine, """{"operation":"sequence","steps":[{"operation":"set_local","name":"y","value":20},{"operation":"get_local","name":"y"}]}"""));
            vm.Run();
            Check(vm.Stack.Pull().AsInt() == 20 && vm.Stack.Pull().AsInt() == 10 && vm.Stack.Pull().AsInt() == 99);
        });

        test("parallel executions of the same compiled handle have independent locals", () =>
        {
            var engine = new VmEngine();
            var script = Compile(engine, """{"operation":"sequence","steps":[{"operation":"set_local","name":"x","value":{"variable":"seed"}},{"operation":"get_local","name":"x"}]}""");
            Parallel.For(0, 32, seed =>
            {
                var result = engine.Execute(script, new Dictionary<string, DynValue> { ["seed"] = DynValue.FromInt(seed) });
                Check(result.Success && result.Value.AsInt() == seed);
            });
        });
    }
}
