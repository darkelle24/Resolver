using System.Text.Json;
using System.Text.Json.Nodes;
using VMRuntime.Diagnostics;

namespace VMRuntime;

// Visits definitions, never their execution callbacks or custom compiler delegates.
internal sealed class VmFragmentValidator(LocatedJson source, VmNodeRegistrySnapshot nodes, VmContextSchema schema)
{
    private static readonly string[] Unknown = ["any"];
    private readonly VmJsonSyntax _syntax = new(source);
    private readonly List<VmCompilationError> _diagnostics = [];
    private int _visited;
    private int _depth;
    private sealed class DiagnosticLimit : Exception { }

    internal VmValidationResult Run()
    {
        try
        {
            var types = Expression(source.Root, "");
            CheckTypes(types, schema.ResultTypes, "", "Result", "VALIDATION_RESULT_TYPE");
            return new(_diagnostics, types);
        }
        catch (DiagnosticLimit) { return new(_diagnostics, Unknown, true); }
        catch (VmCompileFault error)
        {
            // The node budget stops the whole traversal, rather than restarting in every sibling.
            if (_diagnostics.Count == 256) return new(_diagnostics, Unknown, true);
            _diagnostics.Add(error.Error);
            return new(_diagnostics, Unknown);
        }
    }

    private void Add(string code, string message, string path) => Add(new VmCompilationError(code, message, source.Locate(path)));
    private void Add(VmCompilationError error)
    {
        if (_diagnostics.Count == 256) throw new DiagnosticLimit();
        _diagnostics.Add(error);
    }
    private void CheckTypes(IReadOnlyList<string> actual, IReadOnlyList<string> accepted, string path, string label,
        string code = "VALIDATION_TYPE_MISMATCH")
    {
        if (!actual.Contains("any") && !accepted.Contains("any") && !actual.Intersect(accepted).Any())
            Add(code, $"{label} expects {string.Join('|', accepted)}, got {string.Join('|', actual)}.", path);
    }
    private static IReadOnlyList<string> Union(IEnumerable<IReadOnlyList<string>> values)
    {
        var result = values.SelectMany(value => value).Distinct(StringComparer.Ordinal).ToArray();
        return result.Contains("any") ? Unknown : result;
    }
    private static JsonNode? Default(JsonElement? value) => value.HasValue
        ? JsonNode.Parse(value.Value.GetRawText(), documentOptions: new() { MaxDepth = 128 }) : null;

    private IReadOnlyList<string> Expression(JsonNode? json, string path)
    {
        // Registered expression defaults can recursively reference their own node without increasing JSON depth.
        if (_depth == 128)
            throw new VmCompileFault(new VmCompilationError("JSON_DEPTH_LIMIT", "Expression expansion exceeds depth 128.", source.Locate(path)));
        _depth++;
        try { return VisitExpression(json, path); }
        finally { _depth--; }
    }

    private IReadOnlyList<string> VisitExpression(JsonNode? json, string path)
    {
        if (++_visited > 100_000)
            throw new VmCompileFault(new VmCompilationError("JSON_NODE_LIMIT", "Script has too many operations.", source.Locate(path)));
        var obj = json as JsonObject;
        bool shorthand = obj is null || obj.ContainsKey("$type");
        string requested;
        try
        {
            if (shorthand) requested = "constant";
            else if (obj!.ContainsKey("variable") && !obj.ContainsKey("operation") && !obj.ContainsKey("type")) requested = "read_variable";
            else
            {
                string tag = obj!.ContainsKey("operation") ? "operation" : "type";
                if (!obj.ContainsKey(tag)) throw new VmCompileFault(new VmMissingFieldError("operation", source.Locate(path)));
                requested = _syntax.Text(obj[tag], LocatedJson.Child(path, tag));
            }
        }
        catch (VmCompileFault error) { Add(error.Error); return Unknown; }
        var registration = nodes.Find(requested);
        if (registration is null)
        {
            Add("JSON_UNKNOWN_OPERATION", $"Unknown operation '{requested}'.", path);
            return Unknown;
        }
        var definition = registration.Definition;
        // A malformed inputs container prevents field lookup; report it only once per node.
        if (!shorthand && obj!.ContainsKey("inputs") && obj["inputs"] is not JsonObject)
        {
            Add("JSON_TYPE", "'inputs' must be an object.", LocatedJson.Child(path, "inputs"));
            return Unknown;
        }
        var parameters = new Dictionary<string, DynValue>(StringComparer.Ordinal);
        foreach (var parameter in definition.Parameters)
        {
            try
            {
                DynValue value;
                string parameterPath;
                bool present = true;
                if (registration.Kind == VmNodeKind.Constant && shorthand)
                { value = _syntax.Literal(json, path); parameterPath = path; }
                else
                {
                    string key = registration.Kind == VmNodeKind.Variable && obj!.ContainsKey("variable") ? "variable" : parameter.Name;
                    var field = _syntax.Field(obj!, key, path, parameter.Required);
                    present = field.Present; parameterPath = field.Path;
                    value = _syntax.Literal(present ? field.Value : Default(parameter.DefaultValue), parameterPath);
                }
                if ((present || parameter.HasDefault) && !VmNodeTypes.Accepts(parameter.AcceptedTypes, value))
                { Add("JSON_TYPE", $"Parameter '{parameter.Name}' expects {string.Join('|', parameter.AcceptedTypes)}, got {value.Type}.", parameterPath); continue; }
                if (parameter.MinLength > 0 && value.Type == ValueType.String &&
                    (string.IsNullOrWhiteSpace(value.AsString()) || value.AsString().Length < parameter.MinLength))
                { Add("JSON_TYPE", $"Parameter '{parameter.Name}' must contain at least {parameter.MinLength} non-empty characters.", parameterPath); continue; }
                if ((present || parameter.HasDefault) && parameter.EnumValues.Count > 0 &&
                    (value.Type != ValueType.String || !parameter.EnumValues.Contains(value.AsString(), StringComparer.Ordinal)))
                { Add("JSON_ENUM", $"Parameter '{parameter.Name}' must be one of: {string.Join(", ", parameter.EnumValues)}.", parameterPath); continue; }
                parameters[parameter.Name] = value;
            }
            catch (VmCompileFault error) { Add(error.Error); }
        }

        var children = new Dictionary<string, List<IReadOnlyList<string>>>(StringComparer.Ordinal);
        foreach (var input in definition.Inputs)
        {
            var types = new List<IReadOnlyList<string>>();
            children[input.Name] = types;
            (JsonNode? Value, string Path, bool Present) field;
            try { field = _syntax.Field(obj!, input.Name, path, input.Required); }
            catch (VmCompileFault error) { Add(error.Error); types.Add(Unknown); continue; }
            var value = field.Present ? field.Value : input.HasDefault ? Default(input.DefaultValue) : input.Variadic ? new JsonArray() : null;
            if (input.Variadic)
            {
                if (value is null && input.NullAsEmpty) value = new JsonArray();
                if (value is not JsonArray array)
                { Add("JSON_TYPE", $"'{input.Name}' must be an array of expressions.", field.Path); types.Add(Unknown); continue; }
                if (array.Count < input.MinItems) Add("JSON_INPUT_COUNT", $"'{input.Name}' requires at least {input.MinItems} expressions.", field.Path);
                for (int i = 0; i < array.Count; i++) Visit(array[i], LocatedJson.Child(field.Path, i.ToString(System.Globalization.CultureInfo.InvariantCulture)));
            }
            else Visit(value, field.Path);

            void Visit(JsonNode? child, string childPath)
            {
                var actual = Expression(child, childPath);
                types.Add(actual);
                CheckTypes(actual, input.AcceptedTypes, childPath, $"Input '{input.Name}'");
            }
        }
        IReadOnlyList<string> Child(string name) => children.TryGetValue(name, out var values) && values.Count > 0 ? values[^1] : Unknown;
        switch (registration.Kind)
        {
            case VmNodeKind.Constant:
                return parameters.TryGetValue("value", out var literal) ? [literal.Type.ToString().ToLowerInvariant()] : Unknown;
            case VmNodeKind.Variable:
                if (!parameters.TryGetValue("name", out var name)) return Unknown;
                if (schema.Variables.TryGetValue(name.AsString(), out var variableTypes)) return variableTypes;
                Add("VALIDATION_UNKNOWN_VARIABLE", $"Variable '{name.AsString()}' is not declared in this context.", path);
                return Unknown;
            case VmNodeKind.If: return Union([Child("then"), Child("else")]);
            // Assignments may be conditional or repeated in a loop. Do not infer a
            // local's type or definite assignment from the order of this static visit.
            case VmNodeKind.GetLocal: return Unknown;
            case VmNodeKind.SetLocal: return Child("value");
            case VmNodeKind.While: return Union([Child("body"), new[] { "null" }]);
            case VmNodeKind.Sequence:
                return children["steps"].Count == 0 ? ["null"] : Child("steps");
        }
        // Built-in inference rules are applied only to built-ins, never to similarly named project metadata.
        if (definition.Origin == "builtin")
        {
            if (definition.Output.Inference == "same_as_input") return Child("value");
            if (definition.Output.Inference == "selected_input") return Union(children.Values.SelectMany(value => value));
            if (definition.Output.Inference == "vm_promotion")
            {
                var left = Child("left"); var right = Child("right");
                if (left.Contains("any") || right.Contains("any")) return Unknown;
                var promoted = new HashSet<string>(StringComparer.Ordinal);
                foreach (var a in left)
                    foreach (var b in right)
                    {
                        var aType = Enum.Parse<ValueType>(a, true); var bType = Enum.Parse<ValueType>(b, true);
                        var target = definition.Operation == "add" && (aType == ValueType.String || bType == ValueType.String)
                            ? ValueType.String : ConversionTable.CommonType(aType, bType);
                        string output = target.ToString().ToLowerInvariant();
                        if (definition.Output.Types.Contains(output) && ConversionTable.CanConvertType(aType, target) && ConversionTable.CanConvertType(bType, target))
                            promoted.Add(output);
                    }
                if (promoted.Count > 0) return promoted.ToArray();
                Add("VALIDATION_TYPE_MISMATCH", $"Operation '{definition.Operation}' does not support {string.Join('|', left)} and {string.Join('|', right)}.", path);
                return Unknown;
            }
        }
        return definition.Output.Types;
    }
}
