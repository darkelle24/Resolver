#nullable enable
using System;
using System.Collections.Generic;
using System.Linq;
using Godot;
namespace VMRuntime.GodotApi;

/// <summary>Event variable names mapped to a type string or an array of type strings.</summary>
[GlobalClass]
public partial class VmContextSchemaObject : RefCounted
{
    public Godot.Collections.Dictionary Variables { get; set; } = new();
    public Godot.Collections.Array<string> ResultTypes { get; set; } = new() { "any" };

    internal VmContextSchema ToCore()
    {
        ArgumentNullException.ThrowIfNull(Variables);
        ArgumentNullException.ThrowIfNull(ResultTypes);
        var variables = new Dictionary<string, IReadOnlyList<string>>(StringComparer.Ordinal);
        foreach (var pair in Variables)
        {
            string name = pair.Key.VariantType switch
            {
                Variant.Type.String => pair.Key.AsString(),
                Variant.Type.StringName => pair.Key.AsStringName().ToString(),
                _ => throw new ArgumentException("Variable names must be strings or StringNames.")
            };
            string TypeName(Variant value) => value.VariantType switch
            {
                Variant.Type.String => value.AsString(),
                Variant.Type.StringName => value.AsStringName().ToString(),
                _ => throw new ArgumentException($"Types for variable '{name}' must be strings.")
            };
            IReadOnlyList<string> types = pair.Value.VariantType switch
            {
                Variant.Type.String or Variant.Type.StringName => new[] { TypeName(pair.Value) },
                Variant.Type.Array => pair.Value.AsGodotArray().Select(TypeName).ToArray(),
                Variant.Type.PackedStringArray => pair.Value.AsStringArray(),
                _ => throw new ArgumentException($"Types for variable '{name}' must be a string or an array of strings.")
            };
            variables.Add(name, types);
        }
        return new() { Variables = variables, ResultTypes = ResultTypes.ToArray() };
    }
}
