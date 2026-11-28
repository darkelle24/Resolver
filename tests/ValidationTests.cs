using System.Text.Json;
using System.Text.Json.Nodes;
using VMRuntime;
using VMRuntime.Diagnostics;

internal static class ValidationTests
{
    private static void Check(bool value, string message = "Validation assertion failed")
    { if (!value) throw new Exception(message); }
    private static VmContextSchema Schema(string[]? result = null) => new()
    {
        Variables = new Dictionary<string, IReadOnlyList<string>>
        { ["hp"] = new[] { "int" }, ["rate"] = new[] { "float" }, ["target"] = new[] { "object" } },
        ResultTypes = result ?? ["any"]
    };

    internal static void Register(Action<string, Action> test)
    {
        test("validation infers VM promotion and validates expected event results", () =>
        {
            var engine = new VmEngine();
            const string json = """{"operation":"multiply","left":{"variable":"hp"},"right":{"variable":"rate"}}""";
            var result = engine.ValidateFragmentJson(json, Schema(["float"]));
            Check(result.Success && result.InferredTypes.SequenceEqual(["float"]), result.ToJson());
            Check(engine.ValidateFragmentJson(json, Schema(["bool"])).Diagnostics.Single().Code == "VALIDATION_RESULT_TYPE");
            var compiled = engine.CompileJson(json).Script!;
            Check(engine.Execute(compiled, new Dictionary<string, DynValue> { ["hp"] = DynValue.FromInt(20), ["rate"] = DynValue.FromFloat(.5f) }).Value.AsFloat() == 10);
        });

        test("validation collects sibling typos and retains original mod provenance", () =>
        {
            var metadata = new VmCompilationMetadata { SourceFile = "<merged>", RootPath = "/onAttack",
                SourceMap = new Dictionary<string, VmSourceLocation> { ["/inputs/left"] = new("mods/sword.json", "/damage", 9, 3) } };
            var result = new VmEngine().ValidateFragmentJson("""{"operation":"add","inputs":{"left":{"variable":"hP"},"right":{"variable":"raet"}}}""", Schema(), metadata);
            Check(result.Diagnostics.Count == 2 && result.Diagnostics.All(d => d.Code == "VALIDATION_UNKNOWN_VARIABLE"), result.ToJson());
            Check(result.Diagnostics[0].Source.File == "mods/sword.json" && result.Diagnostics[0].Source.Path == "/damage" && result.Diagnostics[0].Source.Line == 9);
            Check(result.Diagnostics[1].Source.Path == "/onAttack/inputs/right" && !result.Diagnostics[1].Source.HasPosition);
        });

        test("validation gathers independent shape and input errors", () =>
        {
            var result = new VmEngine().ValidateFragmentJson("""{"operation":"sequence","steps":[{"operation":"add"},{"operation":"if","condition":1,"then":0},{"operation":"unknown"}]}""", Schema());
            Check(result.Diagnostics.Count == 4, result.ToJson());
            Check(result.Diagnostics.Count(d => d is VmMissingFieldError) == 2);
            Check(result.Diagnostics.Any(d => d.Code == "VALIDATION_TYPE_MISMATCH" && d.Source.Path == "/steps/1/condition"));
            Check(result.Diagnostics.Any(d => d.Code == "JSON_UNKNOWN_OPERATION" && d.Source.Path == "/steps/2"));
        });

        test("validation rejects unsupported operator pairs without evaluating values", () =>
        {
            var engine = new VmEngine();
            Check(engine.ValidateFragmentJson("""{"type":"Mul","left":"x","right":"y"}""", Schema()).Diagnostics.Single().Code == "VALIDATION_TYPE_MISMATCH");
            Check(engine.ValidateFragmentJson("""{"operation":"add","left":[1],"right":1}""", Schema()).Diagnostics.Single().Code == "VALIDATION_TYPE_MISMATCH");
            // Zero division remains an execution error, not constant evaluation during validation.
            Check(engine.ValidateFragmentJson("""{"operation":"divide","left":1,"right":0}""", Schema(["int"])).Success);
        });

        test("validation accepts literal dictionaries and inspects all expression branches", () =>
        {
            var engine = new VmEngine();
            Check(engine.ValidateFragmentJson("""{"operation":"constant","value":{"variable":"not_an_expression"}}""", Schema(["dictionary"])).Success);
            Check(engine.ValidateFragmentJson("""[{"variable":"also_data"}]""", Schema(["array"])).Success);
            var result = engine.ValidateFragmentJson("""{"operation":"if","condition":true,"then":1,"else":{"variable":"missing"}}""", Schema());
            Check(result.Diagnostics.Single().Code == "VALIDATION_UNKNOWN_VARIABLE");
        });

        test("validation matches runtime string addition in both operand orders and unions", () =>
        {
            var engine = new VmEngine();
            foreach (string json in new[] { """{"operation":"add","left":"damage=","right":1}""", """{"operation":"add","left":1,"right":" damage"}""",
                """{"operation":"add","left":"items=","right":[1,2]}""", """{"operation":"add","left":{"operation":"constant","value":{"hp":1}},"right":" stats"}""" })
            {
                var validation = engine.ValidateFragmentJson(json, Schema(["string"]));
                var result = engine.Execute(engine.CompileJson(json).Script!);
                Check(validation.Success && validation.InferredTypes.SequenceEqual(["string"]) && result.Value.Type == VMRuntime.ValueType.String, validation.ToJson());
            }
            var union = engine.ValidateFragmentJson("""{"operation":"add","left":{"operation":"if","condition":true,"then":"damage=","else":2},"right":1}""", Schema(["string"]));
            Check(union.Success && union.InferredTypes.SequenceEqual(["int", "string"]), union.ToJson());
        });

        test("validation bounds recursive registered expression defaults", () =>
        {
            var engine = new VmEngine();
            engine.RegisterNode(new() { Operation = "recursive", Description = "Recursive expression default.",
                Inputs = [new() { Name = "child", Description = "Self reference.", Required = false,
                    DefaultValue = JsonSerializer.SerializeToElement(new { operation = "recursive" }) }] }, _ => DynValue.Null);
            var result = engine.ValidateFragmentJson("""{"operation":"recursive"}""", Schema());
            Check(result.Diagnostics.Single().Code == "JSON_DEPTH_LIMIT", result.ToJson());
        });

        test("validation and compilation support registered defaults beyond parser depth 64", () =>
        {
            var engine = new VmEngine();
            using var document = JsonDocument.Parse(new string('[', 70) + "0" + new string(']', 70), new() { MaxDepth = 128 });
            engine.RegisterNode(new() { Operation = "deep_default", Description = "Deep literal defaults.",
                Parameters = [new() { Name = "payload", Description = "Deep literal parameter.", Required = false, AcceptedTypes = ["array"], DefaultValue = document.RootElement }],
                Inputs = [new() { Name = "value", Description = "Deep literal input.", Required = false, AcceptedTypes = ["array"], DefaultValue = document.RootElement }],
                Output = new() { Types = ["bool"] } }, _ => DynValue.FromBool(true));
            var result = engine.ValidateFragmentJson("""{"operation":"deep_default"}""", Schema(["bool"]));
            Check(result.Success, result.ToJson());
            var compiled = engine.CompileJson("""{"operation":"deep_default"}""");
            Check(compiled.Success, compiled.ToJson());
            Check(engine.Execute(compiled.Script!).Value.AsBool());
        });

        test("static arithmetic accepts every successful runtime type pair", () =>
        {
            var engine = new VmEngine();
            string[] samples = ["null", "2", "2.5", "true", "\"text\"", "[1]",
                """{"operation":"constant","value":{"k":1}}""",
                """{"$type":"vector2","x":2,"y":3}""", """{"$type":"vector2i","x":2,"y":3}""",
                """{"$type":"vector3","x":2,"y":3,"z":4}""", """{"$type":"vector3i","x":2,"y":3,"z":4}""",
                """{"$type":"color","r":1,"g":2,"b":3,"a":1}"""];
            foreach (string operation in new[] { "add", "subtract", "multiply", "divide" })
                foreach (string left in samples)
                    foreach (string right in samples)
                    {
                        string json = "{\"operation\":\"" + operation + "\",\"left\":" + left + ",\"right\":" + right + "}";
                        var execution = engine.Execute(engine.CompileJson(json).Script!);
                        if (!execution.Success) continue;
                        string actualType = execution.Value.Type.ToString().ToLowerInvariant();
                        var validation = engine.ValidateFragmentJson(json, Schema([actualType]));
                        Check(validation.Success && validation.InferredTypes.Contains(actualType), json + validation.ToJson());
                    }
        });

        test("validation preserves unknown types and reports only certain mismatches", () =>
        {
            var engine = new VmEngine();
            engine.RegisterFunction("opaque", _ => throw new Exception("Must not execute"));
            var opaque = engine.ValidateFragmentJson("""{"operation":"call","function":"opaque"}""", Schema(["int"]));
            Check(opaque.Success && opaque.InferredTypes.SequenceEqual(["any"]));
            var union = engine.ValidateFragmentJson("""{"operation":"if","condition":true,"then":1,"else":"text"}""", Schema(["int"]));
            Check(union.Success && union.InferredTypes.SequenceEqual(["int", "string"]));
            Check(engine.ValidateFragmentJson("""{"operation":"if","condition":true,"then":1,"else":"text"}""", Schema(["object"])).Diagnostics.Single().Code == "VALIDATION_RESULT_TYPE");
        });

        test("validation infers sequence and nullable loop results", () =>
        {
            var engine = new VmEngine();
            Check(engine.ValidateFragmentJson("""{"operation":"sequence","steps":[]}""", Schema(["null"])).InferredTypes.SequenceEqual(["null"]));
            Check(engine.ValidateFragmentJson("""{"operation":"sequence","steps":[1,"last"]}""", Schema(["string"])).Success);
            var loop = engine.ValidateFragmentJson("""{"operation":"while","condition":false,"body":1}""", Schema(["null", "int"]));
            Check(loop.Success && loop.InferredTypes.SequenceEqual(["int", "null"]));
        });

        test("validation uses registered aliases contracts defaults and no callbacks", () =>
        {
            var engine = new VmEngine();
            engine.RegisterNode(new AddPercentNode());
            var valid = engine.ValidateFragmentJson("""{"operation":"boost","value":100,"percent":25}""", Schema(["float"]));
            Check(valid.Success && valid.InferredTypes.SequenceEqual(["float"]), valid.ToJson());
            var invalid = engine.ValidateFragmentJson("""{"operation":"boost","value":false,"percent":1,"rounding":"bad"}""", Schema());
            Check(invalid.Diagnostics.Count == 2 && invalid.Diagnostics.Any(d => d.Code == "JSON_ENUM"), invalid.ToJson());
            engine.RegisterNode(new() { Operation = "never_run", Description = "Callback must not run.", Output = new() { Types = ["int"] } }, _ => throw new Exception("Execution callback was invoked"));
            Check(engine.ValidateFragmentJson("""{"operation":"never_run"}""", Schema(["int"])).Success);
            engine.Nodes.RegisterCompiler(new() { Operation = "never_compile", Description = "Compiler must not run.", Output = new() { Types = ["bool"] } }, _ => throw new Exception("Compiler callback was invoked"));
            Check(engine.ValidateFragmentJson("""{"operation":"never_compile"}""", Schema(["bool"])).Success);
        });

        test("validation follows registry replacements without affecting cached handles", () =>
        {
            var engine = new VmEngine();
            VmNodeDefinition Definition(string type) => new() { Operation = "replace_me", Description = "Replaceable output.", Output = new() { Types = [type] } };
            engine.RegisterNode(Definition("int"), _ => DynValue.FromInt(1));
            var old = engine.CompileJson("""{"operation":"replace_me"}""").Script!;
            Check(engine.ValidateFragmentJson(old.OriginalJson, Schema(["int"])).Success);
            engine.RegisterNode(Definition("bool"), _ => DynValue.FromBool(true), true);
            Check(engine.ValidateFragmentJson(old.OriginalJson, Schema(["int"])).Diagnostics.Single().Code == "VALIDATION_RESULT_TYPE");
            Check(engine.Execute(old).Value.AsInt() == 1);
        });

        test("validation and compiler share literal and field rules", () =>
        {
            var engine = new VmEngine();
            foreach (string json in new[] {
                """{"operation":"add","left":1,"inputs":{"left":2,"right":3}}""",
                """{"operation":"if","inputs":null}""",
                """{"$type":"vector2i","x":1.5,"y":0}""",
                """{"$type":"missing"}""", """{"operation":"read_variable","name":3}""",
                """{"operation":"array","items":null}""", """{"operation":"array_contains","array":[],"value":0,"mode":"bad"}""" })
            {
                var expected = engine.CompileJson(json).Error!;
                var actual = engine.ValidateFragmentJson(json, Schema());
                Check(actual.Diagnostics.Any(d => d.Code == expected.Code && d.Source.Path == expected.Source.Path), json + actual.ToJson());
            }
        });

        test("validation parses malformed input once with compiler diagnostics", () =>
        {
            var engine = new VmEngine();
            foreach (string json in new[] { "{", "", "2147483648", "1e100", """{"a":1,"a":2}""" })
            {
                var validation = engine.ValidateFragmentJson(json, Schema());
                Check(validation.Diagnostics.Single().Code == engine.CompileJson(json).Error!.Code);
            }
            Check(engine.ValidateFragmentJson(new string('[', 130) + "0" + new string(']', 130), Schema()).Diagnostics.Single().Code == "JSON_SYNTAX");
        });

        test("validation handles parsed fragments strings null and JsonElement", () =>
        {
            var engine = new VmEngine();
            var item = JsonNode.Parse("""{"price":10,"onAttack":{"variable":"hp"}}""")!;
            string before = item.ToJsonString();
            Check(engine.ValidateFragment(item["onAttack"], Schema(["int"]), new() { RootPath = "/onAttack" }).Success);
            Check(item.ToJsonString() == before);
            Check(engine.ValidateFragment(JsonValue.Create("{not JSON}"), Schema(["string"])).Success);
            Check(engine.ValidateFragment((JsonNode?)null, Schema(["null"])).Success);
            using var document = JsonDocument.Parse("1.0");
            Check(engine.ValidateFragment(document.RootElement, Schema(["float"])).InferredTypes.SequenceEqual(["float"]));
        });

        test("validation returns invalid metadata and throws for invalid host schema", () =>
        {
            var engine = new VmEngine();
            Check(engine.ValidateFragmentJson("1", Schema(), new() { RootPath = "bad" }).Diagnostics.Single().Code == "INVALID_METADATA");
            var invalid = new VmContextSchema { ResultTypes = ["not_a_type"] };
            int caught = 0;
            try { engine.ValidateFragmentJson("1", invalid); } catch (ArgumentException) { caught++; }
            try { engine.ValidateFragment(JsonValue.Create(1), invalid); } catch (ArgumentException) { caught++; }
            Check(caught == 2);
        });

        test("validation limits diagnostics and operations", () =>
        {
            var engine = new VmEngine();
            var many = "{\"operation\":\"sequence\",\"steps\":[" + string.Join(',', Enumerable.Repeat("{\"variable\":\"missing\"}", 300)) + "]}";
            var diagnostics = engine.ValidateFragmentJson(many, Schema());
            Check(!diagnostics.Success && diagnostics.Truncated && diagnostics.Diagnostics.Count == 256);
            var large = "{\"operation\":\"sequence\",\"steps\":[" + string.Join(',', Enumerable.Repeat("0", 100_000)) + "]}";
            var operations = engine.ValidateFragmentJson(large, Schema());
            Check(operations.Diagnostics.Single().Code == "JSON_NODE_LIMIT");
        });

        test("validation serializes specialized diagnostics and UTF8 source positions", () =>
        {
            var result = new VmEngine().ValidateFragmentJson("""{"operation":"sequence","steps":["é",{"variable":"missing"},{"operation":"add"}]}""", Schema());
            var unknown = result.Diagnostics[0];
            Check(unknown.Source.HasPosition && unknown.Source.ByteColumn > 1);
            using var json = JsonDocument.Parse(result.ToJson());
            Check(json.RootElement.GetProperty("diagnostics")[1].GetProperty("field").GetString() == "left");
            Check(!json.RootElement.GetProperty("success").GetBoolean());
        });

        test("all built-in examples pass static validation with their declared context", () =>
        {
            var engine = new VmEngine();
            var schema = new VmContextSchema { Variables = new Dictionary<string, IReadOnlyList<string>>
                { ["target"] = new[] { "object" }, ["hp_max_target"] = new[] { "int" } } };
            foreach (var node in engine.GetNodeCatalog().Nodes)
                foreach (var example in node.Examples)
                {
                    var result = engine.ValidateFragmentJson(example.GetRawText(), schema);
                    Check(result.Success, node.Operation + ": " + result.ToJson());
                }
        });
    }
}
