"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const M = require("./model.js");
require("./examples.js");
const examples = globalThis.ResolverExamples.map(item => item.document);
const clone = value => JSON.parse(JSON.stringify(value));

test("real attack export produces a selectable tree, output and two original sources", () => {
  const model = M.normalize(examples[0]);
  assert.equal(model.output.value, 500);
  assert.equal(model.rows.length, 3);
  assert.equal(model.rows[0].operation, "multiply");
  assert.equal(model.rows[1].parent, model.rows[0].id);
  assert.equal(model.sources.size, 2);
  assert.equal(M.fragmentPointer(model, model.rows[2].path), "/inputs/right");
  assert.equal(model.rows[2].source.file, "mods/balance.json");
});
test("validation diagnostics invert merger provenance to the exact logical fragment", () => {
  const model = M.normalize(examples[1]);
  assert.equal(model.rows.length, 0);
  assert.equal(model.diagnostics[0].error.code, "VALIDATION_UNKNOWN_VARIABLE");
  assert.equal(M.logicalPath(model, model.diagnostics[0]), "/items/sword/onAttack/inputs/left");
  const index = M.locatedSource(model.sourceJson);
  const range = M.nearestLocation(index, "/inputs/left");
  assert.equal(JSON.parse(index.raw.slice(range.start, range.end)).name, "hp_max_targte");
});
test("runtime errors retain the failed operation and original source", () => {
  const model = M.normalize(examples[2]);
  assert.equal(model.success, false);
  assert.equal(model.diagnostics.length, 1);
  assert.equal(model.diagnostics[0].stage, "Execution");
  assert.equal(M.logicalPath(model, model.diagnostics[0]), "/onAttack");
  assert.ok(model.rows.some(row => row.status === "failed"));
});
test("unvisited branches are distinguished from missing data in truncated traces", () => {
  const condition = M.normalize(examples[3]);
  assert.equal(condition.rows[0].node.selected_branch, "then");
  assert.ok(condition.absent.some(row => row.operation === "call" && row.status === "not_visited"));
  const partial = M.normalize(examples[5]);
  assert.equal(partial.explanation.truncated, true);
  assert.ok(partial.absent.length > 0);
  assert.ok(partial.absent.every(row => row.status === "not_recorded"));
  assert.equal(partial.diagnostics[0].error.code, "DIVISION_BY_ZERO");
});
test("loop occurrences remain distinct and in actual execution order", () => {
  const model = M.normalize(examples[4]);
  const bodies = model.rows.filter(row => row.node.inputs?.function === "body");
  assert.deepEqual(bodies.map(row => row.node.output.value), [1, 2, 3]);
  assert.equal(new Set(bodies.map(row => row.node.execution_id)).size, 3);
  assert.equal(new Set(bodies.map(row => row.node.node_id)).size, 1);
  assert.deepEqual(model.rows.map(row => row.node.execution_id), model.rows.map(row => row.node.execution_id).sort((a, b) => a - b));
});
test("standalone explanation, execution, validation and program exports open without invented source", () => {
  assert.equal(M.normalize(examples[0].execution.explanation).sourceJson, null);
  assert.equal(M.normalize(examples[0].execution).output.value, 500);
  assert.equal(M.normalize(examples[1].validation).diagnostics.length, 1);
  const program = M.normalize(examples[0].program);
  assert.ok(program.absent.every(row => row.status === "not_executed"));
});

test("standalone failed explanations retain selectable diagnostics without duplicating execution errors", () => {
  for (const example of [examples[2], examples[5]]) {
    const model = M.normalize(example.execution.explanation);
    assert.equal(model.diagnostics.length, 1);
    assert.equal(model.diagnostics[0].error.code, "DIVISION_BY_ZERO");
    assert.equal(model.diagnostics[0].stage, "Execution");
    assert.ok(model.rows.some(row => row.status === "failed" && row.path === M.logicalPath(model, model.diagnostics[0])));
    assert.equal(M.normalize(example).diagnostics.length, 1);
    assert.equal(M.normalize(example.execution).diagnostics.length, 1);
  }
  const trace = clone(examples[2].execution.explanation);
  delete trace.tree.error.json_instruction;
  assert.equal(M.normalize(trace).diagnostics[0].path, trace.tree.path);
});
test("different scripts, registry revisions and export versions are rejected", () => {
  for (const field of ["source_hash", "metadata_hash", "registry_hash", "registry_version", "root_path", "source_file"]) {
    const input = clone(examples[0]); input.execution.explanation[field] = "different";
    assert.throws(() => M.normalize(input), /same script/);
  }
  const id = clone(examples[0]); id.execution.explanation.script = "another:event";
  assert.throws(() => M.normalize(id), /same event/);
  const version = clone(examples[0]); version.format_version = 2;
  assert.throws(() => M.normalize(version), /version/);
  assert.throws(() => M.normalize({ hello: "world" }), /export/);
});
test("JSON locations preserve Unicode, escaped keys, root and literal null", () => {
  const raw = '{"é":1,"a/b":{"x~y":[true,null,"</script>"]},"__proto__":{"safe":true}}';
  const index = M.locatedSource(raw);
  const value = pointer => { const range = M.nearestLocation(index, pointer); return raw.slice(range.start, range.end); };
  assert.equal(value("/a~1b/x~0y/1"), "null");
  assert.equal(value("/a~1b/x~0y/2"), '"</script>"');
  assert.equal(value("/__proto__/safe"), "true");
  assert.equal(value(""), raw);
  assert.throws(() => M.pointerTokens("/bad~escape"));
});

test("source formatting preserves numeric types, exact tokens, duplicate fields and mappings", () => {
  for (const raw of ["1.0", "-0", "1E+03", "12345678901234567890"]) assert.equal(M.formatSource(raw), raw);
  const raw = '{"a/b":1.0,"escaped":"\\u00e9","same":1,"same":2,"array":[-0,1E-2,{},[]]}';
  const formatted = M.formatSource(raw);
  assert.ok(formatted.includes('\n  "a/b": 1.0,'));
  assert.ok(formatted.includes('"escaped": "\\u00e9"'));
  assert.equal((formatted.match(/"same"/gu) || []).length, 2);
  const index = M.locatedSource(formatted);
  for (const [pointer, token] of [["/a~1b", "1.0"], ["/array/0", "-0"], ["/array/1", "1E-2"]]) {
    const range = M.nearestLocation(index, pointer);
    assert.equal(formatted.slice(range.start, range.end), token);
  }
  assert.deepEqual(JSON.parse(formatted), JSON.parse(raw));
  assert.throws(() => M.formatSource("[".repeat(129) + "0" + "]".repeat(129)), /depth/);
});
test("missing fields highlight the nearest existing parent and ambiguous provenance stays unlinked", () => {
  const range = M.nearestLocation(M.locatedSource('{"inputs":{}}'), "/inputs/left");
  assert.equal(range.exact, false); assert.equal(range.pointer, "/inputs");
  const model = M.normalize(examples[1]);
  model.metadata.source_map["/duplicate"] = model.metadata.source_map["/inputs/left"];
  assert.equal(M.logicalPath(model, model.diagnostics[0]), null);
});
test("literal parameter dictionaries that resemble trace nodes are never executed-child rows", () => {
  const fake = clone(examples[0].execution.explanation.tree);
  const node = { ...fake, node_id: 99, operation: "constant", inputs: { value: fake } };
  const input = { ...examples[0].execution.explanation, tree: node };
  assert.equal(M.normalize(input).rows.length, 1);
  const project = { ...fake, node_id: 101, operation: "project_custom", inputs: { literal_parameter: fake } };
  const standalone = M.normalize({ ...input, tree: project });
  assert.equal(standalone.rows.length, 1);
  assert.equal(standalone.opaqueProjectInputs, true);
});
test("filters retain ancestors of a match and failing nodes", () => {
  const model = M.normalize(examples[0]);
  const filtered = M.filterRows(model.rows, "hp_max_target", false);
  // The variable name lives in parameters; path/operation search remains deterministic.
  assert.equal(filtered.length, 0);
  assert.equal(M.filterRows(model.rows, "read_variable", false).length, 2);
  const failed = M.normalize(examples[2]);
  assert.ok(M.filterRows(failed.rows, "", true).every(row => ["failed", "aborted"].includes(row.status)));
});
test("deep source imports and huge untrusted values are bounded", () => {
  assert.throws(() => M.locatedSource("[".repeat(130) + "0" + "]".repeat(130)), /depth/);
  assert.ok(M.preview({ value: "x".repeat(10000) }).length <= 241);
  let data = {}; const root = data;
  for (let i = 0; i < 1000; i++) { data.child = {}; data = data.child; }
  assert.ok(M.preview(root).includes("…"));
});
test("malformed diagnostics and result shapes are rejected before replacing a usable inspection", () => {
  const diagnostic = clone(examples[1]); diagnostic.validation.diagnostics[0].message = { toString: null };
  assert.throws(() => M.normalize(diagnostic), /malformed/);
  const output = clone(examples[0]); output.execution.value.type = { toString: null };
  assert.throws(() => M.normalize(output), /typed Resolver value/);
  const input = clone(examples[1]); input.validation.diagnostics[0].json_instruction = { inputs: { x: null } };
  assert.throws(() => M.normalize(input), /malformed/);
  const child = clone(examples[0]); child.execution.explanation.tree.inputs.left.output.type = { toString: null };
  assert.throws(() => M.normalize(child), /malformed/);
  const source = clone(examples[0]); source.execution.explanation.tree.source.path = { toString: null };
  assert.throws(() => M.normalize(source), /malformed/);
  const branch = clone(examples[3]); branch.execution.explanation.tree.selected_branch = { toString: null };
  assert.throws(() => M.normalize(branch), /malformed/);
});
test("overlapping source prefixes never pick one of multiple valid inverse locations", () => {
  const model = M.normalize(clone(examples[1]));
  model.metadata.source_map = { "/left": { file: "m.json", path: "/a" }, "/right": { file: "m.json", path: "/a/x" } };
  const diagnostic = { path: null, source: { file: "m.json", path: "/a/x/y" } };
  assert.equal(M.logicalPath(model, diagnostic), null);
  model.metadata.source_map["/left/x"] = { file: "other.json", path: "/override" };
  assert.equal(M.logicalPath(model, diagnostic), model.rootPath + "/right/y");
});
test("flat sources cannot allocate an unbounded location map", () => {
  const raw = "[" + "0,".repeat(200000) + "0]";
  assert.throws(() => M.locatedSource(raw), /200,000 values/);
});

test("valid manually attached sources remain portable when they exceed optional indexing budgets", () => {
  const model = M.normalize(clone(examples[0]));
  const name = "mods/sword.json";
  const raw = "[" + "0,".repeat(200000) + "0]";
  assert.throws(() => M.locatedSource(raw), /200,000 values/);
  M.attachSource(model, name, raw);
  assert.equal(model.sources.get(name), raw);
  const reopened = M.normalize(JSON.parse(M.serializeDocument(model)));
  assert.equal(reopened.sources.get(name), raw);
  assert.throws(() => M.attachSource(model, name, "{"), SyntaxError);
  assert.equal(model.sources.get(name), raw);
});

test("attachments cannot make a download exceed the import limit, including JSON escaping", () => {
  const model = M.normalize(clone(examples[0]));
  // Each source is below 16 MiB, but escaping two such texts would exceed 32 MiB.
  const source = '"' + '\\"'.repeat(4 * 1024 * 1024) + '"';
  assert.ok(Buffer.byteLength(source) < 16 * 1024 * 1024);
  M.attachSource(model, "mods/sword.json", source);
  const previous = model.sources.get("mods/balance.json");
  assert.throws(() => M.attachSource(model, "mods/balance.json", source), /32 MiB/);
  assert.equal(model.sources.get("mods/balance.json"), previous);
  const exported = M.serializeDocument(model);
  assert.ok(Buffer.byteLength(exported) <= M.MAX_BYTES);
  assert.equal(M.normalize(JSON.parse(exported)).sources.get("mods/sword.json"), source);
  assert.equal(M.normalize(JSON.parse(exported)).sources.get("mods/balance.json"), previous);
  assert.deepEqual(JSON.parse(M.serializeDocument(M.normalize(examples[0].execution))), examples[0].execution);
});

test("Before snapshots preserve standalone attachments without sharing mutable source maps or traces", () => {
  const current = M.normalize(clone(examples[0].execution));
  M.attachSource(current, "mods/sword.json", '{"attached":"before"}');
  const before = M.snapshotInspection(current);
  assert.equal(before.sources.get("mods/sword.json"), '{"attached":"before"}');
  M.attachSource(current, "mods/sword.json", '{"attached":"after"}');
  assert.equal(before.sources.get("mods/sword.json"), '{"attached":"before"}');
  before.rows[0].node.output.value = 123;
  assert.equal(current.rows[0].node.output.value, 500);
  before.sources.set("another.json", "{}");
  assert.equal(current.sources.has("another.json"), false);
});

test("in-memory Before snapshots preserve signed zero in recorded floating values", () => {
  const doc = clone(examples[0]);
  doc.execution.value = { type: "float", value: -0, truncated: false };
  doc.execution.explanation.tree.output = doc.execution.value;
  const current = M.normalize(doc), before = M.snapshotInspection(current);
  assert.ok(Object.is(before.output.value, -0));
  assert.ok(Object.is(before.rows[0].node.output.value, -0));
  assert.notEqual(before.rows[0].node.output, current.rows[0].node.output);
});

test("array and object previews explicitly mark omitted recorded entries", () => {
  const a = [1, 2, 3, 4, 5, 6, 7, 8, 9], b = [...a.slice(0, 8), 10];
  assert.equal(M.preview(a), "[1,2,3,4,5,6,7,8]…");
  assert.equal(M.preview(b), "[1,2,3,4,5,6,7,8]…");
  assert.ok(M.preview(Object.fromEntries(a.map(value => ["key" + value, value]))).endsWith("…"));
  assert.equal(M.preview([1, 2]), "[1,2]");
  assert.notEqual(M.preview(a, 65536, 128, 8), M.preview(b, 65536, 128, 8));
  assert.ok(M.preview(a, 65536, 128, 8).includes(",9]"));
  assert.ok(M.preview(b, 65536, 128, 8).includes(",10]"));
});

test("expanded recorded values retain explicit traversal and text limits", () => {
  const large = Array.from({ length: 128 }, () => Array(128).fill("value"));
  assert.ok(M.preview(large, 65536, 128, 8).endsWith("…"));
  assert.ok(M.preview(large, 100, 128, 8).length <= 101);
  let deep = { leaf: 1 };
  for (let i = 0; i < 20; i++) deep = { child: deep };
  assert.ok(M.preview(deep, 65536, 128, 8).endsWith("…"));
});

test("diagnostic normalization preserves stage identity when source code and message match", () => {
  const doc = clone(examples[1]);
  doc.compilation_error = clone(doc.validation.diagnostics[0]);
  const model = M.normalize(doc);
  assert.equal(model.diagnostics.length, 2);
  assert.deepEqual(model.diagnostics.map(row => row.stage), ["Validation", "Compilation"]);
});

test("malformed validation and optional error entries are rejected instead of silently disappearing", () => {
  for (const bad of [null, false, 0, "invalid", []]) {
    const validation = clone(examples[1]);
    validation.validation.diagnostics = [bad];
    assert.throws(() => M.normalize(validation), /diagnostic.*malformed/);
  }
  for (const field of ["compilation_error", "execution"]) {
    const doc = clone(examples[0]);
    if (field === "execution") doc.execution.error = false;
    else doc.compilation_error = false;
    assert.throws(() => M.normalize(doc), /diagnostic.*malformed/);
  }
});

test("runtime propagation deduplicates one fault without erasing distinct explicit logical paths", () => {
  const doc = clone(examples[2]);
  const root = doc.execution.explanation.tree;
  const child = clone(root);
  child.execution_id = 999; child.node_id = 999; child.path += "/another";
  child.inputs = {};
  child.error.json_instruction.path = child.path;
  root.inputs.another = child;
  const model = M.normalize(doc);
  assert.equal(model.diagnostics.length, 2);
  assert.notEqual(model.diagnostics[0].path, model.diagnostics[1].path);
});

test("deduplicating a standalone execution error preserves its available trace fallback path", () => {
  const execution = clone(examples[2].execution);
  delete execution.error.json_instruction;
  delete execution.explanation.tree.error.json_instruction;
  const model = M.normalize(execution);
  assert.equal(model.diagnostics.length, 1);
  assert.equal(model.diagnostics[0].path, execution.explanation.tree.path);
  assert.equal(M.logicalPath(model, model.diagnostics[0]), execution.explanation.tree.path);
  assert.equal(model.diagnostics[0].path, M.normalize(execution.explanation).diagnostics[0].path);
});

test("asymmetric runtime copies coalesce using the unique trace location", () => {
  for (const side of ["result", "trace"]) {
    const execution = clone(examples[2].execution);
    if (side === "result") delete execution.error.json_instruction;
    else delete execution.explanation.tree.error.json_instruction;
    const model = M.normalize(execution);
    assert.equal(model.diagnostics.length, 1);
    assert.equal(model.diagnostics[0].path, execution.explanation.tree.path);
  }
});

test("a propagated parent fault does not replace the failing child's logical location", () => {
  const execution = clone(examples[5].execution);
  delete execution.error.json_instruction;
  const root = execution.explanation.tree, failed = root.inputs["steps/3"];
  delete failed.error.json_instruction;
  root.error = clone(execution.error);
  const model = M.normalize(execution);
  assert.equal(root.status, "aborted");
  assert.equal(model.diagnostics.length, 1);
  assert.equal(model.diagnostics[0].path, failed.path);
});
