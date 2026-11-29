using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using System.Text.Json.Nodes;
using VMRuntime.Diagnostics;
using VMRuntime.Logging;

namespace VMRuntime;

/// <summary>Public engine API: compile/cache once, then execute with independent per-call variables.</summary>
public sealed class VmEngine
{
    private readonly IVmLogger _logger;
    private readonly IVmHostObjects _host;
    private readonly object _gate = new();
    private readonly Dictionary<(string File, string Id, string RootPath, bool Fragment), CompiledScript> _cache = new();
    private readonly Dictionary<string, Func<IReadOnlyList<DynValue>, DynValue>> _functions = new(StringComparer.Ordinal);
    private readonly VmJsonCompiler _compiler;
    /// <summary>Registry shared by compilation and catalog export for this engine instance.</summary>
    public VmNodeRegistry Nodes { get; }

    /// <summary>Validates a selected event before compiling it, using one source/schema/registry snapshot.</summary>
    public VmPreparationResult PrepareFragment(JsonNode? fragment, VmContextSchema contextSchema, VmCompilationMetadata? metadata = null)
    {
        ArgumentNullException.ThrowIfNull(contextSchema);
        string json;
        try { json = VmFragmentJson.Serialize(fragment); }
        catch (Exception error) when (error is ArgumentException or InvalidOperationException or JsonException)
        { return VmPreparationResult.Failed(VmJsonCompiler.InvalidFragment(error, metadata ?? new()).Error!); }
        return PrepareFragmentJson(json, contextSchema, metadata);
    }

    /// <summary>Prepares a selected event from a JsonElement without retaining its document.</summary>
    public VmPreparationResult PrepareFragment(JsonElement fragment, VmContextSchema contextSchema, VmCompilationMetadata? metadata = null)
    {
        ArgumentNullException.ThrowIfNull(contextSchema);
        string json;
        try { json = fragment.GetRawText(); }
        catch (InvalidOperationException error)
        { return VmPreparationResult.Failed(VmJsonCompiler.InvalidFragment(error, metadata ?? new()).Error!); }
        return PrepareFragmentJson(json, contextSchema, metadata);
    }

    /// <summary>Validates event JSON and compiles only after validation succeeds; never executes the event.</summary>
    public VmPreparationResult PrepareFragmentJson(string json, VmContextSchema contextSchema, VmCompilationMetadata? metadata = null)
    {
        ArgumentNullException.ThrowIfNull(json);
        ArgumentNullException.ThrowIfNull(contextSchema);
        var schema = contextSchema.Snapshot();
        VmCompilationMetadata context;
        try { context = (metadata ?? new()).Snapshot(); }
        catch (ArgumentException error)
        {
            var diagnostic = VmJsonCompiler.InvalidFragment(error, metadata ?? new(), "INVALID_METADATA").Error!;
            return new(json, new(), schema, VmValidationResult.Failed(diagnostic));
        }
        VmValidationResult validation;
        VmCompilationResult? compilation = null;
        lock (_gate)
        {
            var nodes = Nodes.Snapshot();
            try { validation = new VmFragmentValidator(new LocatedJson(json, context.SourceFile, context), nodes, schema).Run(); }
            catch (VmCompileFault error) { validation = VmValidationResult.Failed(error.Error); }
            if (validation.Success) compilation = CompileFragmentSnapshot(json, context, nodes);
        }
        if (compilation?.Error is { } failure) _logger.Log(failure);
        return new(json, context, schema, validation, compilation);
    }

    /// <summary>Statically checks a parsed fragment against an event context, without compiling or executing callbacks.</summary>
    public VmValidationResult ValidateFragment(JsonNode? fragment, VmContextSchema contextSchema, VmCompilationMetadata? metadata = null)
    {
        ArgumentNullException.ThrowIfNull(contextSchema);
        string json;
        try { json = VmFragmentJson.Serialize(fragment); }
        catch (Exception error) when (error is ArgumentException or InvalidOperationException or JsonException)
        { return VmValidationResult.Failed(VmJsonCompiler.InvalidFragment(error, metadata ?? new()).Error!); }
        return ValidateFragmentJson(json, contextSchema, metadata);
    }

    /// <summary>Checks a selected JsonElement; the document need not remain alive after validation.</summary>
    public VmValidationResult ValidateFragment(JsonElement fragment, VmContextSchema contextSchema, VmCompilationMetadata? metadata = null)
    {
        ArgumentNullException.ThrowIfNull(contextSchema);
        string json;
        try { json = fragment.GetRawText(); }
        catch (InvalidOperationException error)
        { return VmValidationResult.Failed(VmJsonCompiler.InvalidFragment(error, metadata ?? new()).Error!); }
        return ValidateFragmentJson(json, contextSchema, metadata);
    }

    /// <summary>Checks fragment JSON text. Syntax errors stop parsing; independent expression errors are collected.</summary>
    public VmValidationResult ValidateFragmentJson(string json, VmContextSchema contextSchema, VmCompilationMetadata? metadata = null)
    {
        ArgumentNullException.ThrowIfNull(json);
        ArgumentNullException.ThrowIfNull(contextSchema);
        // Invalid host contracts are argument errors, as in Execute; malformed script data are diagnostics.
        var schema = contextSchema.Snapshot();
        VmCompilationMetadata? context;
        try { context = metadata?.Snapshot(); }
        catch (ArgumentException error)
        { return VmValidationResult.Failed(VmJsonCompiler.InvalidFragment(error, metadata!, "INVALID_METADATA").Error!); }
        try
        {
            var source = new LocatedJson(json, context?.SourceFile ?? "<json>", context);
            return new VmFragmentValidator(source, Nodes.Snapshot(), schema).Run();
        }
        catch (VmCompileFault error) { return VmValidationResult.Failed(error.Error); }
    }

    /// <summary>Creates a ready-to-use engine; logging and object access are injected by the host.</summary>
    public VmEngine(IVmLogger? logger = null, IVmHostObjects? host = null, VmNodeRegistry? nodes = null)
    {
        (_logger, _host) = (logger ?? NullVmLogger.Instance, host ?? new UnavailableHostObjects());
        Nodes = nodes ?? new();
        _compiler = new(Nodes);
    }

    /// <summary>Compiles JSON or returns the cached program when its source hash is unchanged.</summary>
    public VmCompilationResult CompileJson(string json, string sourceFile = "<json>", string? scriptId = null)
    {
        ArgumentNullException.ThrowIfNull(json);
        ArgumentException.ThrowIfNullOrWhiteSpace(sourceFile);
        string id = scriptId ?? sourceFile;
        string hash = Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(json))).ToLowerInvariant();
        VmCompilationResult result;
        lock (_gate)
        {
            var nodes = Nodes.Snapshot();
            if (_cache.TryGetValue((sourceFile, id, "", false), out var cached) && cached.SourceHash == hash && cached.RegistryVersion == nodes.Catalog.RegistryVersion) return new(cached, null);
            result = _compiler.Compile(json, sourceFile, id, nodes);
            if (result.Script is not null) _cache[(sourceFile, id, "", false)] = result.Script;
        }
        if (result.Error is not null) _logger.Log(result.Error);
        return result;
    }

    /// <summary>Compiles only a selected parsed expression, such as item["onAttack"], with merger metadata.</summary>
    /// <param name="fragment">The selected JsonNode; containing/sibling data is not inspected.</param>
    /// <param name="metadata">Identifier, logical root and optional original source map supplied by the caller.</param>
    /// <returns>A cached or newly compiled handle, or a typed compilation failure.</returns>
    public VmCompilationResult CompileFragment(JsonNode? fragment, VmCompilationMetadata metadata)
    {
        ArgumentNullException.ThrowIfNull(metadata);
        try { return CompileFragmentJson(VmFragmentJson.Serialize(fragment), metadata); }
        catch (Exception error) when (error is ArgumentException or InvalidOperationException or JsonException)
        { return ReportFragmentFailure(error, metadata); }
    }

    /// <summary>Compiles a selected JsonElement without compiling the document that contains it.</summary>
    public VmCompilationResult CompileFragment(JsonElement fragment, VmCompilationMetadata metadata)
    {
        ArgumentNullException.ThrowIfNull(metadata);
        try { return CompileFragmentJson(fragment.GetRawText(), metadata); }
        catch (InvalidOperationException error) { return ReportFragmentFailure(error, metadata); }
    }

    /// <summary>Compiles supplied fragment text with merger metadata; no file is opened.</summary>
    public VmCompilationResult CompileFragmentJson(string json, VmCompilationMetadata metadata)
    {
        ArgumentNullException.ThrowIfNull(json);
        ArgumentNullException.ThrowIfNull(metadata);
        VmCompilationMetadata context;
        try { context = metadata.Snapshot(); }
        catch (ArgumentException error) { return ReportFragmentFailure(error, metadata, "INVALID_METADATA"); }
        VmCompilationResult result;
        lock (_gate)
        {
            result = CompileFragmentSnapshot(json, context, Nodes.Snapshot());
        }
        if (result.Error is not null) _logger.Log(result.Error);
        return result;
    }

    private VmCompilationResult CompileFragmentSnapshot(string json, VmCompilationMetadata context, VmNodeRegistrySnapshot nodes)
    {
        string hash = Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(json))).ToLowerInvariant();
        string metadataHash = context.Fingerprint();
        var key = (context.SourceFile, context.EffectiveId, context.RootPath, true);
        if (_cache.TryGetValue(key, out var cached) && cached.SourceHash == hash && cached.MetadataHash == metadataHash && cached.RegistryVersion == nodes.Catalog.RegistryVersion)
            return new(cached, null);
        var result = _compiler.CompileFragmentJson(json, context, nodes);
        if (result.Script is not null) _cache[key] = result.Script;
        return result;
    }

    private VmCompilationResult ReportFragmentFailure(Exception error, VmCompilationMetadata metadata, string code = "JSON_INPUT_TYPE")
    {
        var result = VmJsonCompiler.InvalidFragment(error, metadata, code);
        _logger.Log(result.Error!);
        return result;
    }

    /// <summary>Reads a filesystem file and compiles it if changed. Execute performs no file I/O.</summary>
    public VmCompilationResult LoadAndCompile(string path, string? scriptId = null)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(path);
        try { return CompileJson(File.ReadAllText(path), path, scriptId); }
        catch (Exception error) when (error is IOException or UnauthorizedAccessException)
        {
            var diagnostic = new VmCompilationError("SOURCE_IO", error.Message, new(path));
            _logger.Log(diagnostic);
            return new(null, diagnostic);
        }
    }

    /// <summary>Executes a compiled handle without parsing JSON, using a fresh stack and variable map.</summary>
    /// <param name="script">Reusable compiled program returned by CompileJson or LoadAndCompile.</param>
    /// <param name="variables">Variables for this invocation; collections/host objects retain reference semantics.</param>
    /// <param name="options">Per-call explanation, profiling and execution limits.</param>
    /// <returns>A typed result containing a value or a detailed error, with optional diagnostics.</returns>
    public VmExecutionResult Execute(CompiledScript script, IReadOnlyDictionary<string, DynValue>? variables = null,
        VmExecutionOptions? options = null)
    {
        ArgumentNullException.ThrowIfNull(script);
        options ??= new();
        options.Validate();
        Dictionary<string, Func<IReadOnlyList<DynValue>, DynValue>> functions;
        lock (_gate) functions = new(_functions, StringComparer.Ordinal);
        var context = variables is null ? new Dictionary<string, DynValue>()
            : new Dictionary<string, DynValue>(variables, StringComparer.Ordinal);
        var result = new VM(script.Bytecode, script, context, _host, functions, options).Execute();
        if (result.Explanation is { } explanation) explanation.InspectionIdentity = script.InspectionIdentity;
        if (result.Error is not null) _logger.Log(result.Error);
        return result;
    }

    /// <summary>Registers or replaces an explicitly exposed C#/Lua host callback.</summary>
    public void RegisterFunction(string name, Func<IReadOnlyList<DynValue>, DynValue> callback)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(name);
        ArgumentNullException.ThrowIfNull(callback);
        lock (_gate) _functions[name] = callback;
    }

    /// <summary>Registers a documented project node with eagerly evaluated inputs.</summary>
    public void RegisterNode(VmNodeDefinition definition, Func<VmNodeArguments, DynValue> implementation, bool replace = false)
        => Nodes.Register(definition, implementation, replace);
    /// <summary>Registers a class providing both a node definition and its implementation.</summary>
    public void RegisterNode(IVmJsonNode node, bool replace = false) => Nodes.Register(node, replace);
    /// <summary>Registers an advanced C# node controlling its own input evaluation and bytecode.</summary>
    public void RegisterCompilerNode(IVmJsonNodeCompiler node, bool replace = false) => Nodes.RegisterCompiler(node, replace);
    /// <summary>Gets the typed catalog of JSON nodes registered in this project.</summary>
    public VmNodeCatalog GetNodeCatalog() => Nodes.GetCatalog();
    /// <summary>Exports the current node catalog as JSON for a website or editor.</summary>
    public string GetNodeCatalogJson(bool indented = true) => Nodes.GetCatalogJson(indented);

    /// <summary>Removes cached handles; already returned compiled scripts remain executable.</summary>
    public void ClearCache() { lock (_gate) _cache.Clear(); }
}
