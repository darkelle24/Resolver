# EGM review of Before / After comparison

Date: 28 November 2026.

Status: all three Major findings and both Nits were reproduced or directly
verified, then repaired. Independent repair audits completed; primary test and
runtime verification passed. At review completion, the comparison and report were
uncommitted. No push was performed during the review.

## Method and scope

This is a focused implementation and contract audit using the installed
Elephant-Goldfish Model Codebase Details persona. It is not the five-stage EGM
design-document pipeline or a certification of the entire repository.

Each reviewer was launched with `fork_turns: "none"`, an explicit reading list,
the installed persona and a bundled standard. Parent conversation turns and
private reasoning were not supplied. Exclusion of project/host instruction files
was not independently tested. Reviewers were read-only and did not run tests or
builds. The primary agent reproduced findings and executed validation.

Targets: `tools/trace-viewer/README.md` and `docs/EVENT_INSPECTION.md`.

| Reviewer | Standard | Scope | Status |
| --- | --- | --- | --- |
| egm_comparison | Feature specification | Comparison, trace model, typed values and bounds | Completed; one Major finding. |
| egm_angular | Implementation readiness | Angular state, source navigation, attachments and presentation | Completed; two Major findings and one Nit. |
| egm_integration | Implementation readiness | Preparation/export, Godot, Electron, packaging and CI | Completed; no actionable findings. |
| egm_recheck_data | Feature specification | Independent review of the corrected data/model behavior | Completed; one additional Nit. |
| egm_recheck_ui | Implementation readiness | Independent review of the corrected Angular behavior | Completed; no actionable findings. |

## Findings and resolution

Line references below identify the implementation read in the initial review;
subsequent repairs can shift them.

### C1 — Major: static parameter truncation and types were lost

Scope: `tools/trace-viewer/comparison.js:37` and `:68`.

The comparator checked only output truncation and compared unwrapped static
inputs. Two different variable names sharing a 4,096-character prefix could have
the same complete output and be reported Unchanged, although their program
parameter snapshots were marked truncated. Unwrapped inputs also lose int/float
type differences. Standalone traces lack this parameter metadata altogether.

Resolution: **PROPOSE FIX — applied**. Read parameter types/truncation from program
metadata; propagate truncated or unavailable metadata to Unknown. Standalone
parameter comparisons have an explicit notice. Compare available static types.
Node regressions cover all three cases. Primary reproduction confirmed that the
old code reported Unchanged without a warning for a truncated static parameter.

### A1 — Major: standalone Before snapshots lost attached originals

Scope: `tools/trace-viewer/src/app/app.component.ts:105` and `model.js:196`.

Pinning Before serialized and reopened the current export. Standalone formats do
not serialize their attached original texts, so pinning dropped those texts.

Resolution: **PROPOSE FIX — applied**. Added `snapshotInspection` to clone the
input with `structuredClone` and independently copy its source map. Source strings remain immutable.
The regression verifies retained attachments, independent maps and detached trace
objects. Primary reproduction showed the old source count changing from one to
zero during pinning.

### A2 — Major: collection previews silently hid differing recorded values

Scope: `tools/trace-viewer/model.js:302` and `app.component.ts:94`.

Nine-element arrays differing only in the ninth value both appeared as the same
eight-element array, without an omission marker. The comparison reported a change
but its detail panel could not reveal that value.

Resolution: **PROPOSE FIX — applied**. Every abbreviated preview has a trailing
ellipsis. The selected output offers View recorded value, with explicit limits:
128 entries per collection, depth 8, 4,096 values and 65,536 characters. Regressions
verify ninth-element visibility and traversal/text bounds. Primary reproduction
confirmed identical, unmarked previews in the old implementation.

### A3 — Nit: source heading did not identify the selected side

Scope: `tools/trace-viewer/src/app/app.component.html:123`.

Only the detail heading identified Before/After, while the README said the source
heading did too. Shared filenames made the source panel ambiguous.

Resolution: **PROPOSE FIX — applied**. Added the selected side to the source-panel
heading while a comparison is active.

### D1 — Nit: serializing the baseline changed floating negative zero

Scope: `tools/trace-viewer/model.js:204` in the repair audit.

The new snapshot helper still cloned through JSON serialization, which turns
floating `-0` into `0`. The comparator uses `Object.is`, so pinning an unchanged
negative-zero trace could immediately show an Output difference.

Resolution: **PROPOSE FIX — applied**. Clone the original input with
`structuredClone`, preserving negative zero and detached objects. A regression
checks signed-zero preservation in both result and trace snapshots. Primary
reproduction confirmed the old helper lost the sign and reported Changed.

## Executed checks

- Initial viewer/model/desktop suite: 30/30 passed.
- First corrected suite, including six new regressions: 36/36 passed.
- Final corrected suite, including the signed-zero regression: 37/37 passed.
- Corrected Angular production compilation: passed.
- Offline production-entry checks: 2/2 passed.
- Core suite, including inspection exports: 92/92 passed. Core sources were not
  modified by these repairs.
- Generated real engine exports for two variable names sharing a truncated
  4,096-character prefix: the corrected comparison reports Unknown, not Unchanged.
- Generated real array executions that differ only in their ninth value: the
  corrected comparison reports one Output change.
- Final Angular build opened in local Electron without a server. Native file
  import, Before pinning and After import worked. Compact previews visibly mark
  omitted entries; View recorded value shows the ninth element as 9 for Before
  and 10 for After. Detail and source headings identify the selected side.
- Whitespace checks passed for changed tracked files and the new comparison files.

## Limits and next verification

Both independent repair audits completed. The final signed-zero adjustment has
not had another fresh Goldfish audit. The Windows portable executable has not
been repackaged with these uncommitted changes. Godot packaging/headless smoke and
remote CI were not rerun in this review. Reviewer conclusions are static checks;
the test results above were produced by the primary agent.
