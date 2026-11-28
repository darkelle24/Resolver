using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using VMRuntime.Diagnostics;

namespace VMRuntime;

/// <summary>One event validated before compilation. Failed preparation never exposes a runnable handle.</summary>
public sealed class VmPreparationResult : VmJsonObject
{
    public bool Success => Validation.Success && Script is not null;
    public VmValidationResult Validation { get; }
    public VmCompilationError? CompilationError { get; }
    [JsonIgnore] public CompiledScript? Script { get; }
    [JsonIgnore] public string SourceJson { get; }
    [JsonIgnore] public VmCompilationMetadata Metadata { get; }
    [JsonIgnore] public VmContextSchema? ContextSchema { get; }

    internal VmPreparationResult(string json, VmCompilationMetadata metadata, VmContextSchema? schema,
        VmValidationResult validation, VmCompilationResult? compilation = null)
        => (SourceJson, Metadata, ContextSchema, Validation, Script, CompilationError)
            = (json, metadata, schema, validation, compilation?.Script, compilation?.Error);

    /// <summary>Creates a typed adapter failure before a fragment can be prepared.</summary>
    public static VmPreparationResult Failed(VmCompilationError error)
        => new("", new(), null, VmValidationResult.Failed(error));

    /// <summary>Exports a portable inspection document. An attached execution must explain this exact compiled handle.</summary>
    /// <param name="execution">Optional invocation with Explain enabled. It is inspected, never re-executed.</param>
    /// <param name="sourceDocuments">Optional original mod texts, keyed by the filenames used in SourceMap.</param>
    /// <param name="indented">Whether to indent the export.</param>
    public string ExportInspectionJson(VmExecutionResult? execution = null,
        IReadOnlyDictionary<string, string>? sourceDocuments = null, bool indented = true)
    {
        if (execution is not null)
        {
            var trace = execution.Explanation;
            if (Script is null || trace is null || !ReferenceEquals(trace.InspectionIdentity, Script.InspectionIdentity) || trace.Script != Script.Id || trace.SourceFile != Script.SourceFile ||
                trace.SourceHash != Script.SourceHash || trace.MetadataHash != Script.MetadataHash ||
                trace.RootPath != Script.RootPath || trace.RegistryHash != Script.RegistryHash || trace.RegistryVersion != Script.RegistryVersion)
                throw new ArgumentException("The execution must contain an explanation for this exact prepared script.", nameof(execution));
        }
        using var program = Script is null ? null : JsonDocument.Parse(Script.ExportProgramJson(false), new() { MaxDepth = 512 });
        return JsonSerializer.Serialize(new
        {
            Kind = "resolver_inspection", FormatVersion = 1, Success,
            ScriptId = Script?.Id ?? Metadata.EffectiveId, Metadata.RootPath, Metadata.SourceFile,
            SourceHash = Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(SourceJson))).ToLowerInvariant(),
            SourceJson, Metadata, ContextSchema, Validation, CompilationError,
            Program = program?.RootElement, Execution = execution,
            SourceDocuments = sourceDocuments ?? new Dictionary<string, string>()
        }, VmJson.Options(indented));
    }
}
