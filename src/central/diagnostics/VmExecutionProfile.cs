using System.Text.Json.Serialization;

namespace VMRuntime.Diagnostics;

/// <summary>Versioned counters for one VM invocation. Counts are exclusive to each compiled node.</summary>
public sealed class VmExecutionProfile : VmJsonObject
{
    private const int MaxIdentityLength = 4096;
    public string Format => "resolver.vm-profile";
    public int FormatVersion => 1;
    public Guid InvocationId { get; } = Guid.NewGuid();
    public string Script { get; }
    public string SourceFile { get; }
    public string SourceHash { get; }
    public string RootPath { get; }
    public string MetadataHash { get; }
    public string RegistryHash { get; }
    public int MaxInstructions { get; }
    public int MaxAllocationUnits { get; }
    public int MaxNodes { get; }
    public int Instructions { get; internal set; }
    public long AllocationUnits { get; internal set; }
    public int OmittedInstructions { get; internal set; }
    public long OmittedAllocationUnits { get; internal set; }
    public int UnattributedInstructions { get; internal set; }
    public long UnattributedAllocationUnits { get; internal set; }
    public string? ErrorCode { get; internal set; }
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingDefault)]
    public bool IdentityTruncated { get; }
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingDefault)]
    public bool DetailLimitedBySize { get; internal set; }
    public bool Truncated => OmittedInstructions != 0;
    public bool Partial => Truncated || IdentityTruncated || ErrorCode is not null;
    public IReadOnlyList<VmNodeProfile> Nodes { get; internal set; } = Array.Empty<VmNodeProfile>();

    internal VmExecutionProfile(CompiledScript? script, VmExecutionOptions options)
    {
        Script = LimitIdentity(script?.Id ?? "<assembled>");
        SourceFile = LimitIdentity(script?.SourceFile ?? "<assembled>");
        SourceHash = script?.SourceHash ?? "";
        RootPath = LimitIdentity(script?.RootPath ?? "");
        IdentityTruncated = script is not null && (Script != script.Id || SourceFile != script.SourceFile || RootPath != script.RootPath);
        MetadataHash = script?.MetadataHash ?? "";
        RegistryHash = script?.RegistryHash ?? "";
        MaxInstructions = options.MaxInstructions;
        MaxAllocationUnits = options.MaxAllocatedValues;
        MaxNodes = options.MaxProfileNodes;
    }

    private static string LimitIdentity(string value)
    {
        if (value.Length <= MaxIdentityLength) return value;
        int end = MaxIdentityLength - 1;
        if (char.IsHighSurrogate(value[end - 1])) end--;
        return value[..end] + "…";
    }
}

/// <summary>Own cost and number of entries for one compiled expression, aggregated over all visits.</summary>
public sealed class VmNodeProfile : VmJsonObject
{
    public int NodeId { get; }
    public int? ParentNodeId { get; }
    public string? ParentInput { get; }
    public string Operation { get; }
    public string Path { get; }
    public VmSourceLocation Source { get; }
    public int Entries { get; internal set; }
    public int Instructions { get; internal set; }
    public long AllocationUnits { get; internal set; }

    internal VmNodeProfile(VmNodeInfo node)
        => (NodeId, ParentNodeId, ParentInput, Operation, Path, Source) =
            (node.Id, node.ParentNodeId, node.ParentInput, node.Operation, node.Path, node.Source);
}

internal sealed class VmProfileCollector(Program program, CompiledScript? script, VmExecutionOptions options)
{
    // JSON can escape each UTF-16 code unit as six ASCII bytes. Leave room for report
    // identity, field names, indentation and counters under Atelier's 8 MiB limit.
    private const int MaxNodeTextLength = 1_000_000;
    private readonly VmExecutionProfile _report = new(script, options);
    private readonly IReadOnlyList<int> _sources = program.Sources;
    private readonly IReadOnlyList<VmNodeInfo> _nodes = program.Nodes;
    private readonly Dictionary<int, VmNodeProfile> _measured = new();
    private VmNodeProfile? _current;
    private int _nodeId;
    private long _remainingNodeText = MaxNodeTextLength;

    internal void RecordInstruction(int ip, bool entersNode)
    {
        _nodeId = _sources[ip];
        if (!_measured.TryGetValue(_nodeId, out _current) && _nodeId >= 0 && _measured.Count < _report.MaxNodes)
        {
            var node = _nodes[_nodeId];
            long length = (long)node.Operation.Length + node.Path.Length + node.Source.Path.Length + node.Source.File.Length + (node.ParentInput?.Length ?? 0);
            if (length > _remainingNodeText) _report.DetailLimitedBySize = true;
            else
            {
                _remainingNodeText -= length;
                _current = new(node);
                _measured.Add(_nodeId, _current);
            }
        }

        if (_current is not null)
        {
            _current.Instructions++;
            if (entersNode) _current.Entries++;
        }
        else if (_nodeId < 0) _report.UnattributedInstructions++;
        else _report.OmittedInstructions++;
    }

    internal void ChargeAllocation(int units)
    {
        if (_current is not null) _current.AllocationUnits += units;
        else if (_nodeId < 0) _report.UnattributedAllocationUnits += units;
        else _report.OmittedAllocationUnits += units;
    }

    internal VmExecutionProfile Finish(int instructions, long allocationUnits, string? errorCode)
    {
        _report.Instructions = instructions;
        _report.AllocationUnits = allocationUnits;
        _report.ErrorCode = errorCode;
        _report.Nodes = Array.AsReadOnly(_measured.Values.OrderBy(node => node.NodeId).ToArray());
        return _report;
    }
}
