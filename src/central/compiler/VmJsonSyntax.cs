using System.Text.Json.Nodes;
using VMRuntime.Diagnostics;

namespace VMRuntime;

// Shared field and literal rules for compilation and static validation.
internal sealed class VmJsonSyntax(LocatedJson source)
{
    private VmCompileFault Error(string code, string message, string path)
        => new(new VmCompilationError(code, message, source.Locate(path)));
    internal (JsonNode? Value, string Path, bool Present) Field(JsonObject obj, string name, string path, bool required = true)
    {
        if (obj.ContainsKey("inputs") && obj["inputs"] is not JsonObject)
            throw Error("JSON_TYPE", "'inputs' must be an object.", LocatedJson.Child(path, "inputs"));
        bool nested = obj["inputs"] is JsonObject inputs && inputs.ContainsKey(name);
        bool direct = obj.ContainsKey(name);
        if (nested && direct) throw Error("JSON_AMBIGUOUS_INPUT", $"Input '{name}' is defined twice.", path);
        if (nested) return (((JsonObject)obj["inputs"]!)[name], LocatedJson.Child(LocatedJson.Child(path, "inputs"), name), true);
        if (direct) return (obj[name], LocatedJson.Child(path, name), true);
        if (required) throw new VmCompileFault(new VmMissingFieldError(name, source.Locate(path)));
        return (null, LocatedJson.Child(path, name), false);
    }
    internal string Text(JsonNode? node, string path)
    {
        if (node is JsonValue value && value.TryGetValue<string>(out var text) && !string.IsNullOrWhiteSpace(text)) return text;
        throw Error("JSON_TYPE", "Expected a non-empty string.", path);
    }
    internal DynValue Literal(JsonNode? json, string path)
    {
        if (json is null) return DynValue.Null;
        if (json is JsonValue value)
        {
            if (value.TryGetValue<int>(out int integer)) return DynValue.FromInt(integer);
            if (value.TryGetValue<float>(out float number)) return DynValue.FromFloat(number);
            if (value.TryGetValue<bool>(out bool boolean)) return DynValue.FromBool(boolean);
            if (value.TryGetValue<string>(out string? text)) return DynValue.FromString(text!);
        }
        if (json is JsonArray array)
            return DynValue.FromArray(array.Select((item, i) => Literal(item, LocatedJson.Child(path, i.ToString()))).ToList());
        if (json is JsonObject obj)
        {
            if (obj.TryGetPropertyValue("$type", out var tag))
            {
                string type = Text(tag, LocatedJson.Child(path, "$type")).ToLowerInvariant();
                float Number(string key, float? fallback = null)
                {
                    if (!obj.ContainsKey(key) && fallback.HasValue) return fallback.Value;
                    var field = Field(obj, key, path);
                    var scalar = Literal(field.Value, field.Path);
                    if (scalar.Type == ValueType.Int) return scalar.AsInt();
                    if (scalar.Type == ValueType.Float) return scalar.AsFloat();
                    throw Error("JSON_TYPE", $"Component '{key}' must be numeric.", field.Path);
                }
                int Integer(string key)
                {
                    var field = Field(obj, key, path);
                    var scalar = Literal(field.Value, field.Path);
                    if (scalar.Type == ValueType.Int) return scalar.AsInt();
                    throw Error("JSON_TYPE", $"Component '{key}' must be Int32.", field.Path);
                }
                return type switch
                {
                    "vector2" => DynValue.FromVector2(new(Number("x"), Number("y"))),
                    "vector2i" => DynValue.FromVector2i(new(Integer("x"), Integer("y"))),
                    "vector3" => DynValue.FromVector3(new(Number("x"), Number("y"), Number("z"))),
                    "vector3i" => DynValue.FromVector3i(new(Integer("x"), Integer("y"), Integer("z"))),
                    "color" => DynValue.FromColor(new(Number("r"), Number("g"), Number("b"), Number("a", 1))),
                    _ => throw Error("JSON_UNKNOWN_TYPE", $"Unknown literal type '{type}'.", path)
                };
            }
            return DynValue.FromDictionary(obj.ToDictionary(pair => DynValue.FromString(pair.Key),
                pair => Literal(pair.Value, LocatedJson.Child(path, pair.Key))));
        }
        throw Error("JSON_TYPE", "Unsupported literal value.", path);
    }
}
