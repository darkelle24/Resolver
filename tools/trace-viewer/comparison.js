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

  function coverage(model) {
    const validation = model.validation;
    let validated = "unavailable";
    if (validation && Array.isArray(validation.diagnostics) && typeof validation.success === "boolean") {
      const reported = model.diagnostics.filter(item => item.stage === "Validation");
      // Shape/parser/metadata/budget failures can hide further diagnostics.
      validated = validation.truncated || model.diagnosticsTruncated.Validation ||
        validation.truncated !== undefined && typeof validation.truncated !== "boolean" ||
        validation.success !== (validation.diagnostics.length === 0) ||
        reported.some(item => !item.error.code.startsWith("VALIDATION_")) ? "partial" : "complete";
    }
    const compiled = model.bundle?.compilation_error ? "partial" :
      Array.isArray(model.program?.nodes) && Array.isArray(model.program?.instructions) ? "complete" : "unavailable";
    const hasRun = model.execution && typeof model.execution.success === "boolean" && Object.prototype.hasOwnProperty.call(model.execution, "error") ||
      model.explanation && typeof model.explanation.success === "boolean" && Object.prototype.hasOwnProperty.call(model.explanation, "tree");
    const executed = hasRun
      ? model.success && !model.diagnostics.some(item => item.stage === "Execution") ? "complete" : "partial" : "unavailable";
    return { Validation: validated,
      Compilation: model.diagnosticsTruncated.Compilation ? "partial" : compiled,
      Execution: model.diagnosticsTruncated.Execution ? "partial" : executed };
  }

  function diagnosticChanges(before, after) {
    const beforeCoverage = coverage(before), afterCoverage = coverage(after);
    const result = { rows: [], newCount: 0, resolvedCount: 0, unchangedCount: 0, unknownCount: 0,
      beforeCoverage, afterCoverage, warnings: [] };
    function entries(model) {
      return model.diagnostics.map((item, index) => {
        let path = null;
        try { path = M.logicalPath(model, item); } catch { /* Keep uncertain provenance unlinked. */ }
        return { item, index, path, matched: null,
          logicalKey: path === null ? null : JSON.stringify([item.stage, item.error.code, path]),
          sourceKey: JSON.stringify([item.stage, item.error.code, item.source.file, item.source.path]) };
      });
    }
    function groups(list, field) {
      const grouped = new Map();
      for (const entry of list) {
        if (entry.matched || entry[field] === null) continue;
        if (!grouped.has(entry[field])) grouped.set(entry[field], []);
        grouped.get(entry[field]).push(entry);
      }
      return grouped;
    }
    const left = entries(before), right = entries(after);
    const logicalLeft = groups(left, "logicalKey"), logicalRight = groups(right, "logicalKey");
    for (const [key, first] of logicalLeft) {
      const second = logicalRight.get(key) ?? [];
      for (let i = 0; i < Math.min(first.length, second.length); i++) {
        first[i].matched = second[i]; second[i].matched = first[i];
      }
    }
    const sourceLeft = groups(left, "sourceKey"), sourceRight = groups(right, "sourceKey");
    for (const [key, first] of sourceLeft) {
      const second = sourceRight.get(key) ?? [];
      // Fall back only for a unique original-source match with missing logical metadata.
      if (first.length === 1 && second.length === 1 && (first[0].path === null || second[0].path === null)) {
        first[0].matched = second[0]; second[0].matched = first[0];
      } else if (second.length && [...first, ...second].some(entry => entry.path === null)) {
        for (const entry of [...first, ...second]) entry.ambiguous = true;
      }
    }
    function add(first, second) {
      const item = first?.item ?? second.item;
      let status = "unchanged", reason = "";
      if (first?.ambiguous || second?.ambiguous) {
        status = "unknown";
        reason = "Multiple diagnostics share this original-source location; matching is ambiguous.";
      } else if (!second || !first) {
        const other = first ? afterCoverage : beforeCoverage, side = first ? "After" : "Before";
        if (other[item.stage] === "complete") status = first ? "resolved" : "new";
        else {
          status = "unknown";
          reason = `${side} ${item.stage.toLowerCase()} ${other[item.stage] === "partial" ? "is incomplete" : "was not recorded"}; absence cannot establish a change.`;
        }
      }
      const logical = !!(first && second && first.path !== null && first.path === second.path);
      result.rows.push({ id: `diagnostic-${first?.index ?? "none"}-${second?.index ?? "none"}`,
        before: first?.item ?? null, after: second?.item ?? null, status, reason,
        matchedBy: first && second ? logical ? "logical_path" : "original_source" : null });
      result[status === "new" ? "newCount" : status === "resolved" ? "resolvedCount" : status === "unchanged" ? "unchangedCount" : "unknownCount"]++;
    }
    for (const first of left) add(first, first.matched);
    for (const second of right) if (!second.matched) add(null, second);
    for (const [side, stages] of [["Before", beforeCoverage], ["After", afterCoverage]]) {
      const partialStages = Object.entries(stages).filter(([, state]) => state === "partial").map(([stage]) => stage.toLowerCase());
      if (partialStages.length) result.warnings.push(`${side} ${partialStages.join(", ")} results are partial; additional diagnostics may be missing.`);
    }
    if (result.unknownCount) result.warnings.push("Some diagnostics cannot be classified because matching is ambiguous or a check/run is incomplete or not recorded. They remain Unknown.");
    if (Object.values(before.diagnosticsTruncated).some(Boolean) || Object.values(after.diagnosticsTruncated).some(Boolean))
      result.warnings.push("An imported diagnostic list exceeded 256 entries per stage. The displayed list is partial.");
    return result;
  }

  function compare(before, after) {
    const result = { error: "", traceNotice: "", rows: [], changed: 0, uncertain: 0, warnings: [], diagnostics: null };
    if (before.script === "Imported fragment" || after.script === "Imported fragment" ||
        before.script !== after.script || before.rootPath !== after.rootPath) {
      result.error = "Choose two inspections of the same event (matching script ID and root path). For validation-only results, use the complete ExportInspectionJson export to retain event identity.";
      return result;
    }
    result.diagnostics = diagnosticChanges(before, after);
    if (!before.explanation || !after.explanation) {
      result.traceNotice = "Expression comparison requires two execution traces. Diagnostics can be compared without running the event.";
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
