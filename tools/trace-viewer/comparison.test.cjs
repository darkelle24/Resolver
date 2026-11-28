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

test("comparison rejects different events and missing execution traces", () => {
  const before = attack(), after = attack();
  after.script = "another:onAttack";
  assert.match(C.compare(before, after).error, /same event/);
  after.script = before.script; after.rootPath = "/another";
  assert.match(C.compare(before, after).error, /same event/);
  assert.match(C.compare(before, M.normalize(example(1))).error, /execution trace/);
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
