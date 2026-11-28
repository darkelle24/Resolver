# EGM review: tabbed workspace, node editor and native files

Status: resolved; completed at the five-round review cap.

Date: 2026-11-28

## Scope and method

The review covers the uncommitted trace-viewer workspace feature on
`codex/event-trace-viewer`, starting from `02e270c`. The target is the full
`tools/trace-viewer/README.md` and the implementation it describes: the Angular
workspace and editor, `workspace.js` and its declarations, Electron file service
and preload bridge, desktop policy, packaging configuration and related tests.

The EGM Codebase Details persona and Implementation Readiness standard were
adapted to review implemented code against documented behavior. This is a code
review, not the five-stage design-document workflow. The user explicitly
authorized corrections and a commit, so the Elephant applies verified fixes
without additional approval gates.

Each Goldfish reviewer starts with `fork_turns: none`, reads the bundled persona,
standard and target, and audits one of three scopes: desktop files/security,
Angular state and interactions, or workspace JSON and expression semantics.
Reviewers receive no conversation history or previous findings. Fresh conversation
context does not establish exclusion of host instruction files or filesystem
isolation. Findings below come from completed reviewers, not merely dispatched
agents. The Elephant verifies findings, applies fixes and runs checks.

This does not establish that every file in the repository is defect-free. The
unchanged runtime receives regression/build verification rather than a new
line-by-line audit. No manual browser or interactive native-dialog session is
included in the verification.

## Findings and resolution

### desktop-1-1: Save as could create files that the editor could not reopen

- Reviewer: `egm_desktop`; severity: Major; decision: PROPOSE FIX; applied.
- Scope: `tools/trace-viewer/desktop/files.cjs:93`, `save` destination validation.
- Reproduction: submit a valid draft name but choose a basename longer than 120
  characters in the native Save dialog. The file was written and returned to the
  renderer, but subsequent saves and opening failed filename validation.
- Correction: validate the canonical destination basename with `W.fileName`
  before writing. A rejected destination leaves files and capabilities unchanged.
- Regression: `Save as validates the chosen filename before changing any file or
  capability` in `desktop/files.test.cjs`.

### editor-1-1: Rejected JSON input could remain visible while Save wrote old text

- Reviewer: `egm_editor`; severity: Major; decision: PROPOSE FIX; applied.
- Scope: `tools/trace-viewer/src/app/editor.component.ts:119`, `updateJson`, and the
  JSON textarea in `editor.component.html`.
- Reproduction: paste more than 2 MiB into the JSON textarea. The draft model
  rejected the edit, while Angular NgModel retained the entered text in its
  control. Save used the previous accepted document, and a previously clean draft
  could close without a warning about the visible rejected text.
- Correction: bind the textarea's value directly to the accepted draft, handle
  input explicitly and restore its value when an edit is rejected.
- Regression: `rejected JSON textarea edits restore the visible text to the saved
  document snapshot` in `editor.test.cjs` exercises accepted input, rejection,
  visible rollback, warning and the text passed to native Save. This is a
  controller/element simulation, not a browser rendering test.

### workspace-1-1: Unknown project events disappeared with direct-field type tags

- Reviewer: `egm_workspace`; severity: Major; decision: PROPOSE FIX; applied.
- Scope: `tools/trace-viewer/workspace.js:115`, `discoverTargets` (formerly `targets`).
- Reproduction: `{ "onAttack": { "type": "project_damage", "amount": 1 } }`
  produced no selectable target, although the runtime accepts both `type` tags
  and direct fields. Known child expressions could appear as separate event roots.
- Correction: retain event-field context during discovery so unknown type-tagged
  event roots stay selectable and opaque, without treating ordinary metadata
  types as operations.
- Regression: `unknown type-tagged event nodes stay opaque without hiding mod
  metadata or exposing their children` in `workspace.test.cjs`.

### workspace-2-1: Builtin type names in mod metadata hid event expressions

- Reviewer: `egm_workspace_r2`; severity: Major; decision: PROPOSE FIX; applied.
- Scope: `tools/trace-viewer/workspace.js`, `targets`.
- Reproduction: `{ "name": "Array blade", "type": "array", "onAttack":
  { "operation": "add", "left": 1, "right": 2 } }` was classified as a
  whole-file array expression, hiding `/onAttack` from the node editor.
- Correction: recognize event-bearing containers before applying the `type`
  shorthand. Explicit `operation` expression tags retain precedence.
- Regression: `mod metadata type collisions do not hide event expressions` covers
  `array`, `constant` and `add` metadata and an actual `type: add` expression.
- This issue also exists without the previous correction; reverting that fix
  would not resolve it, so this is not review churn.

### workspace-3-1: Event-looking metadata exposed opaque expressions and literals

- Reviewer: `egm_workspace_r3_retry`; severity: Major; decision: PROPOSE FIX; applied.
- Scope: `tools/trace-viewer/workspace.js:119`, `discoverTargets` container inference.
- Reproduction: an unknown `onAttack` node with `type: project_damage` and an
  `onHit` property was mistaken for a container. Its child was selected as the
  event root instead of preserving the opaque project node. A `$type: vector2`
  literal with an extra `onHit` property had the same issue.
- Correction: apply container inference only outside established event context
  and never ahead of an explicit `$type` literal. Literal and event identity
  take precedence over metadata-name heuristics.
- Regression: `event context and typed literals take precedence over
  event-looking metadata` covers a project node, standalone typed literal and
  typed event literal.
- This refines the round-2 fix: reverting it would remove this symptom while
  reintroducing metadata type collisions. The user authorized corrections and
  continuation; the underlying precedence rule is corrected and re-reviewed
  within the original five-round cap.

### editor-3-1: Duplicate keys could redirect a visual edit into shadowed JSON

- Reviewer: `egm_editor_r3_retry`; severity: Nit; decision: PROPOSE FIX; applied.
- Scope: `tools/trace-viewer/workspace.js:71`, `patch` source-span validation.
- Reproduction: in `{"onAttack":{"operation":"constant","value":1},"onAttack":{"operation":"constant"}}`,
  applying a value used an indexed descendant from the earlier, shadowed object.
  The effective last object remained unchanged, while the parameter form cleared.
- Correction: trust a selected source span only when it is inside every effective
  ancestor span. Otherwise insert the field into the effective parent. The
  original text and duplicate-key policy remain unchanged.
- Regression: `patching a field under duplicate keys changes the effective
  object and preserves shadowed text` covers direct and nested overwritten
  parent objects. The runtime still rejects duplicate keys when compiling.

### editor-4-1: Variadic inputs bypassed the bounded node outline

- Reviewers: `egm_editor_r4` and `egm_workspace_r4`; severity: Major;
  decision: PROPOSE FIX; applied. These are duplicate observations of one issue.
- Scope: `editor.component.ts`, `inputNodes`, and its template input list.
- Reproduction: a valid sequence with 100,000 scalar steps is about 200 KiB.
  Although the outline stopped at 500 rows, its properties created 100,000 input
  rows and 200,000 buttons, enough to overwhelm the renderer.
- Correction: create controls only for inputs represented in the bounded outline.
  Indicate that remaining inputs are available in JSON mode. The document is
  preserved in full.
- Regression: `large variadic inputs only create controls for nodes present in
  the bounded outline` checks the 100,000-item document, the visible paths and
  preservation of the complete source.

### workspace-4-1: Scalar event fields bypassed target-discovery budgets

- Reviewer: `egm_workspace_r4`; severity: Major; decision: PROPOSE FIX; applied.
- Scope: `workspace.js`, `discoverTargets`, and the editor event selector.
- Reproduction: an object with 100,000 scalar `onA...` fields fits within
  2 MiB and previously produced 100,000 select options. Scalar event matches
  bypassed the recursive visit counter.
- Correction: count scalar and metadata entries toward the 10,000-entry budget,
  bound discovery to 500 event targets and return an explicit truncation flag.
  The editor displays a partial-list notice and preserves JSON access.
- Regression: `event discovery bounds scalar events and metadata entries and
  reports partial results` covers the large event list, a metadata-only budget
  exhaustion, and a complete small event list.

### workspace-5-1: Singular inputs could select a node beyond the outline depth

- Reviewer: `egm_workspace_r5`; severity: Nit; decision: PROPOSE FIX; applied.
- Scope: `editor.component.ts`, `inputNodes`/`selectNode`, and input buttons.
- Reproduction: with 66 nested negate expressions, the last visible node offered
  an Edit button for its child beyond depth 64. Clicking it selected a path absent
  from the outline and incorrectly showed the unsupported-node panel.
- Correction: disable navigation controls for paths outside the outline and guard
  selection itself. Direct users to JSON mode for those inputs.
- Regression: `singular inputs beyond the outline depth cannot move selection
  outside the visible nodes` verifies that selection remains on the visible
  parent with an explanatory notice.

## Review rounds

| Round | Desktop reviewer | Angular reviewer | Workspace reviewer | Result before fixes |
| --- | --- | --- | --- | --- |
| 1 | `egm_desktop`: completed, 1 Major | `egm_editor`: completed, 1 Major | `egm_workspace`: completed, 1 Major | Not clean; 3 fixes applied |
| 2 | `egm_desktop_r2`: completed, no findings | `egm_editor_r2`: completed, no findings | `egm_workspace_r2`: completed, 1 Major | Not clean; 1 fix applied |
| 3 | `egm_desktop_r3`: completed, no findings | `egm_editor_r3_retry`: completed, 1 Nit | `egm_workspace_r3_retry`: completed, 1 Major | Not clean; 2 fixes applied |
| 4 | `egm_desktop_r4`: completed, no findings | `egm_editor_r4`: completed, 1 Major | `egm_workspace_r4`: completed, 2 Majors | Not clean; 2 distinct fixes applied |
| 5 | `egm_desktop_r5`: completed, no findings | `egm_editor_r5`: completed, no findings | `egm_workspace_r5`: completed, 1 Nit | Clean for Blocker/Major; Nit corrected and checked |

The original round-3 editor and workspace attempts did not return completed
reviews after the usage-limit interruption. Each was retried once in a new fresh
context and completed. The failed attempts are not counted as clean reviews.

No findings have been contested, declined, escalated or accepted without a fix.
The configured five-round cap was reached. The final full round contains no
Blocker or Major finding; it is one clean round, so two-consecutive-clean-round
convergence is not established. No additional broad rounds were run. All nine
distinct findings (seven Major, two Nit) were corrected under the user's standing
authorization to fix, validate and commit. There are no known open findings in the
reviewed scope.

## Verification

All final checks passed:

| Check | Result |
| --- | --- |
| `npm test` in `tools/trace-viewer` | 94/94 tests passed |
| `npm run build` | Angular production build and 2/2 build checks passed |
| `dotnet run --project tests/Resolver.Tests.csproj --no-restore` | 103/103 runtime checks passed |
| `dotnet build Resolver.csproj --no-restore` | Passed, zero warnings and zero errors |
| Windows portable packaging with electron-builder | Passed for the final compiled source |
| Final app.asar content comparison | All 8 application sources/assets match the reviewed source and production build |
| `git diff --check` | Passed |

The final Nit was checked again by `egm_workspace_r5` after correction; the
reviewer confirmed it resolved with no remaining same-scope issue.

The Windows executable is generated at
`artifacts/egm-review-20261128/trace-viewer/Resolver-Inspector-0.1.0-Windows-x64.exe`.
Generated binaries remain outside the source commit. Initial packaging attempts
were blocked by filesystem permissions; the successful check used the dedicated
review artifact directory with the necessary execution access. No manual app
launch or interactive save-dialog test was performed.

Graphify's installed launcher references an unavailable Python executable.
Early reviewers attempted the required query and then used scoped traversal of
`graphify-out/graph.json` before source reads. The Elephant successfully queried
and updated Graphify using the installed package with the available Python
interpreter; later reviewers also used this working query command. The AST-only
update uses no model tokens/API calls. Graphify reports
unsupported extensions (including Godot UID files and MSBuild props), so its graph
does not represent every repository file.

## Existing work and archives

The existing review-report migration is preserved. All five earlier reports were
compared to their versions at HEAD and are unchanged apart from newline encoding:
four retain their names in this directory; the former root
`goldfish_review_report.md` is archived as `EGM_STATIC_VALIDATION_REVIEW.md`.
The index and root README link retain this organization.

No skill-installation files are changed. Initial apparent deletions in the mounted
skills directory were permission artifacts and disappeared when read access was
restored.
