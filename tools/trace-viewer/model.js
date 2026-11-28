(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.ResolverTraceModel = api;
})(globalThis, function () {
  "use strict";
  const MAX_BYTES = 32 * 1024 * 1024;
  const MAX_ROWS = 20000;
  const BUILTINS = new Set("add subtract multiply divide modulo equal not_equal greater_than less_than greater_or_equal less_or_equal not negate min max clamp in_range array_get array_set array_remove_at array_push array_length array_contains array_concat object_get object_set object_is_valid object_has_property object_has_method object_get_property_list object_get_method_list constant read_variable if and or while array sequence call object_call".split(" "));
  const object = value => value !== null && typeof value === "object" && !Array.isArray(value);
  const text = value => typeof value === "string" ? value : "";
  const own = (value, key) => Object.prototype.hasOwnProperty.call(value, key);
  const encode = key => String(key).replace(/~/g, "~0").replace(/\//g, "~1");
  function pointerTokens(pointer) {
    if (pointer === "") return [];
    if (typeof pointer !== "string" || pointer[0] !== "/" || /~(?![01])/u.test(pointer)) throw new Error("Invalid JSON Pointer.");
    return pointer.slice(1).split("/").map(key => key.replace(/~1/g, "/").replace(/~0/g, "~"));
  }
  function version(value) {
    if (value && value.format_version !== undefined && value.format_version !== 1) throw new Error("Unsupported export version.");
  }
  function isTrace(value) {
    return object(value) && Number.isInteger(value.node_id) && Number.isInteger(value.execution_id) &&
      typeof value.operation === "string" && typeof value.path === "string" && typeof value.status === "string" && object(value.inputs) && sourceShape(value.source) &&
      (value.selected_branch === undefined || value.selected_branch === null || typeof value.selected_branch === "string");
  }
  function sourceShape(value) {
    return object(value) && typeof value.file === "string" && typeof value.path === "string" &&
      ["line", "byte_column"].every(key => !own(value, key) || typeof value[key] === "number" && Number.isFinite(value[key]));
  }
  function snapshotShape(value) {
    return object(value) && typeof value.type === "string" && own(value, "value");
  }
  function errorShape(error) {
    if (typeof error.code !== "string" || typeof error.message !== "string" || !sourceShape(error.source)) throw new Error("A diagnostic in this export is malformed.");
    if (own(error, "json_instruction")) {
      const instruction = error.json_instruction;
      if (!object(instruction) || (own(instruction, "inputs") && (!object(instruction.inputs) || !Object.values(instruction.inputs).every(snapshotShape))))
        throw new Error("The values in an export diagnostic are malformed.");
    }
  }
  function traceChildren(node, programNode) {
    const children = [];
    // Standalone traces unwrap static parameters, so a project literal can be indistinguishable from a trace node.
    if (!programNode && !BUILTINS.has(node.operation)) return children;
    for (const [key, value] of Object.entries(node.inputs || {})) {
      if ((programNode && own(programNode.parameters || {}, key)) || (node.operation === "constant" && key === "value") ||
          (node.operation === "read_variable" && key === "name")) continue;
      if (object(value) && own(value, "execution_id") && !isTrace(value) || Array.isArray(value) && value.some(item => object(item) && own(item, "execution_id") && !isTrace(item)))
        throw new Error("A trace expression is malformed.");
      if (isTrace(value)) children.push({ edge: key, input: key, node: value });
      else if (Array.isArray(value) && value.length && value.every(isTrace))
        value.forEach((child, index) => children.push({ edge: `${key} · occurrence ${index + 1}`, input: key, node: child }));
    }
    return children.sort((a, b) => a.node.execution_id - b.node.execution_id);
  }
  function normalize(input) {
    if (!object(input)) throw new Error("Choose a Resolver JSON export.");
    version(input);
    let bundle = null, execution = null, explanation = null, validation = null, program = null;
    if (input.kind === "resolver_inspection") {
      if (input.format_version !== 1) throw new Error("Unsupported inspection version.");
      bundle = input;
      execution = object(input.execution) ? input.execution : null;
      explanation = object(execution?.explanation) ? execution.explanation : null;
      validation = object(input.validation) ? input.validation : null;
      program = object(input.program) ? input.program : null;
    } else if (own(input, "tree") && own(input, "source_hash")) explanation = input;
    else if (object(input.explanation) || own(input, "error") || own(input, "value")) {
      execution = input;
      explanation = object(input.explanation) ? input.explanation : null;
    } else if (Array.isArray(input.diagnostics)) validation = input;
    else if (Array.isArray(input.nodes) && Array.isArray(input.instructions)) program = input;
    else throw new Error("This file is not a Resolver inspection, explanation, execution, validation or program export.");
    version(explanation); version(program);
    const identities = [bundle, program, explanation].filter(Boolean);
    for (const field of ["source_hash", "source_file", "metadata_hash", "registry_hash", "registry_version", "root_path"]) {
      const values = identities.map(item => item[field]).filter(value => value !== undefined && value !== null);
      if (new Set(values).size > 1) throw new Error(`The exports do not match the same script (${field}).`);
    }
    const scriptIds = [bundle?.script_id, program?.id, explanation?.script].filter(value => value !== undefined);
    if (new Set(scriptIds).size > 1) throw new Error("The exports do not refer to the same event.");
    if (bundle && typeof bundle.source_json !== "string") throw new Error("The inspection document contains no source text.");
    const metadata = object(bundle?.metadata) ? bundle.metadata : object(program?.metadata) ? program.metadata : {};
    if (object(metadata.source_map)) for (const [path, origin] of Object.entries(metadata.source_map)) {
      pointerTokens(path);
      if (!sourceShape(origin)) throw new Error("A source provenance entry is malformed.");
      pointerTokens(origin.path);
    }
    const rootPath = text(bundle?.root_path ?? explanation?.root_path ?? program?.root_path);
    pointerTokens(rootPath);
    const sourceFile = text(bundle?.source_file ?? explanation?.source_file ?? program?.source_file) || "<source>";
    const sourceJson = bundle ? bundle.source_json : null;
    const sourceHash = text(bundle?.source_hash ?? explanation?.source_hash ?? program?.source_hash);
    const sources = new Map();
    if (object(bundle?.source_documents))
      for (const [name, content] of Object.entries(bundle.source_documents))
        if (typeof content === "string") sources.set(name, content);
    const programNodes = new Map();
    if (Array.isArray(program?.nodes)) {
      if (program.nodes.length > 100000) throw new Error("The program contains too many nodes.");
      for (const node of program.nodes) {
        if (!object(node) || !Number.isInteger(node.id) || typeof node.operation !== "string" || typeof node.path !== "string" || !sourceShape(node.source))
          throw new Error("A program node is malformed.");
        programNodes.set(node.id, node);
      }
    }
    const rows = [], visited = new Set();
    let displayTruncated = false, opaqueProjectInputs = false;
    if (explanation?.tree !== undefined && explanation.tree !== null && !isTrace(explanation.tree)) throw new Error("The trace root is malformed.");
    const stack = isTrace(explanation?.tree) ? [{ node: explanation.tree, depth: 0, parent: null, edge: "root" }] : [];
    while (stack.length) {
      if (rows.length === MAX_ROWS) { displayTruncated = true; break; }
      const entry = stack.pop();
      if (entry.depth > 128) { displayTruncated = true; continue; }
      if (entry.node.output !== null && entry.node.output !== undefined && !snapshotShape(entry.node.output)) throw new Error("A trace value is malformed.");
      if (entry.node.error !== null && entry.node.error !== undefined) {
        if (!object(entry.node.error)) throw new Error("A trace error is malformed.");
        errorShape(entry.node.error);
      }
      const id = `trace-${rows.length}`;
      const row = { ...entry, id, path: entry.node.path, source: entry.node.source, operation: entry.node.operation, status: entry.node.status, absent: false };
      rows.push(row); visited.add(entry.node.node_id);
      if (!programNodes.has(entry.node.node_id) && !BUILTINS.has(entry.node.operation)) opaqueProjectInputs = true;
      const children = traceChildren(entry.node, programNodes.get(entry.node.node_id));
      for (let i = children.length - 1; i >= 0; i--) stack.push({ ...children[i], depth: entry.depth + 1, parent: id });
    }
    const absent = [];
    for (const node of programNodes.values()) {
      if (!visited.has(node.id)) {
        if (absent.length + rows.length >= MAX_ROWS) { displayTruncated = true; break; }
        absent.push({ id: `program-${node.id}`, node, path: text(node.path), source: node.source, operation: text(node.operation),
          depth: 0, parent: null, edge: "", absent: true,
          status: explanation ? explanation.truncated || displayTruncated ? "not_recorded" : "not_visited" : "not_executed" });
      }
    }
    const runtimeIdentity = error => JSON.stringify([error.code, error.message, error.source.file, error.source.path]);
    const runtimePaths = new Map();
    for (const row of rows) {
      const error = row.node.error;
      if (!object(error)) continue;
      const path = typeof error.json_instruction?.path === "string" ? error.json_instruction.path : row.status === "failed" ? row.path : null;
      if (path === null) continue;
      const key = runtimeIdentity(error);
      if (!runtimePaths.has(key)) runtimePaths.set(key, new Set());
      runtimePaths.get(key).add(path);
    }
    function runtimePath(error, fallback = null) {
      if (!object(error) || !sourceShape(error.source)) return fallback;
      if (typeof error.json_instruction?.path === "string") return error.json_instruction.path;
      const paths = runtimePaths.get(runtimeIdentity(error));
      return paths?.size === 1 ? paths.values().next().value : fallback;
    }
    const diagnostics = [], diagnosticKeys = new Map();
    const diagnosticCounts = { Validation: 0, Compilation: 0, Execution: 0 };
    const diagnosticsTruncated = { Validation: false, Compilation: false, Execution: false };
    function addDiagnostic(error, stage, path = null) {
      if (error === null || error === undefined) return;
      if (!object(error)) throw new Error("A diagnostic in this export is malformed.");
      errorShape(error);
      // Validation entries are occurrences: a merger may give distinct invalid
      // expressions exactly the same original source. Only coalesce propagated
      // runtime errors, retaining explicit logical identities when available.
      const logical = typeof error.json_instruction?.path === "string" ? error.json_instruction.path : path;
      const key = JSON.stringify([stage, error.code, error.message, error.source.file, error.source.path, logical]);
      if (stage !== "Validation" && diagnosticKeys.has(key)) {
        const retained = diagnosticKeys.get(key);
        if (retained.path === null && typeof path === "string") retained.path = path;
        return;
      }
      if (diagnosticCounts[stage] === 256) { diagnosticsTruncated[stage] = true; return; }
      diagnosticCounts[stage]++;
      const diagnostic = { id: `error-${diagnostics.length}`, error, stage, source: error.source,
        path: typeof error.json_instruction?.path === "string" ? error.json_instruction.path : path };
      diagnostics.push(diagnostic);
      if (stage !== "Validation") diagnosticKeys.set(key, diagnostic);
    }
    if (Array.isArray(validation?.diagnostics) && validation.diagnostics.length > 256) diagnosticsTruncated.Validation = true;
    for (const error of Array.isArray(validation?.diagnostics) ? validation.diagnostics.slice(0, 256) : []) {
      if (!object(error)) throw new Error("A validation diagnostic in this export is malformed.");
      addDiagnostic(error, "Validation");
    }
    addDiagnostic(bundle?.compilation_error, "Compilation");
    addDiagnostic(execution?.error, "Execution", runtimePath(execution?.error));
    for (const row of rows) addDiagnostic(row.node.error, "Execution", runtimePath(row.node.error, row.status === "failed" ? row.path : null));
    const success = execution ? execution.success === true : explanation ? explanation.success === true : bundle ? bundle.success === true : validation?.success === true;
    const output = execution?.value ?? explanation?.tree?.output ?? null;
    if (output !== null && !snapshotShape(output)) throw new Error("The result in this export is not a typed Resolver value.");
    return { input, bundle, execution, explanation, validation, program, programNodes, metadata, rootPath, sourceFile, sourceJson, sourceHash,
      sources, rows, absent, diagnostics, diagnosticsTruncated, success, displayTruncated, opaqueProjectInputs,
      script: text(bundle?.script_id ?? explanation?.script ?? program?.id) || "Imported fragment",
      output };
  }
  function logicalPath(model, selection) {
    if (typeof selection.path === "string") return selection.path;
    const source = selection.source;
    if (!object(source)) return null;
    const matches = new Set();
    const map = object(model.metadata.source_map) ? model.metadata.source_map : {};
    function resolves(relative) {
      let ancestor = relative;
      while (true) {
        if (own(map, ancestor) && object(map[ancestor])) {
          const origin = map[ancestor];
          return origin.file === source.file && origin.path + relative.slice(ancestor.length) === source.path;
        }
        const slash = ancestor.lastIndexOf("/");
        if (slash < 0) break;
        ancestor = ancestor.slice(0, slash);
      }
      return source.file === model.sourceFile && model.rootPath + relative === source.path;
    }
    for (const [relative, origin] of Object.entries(map)) {
      if (!object(origin) || source.file !== origin.file || typeof origin.path !== "string" || typeof source.path !== "string") continue;
      if (source.path === origin.path || source.path.startsWith(origin.path + "/")) {
        const candidate = relative + source.path.slice(origin.path.length);
        if (resolves(candidate)) matches.add(model.rootPath + candidate);
      }
    }
    if (source.file === model.sourceFile && typeof source.path === "string" &&
        (source.path === model.rootPath || source.path.startsWith(model.rootPath + "/")) && resolves(source.path.slice(model.rootPath.length))) matches.add(source.path);
    return matches.size === 1 ? [...matches][0] : null;
  }
  function fragmentPointer(model, path) {
    if (typeof path !== "string") return null;
    if (path === model.rootPath) return "";
    if (path.startsWith(model.rootPath + "/")) return path.slice(model.rootPath.length);
    return null;
  }
  function serializeDocument(model, sources = model.sources) {
    const content = model.bundle ? { ...model.bundle, source_documents: Object.fromEntries(sources) } : model.input;
    // Compact exports keep formatting from inflating a valid import beyond its size limit.
    const json = JSON.stringify(content);
    if (json.length > MAX_BYTES || new TextEncoder().encode(json).length > MAX_BYTES)
      throw new Error("The export with these sources exceeds 32 MiB. The last usable document is retained.");
    return json;
  }
  function snapshotInspection(model) {
    const snapshot = normalize(structuredClone(model.input));
    // Standalone exports do not serialize attached texts, but an in-memory
    // baseline must retain them in an independent map. Source strings are immutable.
    snapshot.sources = new Map(model.sources);
    return snapshot;
  }
  function attachSource(model, name, content) {
    if (typeof content !== "string" || content.length > 16 * 1024 * 1024 || new TextEncoder().encode(content).length > 16 * 1024 * 1024)
      throw new Error("The source file exceeds 16 MiB.");
    // Source validity does not depend on the optional location index's smaller budgets.
    JSON.parse(content);
    const sources = new Map(model.sources);
    sources.set(name, content);
    if (model.bundle) serializeDocument(model, sources);
    model.sources.set(name, content);
  }
  function locatedSource(raw) {
    if (typeof raw !== "string" || raw.length > 16 * 1024 * 1024 || new TextEncoder().encode(raw).length > 16 * 1024 * 1024) throw new Error("The source is missing or exceeds 16 MiB.");
    JSON.parse(raw);
    const locations = new Map();
    let i = 0, values = 0, pointerCharacters = 0;
    const whitespace = () => { while (/\s/u.test(raw[i] || "") && i < raw.length) i++; };
    function string() {
      const start = i++;
      while (i < raw.length) {
        if (raw[i] === "\\") { i += 2; continue; }
        if (raw[i++] === '"') break;
      }
      return JSON.parse(raw.slice(start, i));
    }
    function value(path, depth) {
      if (depth > 128) throw new Error("The source exceeds the JSON depth limit of 128.");
      pointerCharacters += path.length;
      if (++values > 200000 || pointerCharacters > 32000000)
        throw new Error("The source index is limited to 200,000 values and 32 million pointer characters.");
      whitespace(); const start = i;
      if (raw[i] === "{") {
        i++; whitespace();
        while (raw[i] !== "}") {
          whitespace(); const key = string(); whitespace(); i++;
          value(path + "/" + encode(key), depth + 1); whitespace();
          if (raw[i] !== ",") break;
          i++;
        }
        i++;
      } else if (raw[i] === "[") {
        i++; whitespace(); let index = 0;
        while (raw[i] !== "]") {
          value(path + "/" + index++, depth + 1); whitespace();
          if (raw[i] !== ",") break;
          i++;
        }
        i++;
      } else if (raw[i] === '"') string();
      else { while (i < raw.length && !/[\s,}\]]/u.test(raw[i])) i++; }
      locations.set(path, { start, end: i });
    }
    value("", 0);
    return { raw, locations };
  }
  function nearestLocation(index, pointer) {
    if (pointer === null || pointer === undefined) return null;
    pointerTokens(pointer);
    let candidate = pointer;
    while (!index.locations.has(candidate)) {
      const slash = candidate.lastIndexOf("/");
      if (slash < 0) return null;
      candidate = candidate.slice(0, slash);
    }
    return { ...index.locations.get(candidate), exact: candidate === pointer, pointer: candidate };
  }
  function formatSource(raw) {
    const limit = 2 * 1024 * 1024;
    if (typeof raw !== "string" || raw.length > limit) throw new Error("Source formatting exceeds the 2 MiB text limit.");
    JSON.parse(raw);
    // Keep every token, including .0, exponent spelling, duplicate keys and string escapes.
    const tokens = raw.match(/"(?:\\[\s\S]|[^"\\])*"|true|false|null|-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?|[{}\[\],:]/gu) || [];
    const parts = [];
    let depth = 0, length = 0;
    function append(value) {
      length += value.length;
      if (length > limit) throw new Error("Source formatting exceeds the 2 MiB text limit.");
      parts.push(value);
    }
    const newline = () => append("\n" + "  ".repeat(depth));
    for (let i = 0; i < tokens.length; i++) {
      const token = tokens[i];
      if (token === "{" || token === "[") {
        append(token);
        if (++depth > 128) throw new Error("Source formatting exceeds the depth limit of 128.");
        if (tokens[i + 1] !== "}" && tokens[i + 1] !== "]") newline();
      } else if (token === "}" || token === "]") {
        depth--;
        if (tokens[i - 1] !== "{" && tokens[i - 1] !== "[") newline();
        append(token);
      } else if (token === ",") { append(token); newline(); }
      else if (token === ":") append(": ");
      else append(token);
    }
    return parts.join("");
  }
  function preview(value, max = 240, maxItems = 8, maxDepth = 4) {
    let abbreviated = false, remaining = 4096;
    function bounded(item, depth) {
      if (--remaining < 0 || depth > maxDepth) { abbreviated = true; return "…"; }
      if (typeof item === "string") {
        if (item.length > max) { abbreviated = true; return item.slice(0, max); }
        return item;
      }
      if (Array.isArray(item)) {
        const items = [];
        for (let i = 0; i < Math.min(item.length, maxItems) && remaining > 0; i++) items.push(bounded(item[i], depth + 1));
        if (items.length < item.length) abbreviated = true;
        return items;
      }
      if (object(item)) {
        const keys = Object.keys(item), entries = [];
        for (const key of keys.slice(0, maxItems)) {
          if (remaining <= 0) break;
          entries.push([key, bounded(item[key], depth + 1)]);
        }
        if (entries.length < keys.length) abbreviated = true;
        return Object.fromEntries(entries);
      }
      return item;
    }
    const formatted = JSON.stringify(bounded(value, 0));
    return (formatted === undefined ? "—" : formatted).slice(0, max) + (abbreviated || formatted?.length > max ? "…" : "");
  }
  function filterRows(rows, query, failedOnly) {
    const ids = new Set(), byId = new Map(rows.map(row => [row.id, row]));
    const needle = query.trim().toLocaleLowerCase();
    for (const row of rows) {
      if (failedOnly && !["failed", "aborted"].includes(row.status)) continue;
      if (needle && !`${row.operation} ${row.path} ${row.source?.file || ""} ${row.edge}`.toLocaleLowerCase().includes(needle)) continue;
      let current = row;
      while (current && !ids.has(current.id)) { ids.add(current.id); current = byId.get(current.parent); }
    }
    return rows.filter(row => ids.has(row.id));
  }
  return { MAX_BYTES, normalize, pointerTokens, fragmentPointer, logicalPath, serializeDocument, snapshotInspection, attachSource, locatedSource, nearestLocation, formatSource, preview, filterRows, traceChildren };
});
