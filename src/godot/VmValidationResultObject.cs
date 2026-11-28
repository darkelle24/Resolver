#nullable enable
using Godot;
namespace VMRuntime.GodotApi;

/// <summary>All static diagnostics and possible result types for a fragment.</summary>
[GlobalClass]
public partial class VmValidationResultObject : RefCounted
{
    internal VmValidationResult? Data;
    public bool Success => Data?.Success ?? false;
    public bool Truncated => Data?.Truncated ?? false;
    public Godot.Collections.Array<string> InferredTypes => Data is null ? new() : new(Data.InferredTypes);
    public Godot.Collections.Array<VmCompilationErrorObject> Diagnostics
    {
        get
        {
            var result = new Godot.Collections.Array<VmCompilationErrorObject>();
            if (Data is not null)
                foreach (var error in Data.Diagnostics) result.Add((VmCompilationErrorObject)VmErrorObject.Wrap(error));
            return result;
        }
    }
    public string ToJson() => ToJson(true);
    public string ToJson(bool indented) => Data?.ToJson(indented) ?? "null";
    internal static VmValidationResultObject Wrap(VmValidationResult data) => new() { Data = data };
}
