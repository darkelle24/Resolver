using System.Collections.ObjectModel;
using VMRuntime.Diagnostics;

namespace VMRuntime;

/// <summary>Variables available to one event and its accepted result types. Names are case-sensitive.</summary>
public sealed class VmContextSchema : VmJsonObject
{
    public IReadOnlyDictionary<string, IReadOnlyList<string>> Variables { get; init; }
        = new ReadOnlyDictionary<string, IReadOnlyList<string>>(new Dictionary<string, IReadOnlyList<string>>());
    public IReadOnlyList<string> ResultTypes { get; init; } = ["any"];

    internal VmContextSchema Snapshot()
    {
        ArgumentNullException.ThrowIfNull(Variables);
        var variables = new Dictionary<string, IReadOnlyList<string>>(StringComparer.Ordinal);
        foreach (var (name, types) in Variables)
        {
            ArgumentException.ThrowIfNullOrWhiteSpace(name);
            variables.Add(name, VmNodeDefinition.Types(types));
        }
        return new() { Variables = new ReadOnlyDictionary<string, IReadOnlyList<string>>(variables),
            ResultTypes = VmNodeDefinition.Types(ResultTypes) };
    }
}

/// <summary>Static diagnostics only; success does not guarantee that execution will succeed.</summary>
public sealed class VmValidationResult : VmJsonObject
{
    public bool Success => Diagnostics.Count == 0 && !Truncated;
    public IReadOnlyList<VmCompilationError> Diagnostics { get; }
    /// <summary>Possible return types, or any when the result is not statically known.</summary>
    public IReadOnlyList<string> InferredTypes { get; }
    /// <summary>True when the diagnostic cap stopped analysis before all expressions were visited.</summary>
    public bool Truncated { get; }
    internal VmValidationResult(IEnumerable<VmCompilationError> diagnostics, IEnumerable<string> inferredTypes, bool truncated = false)
        => (Diagnostics, InferredTypes, Truncated) = (Array.AsReadOnly(diagnostics.ToArray()),
            Array.AsReadOnly(inferredTypes.Distinct(StringComparer.Ordinal).Order(StringComparer.Ordinal).ToArray()), truncated);
    /// <summary>Creates a source-aware failure at an adapter boundary.</summary>
    public static VmValidationResult Failed(VmCompilationError error)
    {
        ArgumentNullException.ThrowIfNull(error);
        return new([error], ["any"]);
    }
}
