# EGM diagnostic comparison review

Date: 28 November 2026.

Status: all five findings repaired and covered by passing regressions. The final
targeted follow-up confirmed D4 resolved with no remaining blocker in its scope.
The user authorized corrections and local commits after verification. No push.

## Method and scope

Focused implementation/contract audit using the installed Elephant-Goldfish Model
Codebase Details persona. This is not the five-stage design-document pipeline.
Reviewers were read-only, launched with `fork_turns: "none"`, the bundled persona,
a designated standard, both target documents and an explicit source reading list.
Parent conversation history was not supplied. Host/project instruction-file
exclusion was not independently tested. Runtime reproduction and tests were run
by the primary agent, not the reviewers.

Targets: `tools/trace-viewer/README.md`, `docs/EVENT_INSPECTION.md`, and their mapped
comparison, normalization and Angular implementation.

| Reviewer | Standard | Status |
| --- | --- | --- |
| egm_diagnostic_data | Feature specification | Completed all required reads; two Blocker findings. |
| egm_diagnostic_ui | Implementation readiness | Completed all required reads; one overlapping Major and one Nit. |
| egm_diagnostic_recheck | Feature specification | Completed all required reads; one additional Major. |
| egm_diagnostic_final | Feature specification | Completed all required reads; one further Blocker concerning asymmetric runtime metadata. |

The same final reviewer then checked the D4 repair in a targeted follow-up,
after a Graphify query and source inspection. It confirmed that both asymmetric
copies coalesce and that an aborted parent preserves the failing child's location.
This follow-up was not a new fresh review or a full audit of the entire feature.

## Findings and resolution

Line references identify the initial reviewed implementation, before the repairs.

### D1 — Blocker: malformed entries could establish false resolution

Scope: `tools/trace-viewer/model.js:141` and `comparison.js:57–63`.

Nonobject validation diagnostics were silently skipped. A result with
`success:false`, `diagnostics:[null]`, `truncated:false` could then appear complete
and classify a previous validation error as Resolved.

Resolution: **PROPOSE FIX — applied**. Reject malformed retained validation entries
and malformed non-null optional error entries. Null optional error properties
still mean no error. Import rejection occurs before the current inspection is
replaced. Regressions cover null, booleans, numbers, strings and arrays, plus
invalid compilation/execution error properties.

Primary reproduction before repair: the previous validation error was reported
`resolved` against the malformed opposite result.

### D2 — Blocker: deduplication erased validation multiplicity

Scope: `tools/trace-viewer/model.js:143–149`; also reported as Major by the UI
reviewer. These are the same underlying defect and are tracked once.

Two invalid expressions can share code, message and original source after merging.
Normalization collapsed them before ambiguity matching, making an ambiguous
two-to-one comparison look like a unique unchanged match.

Resolution: **PROPOSE FIX — applied**. Preserve validation occurrences. Runtime
propagation retains deduplication while incorporating explicit logical error
paths. Regressions verify three Unknown entries for an ambiguous two-to-one match,
and preservation of two distinct runtime paths without duplicating one fault's
result/tree propagation.

Primary reproduction before repair: two validation entries became one normalized
entry, with Unchanged=1 and Unknown=0.

### U1 — Nit: Before partial-result notices disappeared

Scope: `tools/trace-viewer/comparison.js:139–140`.

When every retained diagnostic matched, a partial Before validation produced no
Unknown entry. Importing a complete After cleared the old notice, and comparison
warnings did not mention Before truncation.

Resolution: **PROPOSE FIX — applied**. Emit persistent side-specific notices for
partial stage results, independently of the number of Unknown rows. The regression
checks Before and After notices even when all observed diagnostics are Unchanged.

Primary reproduction before repair: the diagnostic comparison warnings were empty.

### D3 — Major: execution-error deduplication lost the trace fallback path

Scope: `tools/trace-viewer/model.js:149`, identified during the repair audit.

The result-level error was retained first with no logical path. When the same
fault appeared in a trace row without optional `json_instruction` metadata, the
duplicate was dropped together with the row's known logical path. Standalone
execution imports could lose navigation and matching information that remained
available when opening the explanation alone.

Resolution: **PROPOSE FIX — applied**. Store retained diagnostics in the dedup map
and enrich a missing path from the later trace row. Keep one diagnostic per fault.
Regressions verify standalone navigation and logical matching across changed
original-source provenance.

Primary reproduction before repair: a standalone execution reported a null path,
while its explanation alone retained `/onAttack`.

### D4 — Blocker: asymmetric runtime metadata duplicated one fault

Scope: the deduplication key in `tools/trace-viewer/model.js`, found in the final
focused audit. If only the result-level error lost `json_instruction`, its key
differed from its trace copy and the same fault appeared twice.

Resolution: **PROPOSE FIX — applied**. Index available logical runtime locations
before collecting diagnostics. When a fault has a unique trace location, use it
for copies without optional instruction metadata. Explicitly different logical
paths remain distinct. Parent propagation does not supply the failing child's
location. Regressions cover missing metadata on either copy and an aborted parent.

## Verification

- Initial source suite: 52/52 passed; Angular build and 2/2 entry checks passed.
- First repaired source suite: 56/56 passed, including four new regression tests.
- Final source suite: 60/60 passed, including all D1–D4 and U1 regressions.
- Final Angular production build and 2/2 offline/English entry checks passed.
- Windows x64 portable packaging completed successfully (163,601,632 bytes).
- All five packaged build/desktop files in `app.asar` match the current build
  byte for byte. The initial verification command used POSIX archive separators;
  repeating it with Windows-native paths passed.
- `graphify update .` completed after the source repairs: 2,001 nodes and 4,529
  edges. It reported 58 files without supported extractors; these are outside
  the graph's coverage.
- Source diff whitespace verification passed. Changes are recorded in separate
  local feature, review-report and graph commits; nothing was pushed.

## Limits

The initial reviewers did not execute tests or UI actions. Remote CI and Godot
smoke were not run for this frontend change. No review of unrelated project files
or inaccessible `.codex` reference entries is claimed. Native UI interaction was
not repeated during this final verification; no final portable startup observation
is claimed.
