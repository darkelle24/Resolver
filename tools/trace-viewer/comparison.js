(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory(require("./model.js"));
  else root.ResolverComparison = factory(root.ResolverTraceModel);
})(globalThis, function (M) {
  "use strict";

  // One budget for the whole comparison, including large imported snapshots.
  function equal(left, right, budget) {
    const stack = [[left, right]];
    while (stack.length) {
      if (--budget.remaining < 0) { budget.limited = true; return null; }
      const [a, b] = stack.pop();
      if (Object.is(a, b)) continue;
      if (a === null || b === null || typeof a !== "object" || typeof b !== "object") return false;
      if (Array.isArray(a) !== Array.isArray(b)) return false;
      const keys = Object.keys(a), otherKeys = Object.keys(b);
      if (keys.length !== otherKeys.length) return false;
      if (keys.length + stack.length > budget.remaining) { budget.limited = true; return null; }
      for (const key of keys) {
        if (!Object.prototype.hasOwnProperty.call(b, key)) return false;
        stack.push([a[key], b[key]]);
      }
    }
    return true;
  }

  function index(rows) {
    const counts = new Map(), entries = new Map();
    for (const row of rows) {
      const occurrence = (counts.get(row.path) ?? 0) + 1;
      counts.set(row.path, occurrence);
      entries.set(JSON.stringify([row.path, occurrence]), { row, occurrence });
    }
    return entries;
  }

  function parameters(model, row) {
    const program = model.programNodes.get(row.node.node_id);
    const children = new Set(M.traceChildren(row.node, program).map(child => child.input));
    const values = Object.fromEntries(Object.entries(row.node.inputs).filter(([key]) => !children.has(key)));
    const types = {}, keys = Object.keys(values);
    let unknown = false, truncated = false;
    for (const key of keys) {
      const snapshot = program?.parameters?.[key];
      if (!snapshot || typeof snapshot.type !== "string" || !Object.prototype.hasOwnProperty.call(snapshot, "value")) unknown = true;
      else {
        Object.defineProperty(types, key, { value: snapshot.type, enumerable: true });
        truncated ||= snapshot.truncated === true;
      }
    }
    return { values, types, unknown, truncated };
  }

  function compare(before, after) {
    const result = { error: "", rows: [], changed: 0, uncertain: 0, warnings: [] };
    if (!before.explanation || !after.explanation) {
      result.error = "Both inspections need an execution trace. Enable Explain in the game before exporting.";
      return result;
    }
    if (before.script === "Imported fragment" || after.script === "Imported fragment" ||
        before.script !== after.script || before.rootPath !== after.rootPath) {
      result.error = "Choose two executions of the same event (matching script ID and root path).";
      return result;
    }
    const partial = !!(before.explanation.truncated || after.explanation.truncated || before.displayTruncated || after.displayTruncated);
    if (partial) result.warnings.push("A trace is partial. Occurrence alignment and missing expressions are unknown.");
    if (before.opaqueProjectInputs || after.opaqueProjectInputs)
      result.warnings.push("Some project-node inputs are opaque. Their child expressions may be unavailable.");
    if (before.explanation.registry_hash !== after.explanation.registry_hash || before.explanation.registry_version !== after.explanation.registry_version)
      result.warnings.push("These executions used different node registries; operation behavior may have changed.");
    const left = index(before.rows), right = index(after.rows), keys = new Set([...left.keys(), ...right.keys()]);
    const budget = { remaining: 100000 };
    let truncatedValues = false;
    let missingParameterMetadata = false;
    for (const key of keys) {
      const a = left.get(key), b = right.get(key), changes = [];
      let status;
      if (!a || !b) {
        status = partial || before.opaqueProjectInputs || after.opaqueProjectInputs ? "unknown" : a ? "before_only" : "after_only";
      } else {
        const firstParameters = parameters(before, a.row), secondParameters = parameters(after, b.row);
        const truncated = !!(a.row.node.output?.truncated || b.row.node.output?.truncated || firstParameters.truncated || secondParameters.truncated);
        truncatedValues ||= truncated;
        const missingParameters = firstParameters.unknown || secondParameters.unknown;
        missingParameterMetadata ||= missingParameters;
        let unknown = partial || truncated || missingParameters;
        const fields = [
          ["Operation", a.row.operation, b.row.operation],
          ["State", a.row.status, b.row.status],
          ["Branch", a.row.node.selected_branch ?? null, b.row.node.selected_branch ?? null],
          ["Output", a.row.node.output ? [a.row.node.output.type, a.row.node.output.value] : null,
            b.row.node.output ? [b.row.node.output.type, b.row.node.output.value] : null],
          ["Inputs", missingParameters ? firstParameters.values : [firstParameters.values, firstParameters.types],
            missingParameters ? secondParameters.values : [secondParameters.values, secondParameters.types]],
          ["Error", a.row.node.error ? [a.row.node.error.code, a.row.node.error.message] : null,
            b.row.node.error ? [b.row.node.error.code, b.row.node.error.message] : null],
          ["Origin", [a.row.source.file, a.row.source.path], [b.row.source.file, b.row.source.path]]
        ];
        for (const [label, first, second] of fields) {
          const same = equal(first, second, budget);
          if (same === null) unknown = true;
          else if (!same) changes.push(label);
        }
        status = unknown ? "unknown" : changes.length ? "changed" : "unchanged";
      }
      const row = a?.row ?? b.row;
      result.rows.push({ id: key, path: row.path, occurrence: a?.occurrence ?? b.occurrence,
        before: a?.row ?? null, after: b?.row ?? null, status, changes });
      if (status === "unknown") result.uncertain++;
      else if (status !== "unchanged") result.changed++;
    }
    if (truncatedValues) result.warnings.push("Truncated value snapshots cannot establish equality; those comparisons are marked unknown.");
    if (missingParameterMetadata) result.warnings.push("Parameter types or truncation flags are unavailable. Those comparisons are marked unknown; open complete inspections to retain parameter metadata.");
    if (budget.limited) result.warnings.push("The value comparison limit was reached. Incomplete comparisons are marked unknown.");
    return result;
  }

  return { compare };
});
