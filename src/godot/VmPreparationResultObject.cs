#nullable enable
using System.Collections.Generic;
using Godot;
namespace VMRuntime.GodotApi;

/// <summary>Validated event preparation, reusable script and portable viewer export.</summary>
[GlobalClass]
public partial class VmPreparationResultObject : RefCounted
{
    internal VmPreparationResult? Data;
    public bool Success => Data?.Success ?? false;
    public VmValidationResultObject? Validation => Data is null ? null : VmValidationResultObject.Wrap(Data.Validation);
    public VmCompiledScriptObject? Script => Data?.Script is { } script ? VmCompiledScriptObject.Wrap(script) : null;
    public VmCompilationErrorObject? CompilationError => Data?.CompilationError is { } error ? (VmCompilationErrorObject)VmErrorObject.Wrap(error) : null;
    public string ToJson() => ToJson(true);
    public string ToJson(bool indented) => Data?.ToJson(indented) ?? "null";
    public string GetSourceJson() => Data?.SourceJson ?? "";
    public string ExportInspectionJson() => Data?.ExportInspectionJson() ?? "null";
    public string ExportInspectionJson(VmExecutionResultObject execution) => ExportInspectionJson(execution, new());
    /// <summary>Includes optional original texts keyed by the source filenames used in metadata.</summary>
    public string ExportInspectionJson(VmExecutionResultObject? execution, Godot.Collections.Dictionary<string, string> sourceDocuments)
    {
        var sources = new Dictionary<string, string>(System.StringComparer.Ordinal);
        foreach (var pair in sourceDocuments) sources.Add(pair.Key, pair.Value);
        return Data?.ExportInspectionJson(execution?.Data, sources) ?? "null";
    }
    internal static VmPreparationResultObject Wrap(VmPreparationResult data) => new() { Data = data };
}
