"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const M = require("./model.js");
const C = require("./comparison.js");
require("./examples.js");
const example = index => structuredClone(globalThis.ResolverExamples[index].document);
const attack = () => M.normalize(example(0));

test("comparison aligns logical paths across changed compiler and execution IDs", () => {
  const before = attack(), after = attack();
  for (const row of after.rows) { row.node.node_id += 100; row.node.execution_id += 100; }
  after.programNodes = new Map([...after.programNodes].map(([id, node]) => [id + 100, { ...node, id: id + 100 }]));
  const diff = C.compare(before, after);
  assert.equal(diff.error, "");
  assert.equal(diff.rows.length, 3);
  assert.equal(diff.changed, 0);
  assert.ok(diff.rows.every(row => row.status === "unchanged"));
});

test("comparison exposes 500 to 350 damage and the changed multiplier with its provenance", () => {
  const before = attack(), after = attack();
  after.rows[0].node.output.value = 350;
  after.rows[2].node.output.value = 7;
  after.rows[2].node.inputs.value = 7;
  after.rows[2].source.file = "mods/nerf.json";
  const diff = C.compare(before, after);
  assert.equal(diff.changed, 2);
  assert.deepEqual(diff.rows[0].changes, ["Output"]);
  assert.deepEqual(diff.rows[2].changes, ["Output", "Inputs", "Origin"]);
  assert.equal(diff.rows[2].before.source.file, "mods/balance.json");
  assert.equal(diff.rows[2].after.source.file, "mods/nerf.json");
  assert.equal(before.output.value, 500);
});

test("comparison retains typed differences and ignores dictionary property order", () => {
  const before = attack(), after = attack();
  before.rows[0].node.output = { type: "dictionary", value: { a: 1, b: 2 } };
  after.rows[0].node.output = { type: "dictionary", value: { b: 2, a: 1 }, truncated: false };
  assert.equal(C.compare(before, after).changed, 0);
  before.rows[0].node.output = { type: "int", value: 500 };
  after.rows[0].node.output = { type: "float", value: 500 };
  assert.deepEqual(C.compare(before, after).rows[0].changes, ["Output"]);
});

test("comparison rejects different events and explains missing expression traces", () => {
  const before = attack(), after = attack();
  after.script = "another:onAttack";
  assert.match(C.compare(before, after).error, /same event/);
  after.script = before.script; after.rootPath = "/another";
  assert.match(C.compare(before, after).error, /same event/);
  const diagnosticsOnly = C.compare(before, M.normalize(example(1)));
  assert.equal(diagnosticsOnly.error, "");
  assert.match(diagnosticsOnly.traceNotice, /execution trace/);
  assert.equal(diagnosticsOnly.diagnostics.newCount, 1);
});

test("loop expressions match their recorded occurrence order without collapsing repeats", () => {
  const before = M.normalize(example(4)), after = M.normalize(example(4));
  const bodies = after.rows.filter(row => row.path.endsWith("/body"));
  bodies[1].node.output.value = 99;
  const diff = C.compare(before, after);
  const compared = diff.rows.filter(row => row.path.endsWith("/body"));
  assert.deepEqual(compared.map(row => row.occurrence), [1, 2, 3]);
  assert.deepEqual(compared.map(row => row.status), ["unchanged", "changed", "unchanged"]);
});

test("different selected branches identify both the decision and one-sided recorded expressions", () => {
  const before = M.normalize(example(3)), after = M.normalize(example(3));
  after.rows[0].node.selected_branch = "else";
  after.rows[2].path = "/onAttack/else";
  const diff = C.compare(before, after);
  assert.deepEqual(diff.rows[0].changes, ["Branch"]);
  assert.equal(diff.rows.find(row => row.path === "/onAttack/then").status, "before_only");
  assert.equal(diff.rows.find(row => row.path === "/onAttack/else").status, "after_only");
});

test("partial traces and truncated snapshots never assert identical or missing executions", () => {
  const before = attack(), after = attack();
  after.rows[0].node.output.truncated = true;
  assert.equal(C.compare(before, after).rows[0].status, "unknown");
  after.explanation.truncated = true;
  after.rows.pop();
  const diff = C.compare(before, after);
  assert.equal(diff.changed, 0);
  assert.ok(diff.rows.every(row => row.status === "unknown"));
  assert.match(diff.warnings.join(" "), /partial/);
});

test("comparison bounds value traversal and marks unexamined values unknown", () => {
  const before = attack(), after = attack();
  before.rows[0].node.output.value = Array(100001).fill(0);
  after.rows[0].node.output.value = Array(100001).fill(0);
  const diff = C.compare(before, after);
  assert.equal(diff.rows[0].status, "unknown");
  assert.match(diff.warnings.join(" "), /limit/);
});

test("registry changes warn without preventing comparisons and errors remain visible", () => {
  const before = attack(), after = attack();
  after.explanation.registry_version++;
  after.rows[0].status = "failed";
  after.rows[0].node.error = { code: "CUSTOM_ERROR", message: "Failed" };
  const diff = C.compare(before, after);
  assert.deepEqual(diff.rows[0].changes, ["State", "Error"]);
  assert.match(diff.warnings.join(" "), /different node registries/);
});

test("truncated static parameters cannot establish equality even with equal complete outputs", () => {
  const before = attack(), after = attack();
  for (const model of [before, after]) {
    const row = model.rows[1];
    row.node.inputs.name = "x".repeat(4096);
    model.programNodes.get(row.node.node_id).parameters.name = { type: "string", value: row.node.inputs.name, truncated: true };
  }
  const diff = C.compare(before, after);
  assert.equal(diff.rows[1].status, "unknown");
  assert.equal(diff.uncertain, 1);
  assert.match(diff.warnings.join(" "), /Truncated value snapshots/);
});

test("standalone traces without static parameter metadata remain conservatively unknown", () => {
  const before = M.normalize(example(0).execution), after = M.normalize(example(0).execution);
  const diff = C.compare(before, after);
  assert.equal(diff.rows[0].status, "unchanged");
  assert.equal(diff.rows[1].status, "unknown");
  assert.equal(diff.rows[2].status, "unknown");
  assert.match(diff.warnings.join(" "), /Parameter types or truncation flags are unavailable/);
});

test("static parameter types differ even when unwrapped values and outputs match", () => {
  const a = example(0), b = example(0);
  for (const [doc, type] of [[a, "int"], [b, "float"]]) {
    doc.execution.explanation.tree.operation = "project_custom";
    doc.execution.explanation.tree.inputs = { option: 1 };
    doc.program.nodes[0].operation = "project_custom";
    doc.program.nodes[0].parameters = { option: { type, value: 1, truncated: false } };
  }
  const diff = C.compare(M.normalize(a), M.normalize(b));
  assert.equal(diff.changed, 1);
  assert.deepEqual(diff.rows[0].changes, ["Inputs"]);
});

const preparedDocument = () => { const doc = example(0); doc.execution = null; return doc; };
const issue = (code, suffix = "/inputs/left", message = code) => ({
  kind: "compilation", code, message, source: { file: "mods/sword.json", path: "/onAttack" + suffix, line: 0, byte_column: 0 }
});
function validationDocument(diagnostics, truncated = false) {
  const doc = preparedDocument();
  doc.validation = { success: !diagnostics.length && !truncated, diagnostics, inferred_types: ["any"], truncated };
  if (!doc.validation.success) { doc.success = false; doc.program = null; }
  return doc;
}
const diagnosticDiff = (a, b) => C.compare(M.normalize(a), M.normalize(b)).diagnostics;

test("a failed event validation can be resolved without executing either preparation", () => {
  const before = example(1), after = preparedDocument();
  const diff = C.compare(M.normalize(before), M.normalize(after));
  assert.equal(diff.error, "");
  assert.ok(diff.traceNotice);
  assert.equal(diff.rows.length, 0);
  assert.equal(diff.diagnostics.resolvedCount, 1);
  assert.equal(diff.diagnostics.rows[0].before.error.code, "VALIDATION_UNKNOWN_VARIABLE");
  assert.equal(diff.diagnostics.afterCoverage.Validation, "complete");
  assert.equal(diff.diagnostics.afterCoverage.Execution, "unavailable");
});

test("new validation errors are detected after an earlier successful preparation", () => {
  const diff = diagnosticDiff(preparedDocument(), example(1));
  assert.equal(diff.newCount, 1);
  assert.equal(diff.rows[0].before, null);
  assert.equal(diff.rows[0].after.error.code, "VALIDATION_UNKNOWN_VARIABLE");
});

test("unchanged diagnostic identity survives changed messages provenance and line positions", () => {
  const a = example(1), b = example(1);
  b.validation.diagnostics[0].message = "A different variable is unknown.";
  b.validation.diagnostics[0].source.file = "mods/replacement.json";
  b.validation.diagnostics[0].source.line = 100;
  b.metadata.source_map["/inputs/left"] = { ...b.validation.diagnostics[0].source };
  const diff = diagnosticDiff(a, b);
  assert.equal(diff.unchangedCount, 1);
  assert.equal(diff.rows[0].matchedBy, "logical_path");
  assert.notEqual(diff.rows[0].before.error.message, diff.rows[0].after.error.message);
});

test("different error codes or logical locations are separate new and resolved diagnostics", () => {
  const a = validationDocument([issue("VALIDATION_UNKNOWN_VARIABLE")]);
  for (const error of [issue("VALIDATION_TYPE_MISMATCH"), issue("VALIDATION_UNKNOWN_VARIABLE", "/another")]) {
    const diff = diagnosticDiff(a, validationDocument([error]));
    assert.equal(diff.newCount, 1);
    assert.equal(diff.resolvedCount, 1);
    assert.equal(diff.unchangedCount, 0);
  }
});

test("partial validation cannot establish missing errors but retains observed matches", () => {
  const old = issue("VALIDATION_UNKNOWN_VARIABLE"), added = issue("VALIDATION_TYPE_MISMATCH", "/another");
  const before = validationDocument([old], true), after = validationDocument([old, added]);
  const diff = diagnosticDiff(before, after);
  assert.equal(diff.unchangedCount, 1);
  assert.equal(diff.newCount, 0);
  assert.equal(diff.unknownCount, 1);
  assert.match(diff.rows.find(row => row.status === "unknown").reason, /Before validation is incomplete/);
  const resolved = diagnosticDiff(before, preparedDocument());
  assert.equal(resolved.resolvedCount, 1);
});

test("parser or structural failures cannot hide an earlier validation error as resolved", () => {
  const before = validationDocument([issue("VALIDATION_UNKNOWN_VARIABLE")]);
  for (const code of ["JSON_SYNTAX", "JSON_UNKNOWN_OPERATION", "JSON_NODE_LIMIT", "INVALID_METADATA"]) {
    const diff = diagnosticDiff(before, validationDocument([issue(code, "")]));
    assert.equal(diff.resolvedCount, 0);
    assert.equal(diff.unknownCount, 1);
    assert.equal(diff.newCount, 1);
  }
});

test("display-capped validation lists remain partial even if the imported truncated flag is false", () => {
  const before = validationDocument([issue("VALIDATION_UNKNOWN_VARIABLE", "/hidden")]);
  const errors = Array.from({ length: 257 }, (_, i) => issue("VALIDATION_UNKNOWN_VARIABLE", "/v" + i));
  const after = M.normalize(validationDocument(errors));
  assert.equal(after.diagnostics.length, 256);
  assert.equal(after.diagnosticsTruncated.Validation, true);
  const diff = C.compare(M.normalize(before), after).diagnostics;
  assert.equal(diff.resolvedCount, 0);
  assert.ok(diff.rows.some(row => row.status === "unknown" && row.before));
  assert.match(diff.warnings.join(" "), /256 entries/);
});

function runtimeFailure() {
  const doc = example(0), error = issue("DIVISION_BY_ZERO", "", "Division by zero.");
  error.kind = "execution";
  doc.execution.success = false;
  doc.execution.error = error;
  doc.execution.explanation.success = false;
  doc.execution.explanation.tree.error = error;
  doc.execution.explanation.tree.status = "failed";
  return doc;
}

test("an unexecuted preparation cannot resolve a runtime error, while a successful run can", () => {
  const missingRun = diagnosticDiff(runtimeFailure(), preparedDocument());
  assert.equal(missingRun.resolvedCount, 0);
  assert.equal(missingRun.unknownCount, 1);
  assert.match(missingRun.rows[0].reason, /After execution was not recorded/);
  assert.equal(diagnosticDiff(runtimeFailure(), example(0)).resolvedCount, 1);
  assert.equal(diagnosticDiff(example(0), runtimeFailure()).newCount, 1);
});

test("compilation errors require a successful compilation to establish resolution", () => {
  const before = preparedDocument();
  before.program = null; before.success = false;
  before.compilation_error = issue("NODE_COMPILER_ERROR", "");
  assert.equal(diagnosticDiff(before, preparedDocument()).resolvedCount, 1);
  const blocked = diagnosticDiff(before, example(1));
  assert.equal(blocked.resolvedCount, 0);
  assert.equal(blocked.unknownCount, 1);
});

test("a unique original-source match is usable when a logical mapping is unavailable", () => {
  const a = example(1), b = example(1);
  a.metadata.source_map["/duplicate"] = { ...a.metadata.source_map["/inputs/left"] };
  const diff = diagnosticDiff(a, b);
  assert.equal(diff.unchangedCount, 1);
  assert.equal(diff.rows[0].matchedBy, "original_source");
});

test("ambiguous original-source matches remain unknown rather than inventing resolutions", () => {
  const a = example(1), b = example(1);
  a.metadata.source_map["/duplicate"] = { ...a.metadata.source_map["/inputs/left"] };
  a.validation.diagnostics.push({ ...structuredClone(a.validation.diagnostics[0]), message: "Another unknown variable." });
  const diff = diagnosticDiff(a, b);
  assert.equal(diff.unchangedCount, 0);
  assert.equal(diff.newCount, 0);
  assert.equal(diff.resolvedCount, 0);
  assert.equal(diff.unknownCount, 3);
  assert.ok(diff.rows.every(row => row.reason.includes("ambiguous")));
});

test("identical validation occurrences retain ambiguous multiplicity before matching", () => {
  const a = example(1), b = example(1);
  a.metadata.source_map["/duplicate"] = { ...a.metadata.source_map["/inputs/left"] };
  a.validation.diagnostics.push(structuredClone(a.validation.diagnostics[0]));
  const before = M.normalize(a);
  assert.equal(before.diagnostics.length, 2);
  const diff = C.compare(before, M.normalize(b)).diagnostics;
  assert.equal(diff.unchangedCount, 0);
  assert.equal(diff.resolvedCount, 0);
  assert.equal(diff.newCount, 0);
  assert.equal(diff.unknownCount, 3);
});

test("partial Before results keep a warning when every observed diagnostic is unchanged", () => {
  const before = example(1), after = example(1);
  before.validation.truncated = true;
  const diff = diagnosticDiff(before, after);
  assert.equal(diff.unchangedCount, 1);
  assert.equal(diff.unknownCount, 0);
  assert.match(diff.warnings.join(" "), /Before validation results are partial/);
  after.validation.truncated = true;
  assert.match(diagnosticDiff(before, after).warnings.join(" "), /After validation results are partial/);
});

test("matching known but different logical paths never falls back to a reused original source", () => {
  const a = M.normalize(example(1)), b = M.normalize(example(1));
  a.diagnostics[0].path = "/items/sword/onAttack/one";
  b.diagnostics[0].path = "/items/sword/onAttack/two";
  const diff = C.compare(a, b).diagnostics;
  assert.equal(diff.newCount, 1);
  assert.equal(diff.resolvedCount, 1);
  assert.equal(diff.unchangedCount, 0);
});

test("raw validation-only exports without event identity do not compare unrelated fragments", () => {
  const a = M.normalize(example(1).validation);
  const diff = C.compare(a, M.snapshotInspection(a));
  assert.match(diff.error, /same event/);
  assert.equal(diff.diagnostics, null);
});

test("incomplete stage records cannot establish resolution", () => {
  const before = validationDocument([issue("VALIDATION_UNKNOWN_VARIABLE")]);
  const after = preparedDocument();
  after.validation = { success: true };
  assert.equal(diagnosticDiff(before, after).unknownCount, 1);
  const failedCompile = preparedDocument();
  failedCompile.program = null; failedCompile.compilation_error = issue("NODE_COMPILER_ERROR", "");
  after.program = {};
  assert.equal(diagnosticDiff(failedCompile, after).unknownCount, 1);
  const run = preparedDocument(); run.execution = { success: true };
  assert.equal(diagnosticDiff(runtimeFailure(), run).unknownCount, 1);
});

test("runtime fallback paths match a fault even when its original-source provenance changes", () => {
  const a = example(2).execution, b = example(2).execution;
  for (const doc of [a, b]) {
    delete doc.error.json_instruction;
    delete doc.explanation.tree.error.json_instruction;
  }
  b.error.source.file = "mods/replaced.json";
  b.explanation.tree.error.source.file = "mods/replaced.json";
  const diff = C.compare(M.normalize(a), M.normalize(b)).diagnostics;
  assert.equal(diff.unchangedCount, 1);
  assert.equal(diff.unknownCount, 0);
  assert.equal(diff.rows[0].matchedBy, "logical_path");
});
