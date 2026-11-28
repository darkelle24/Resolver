# Event inspection: completion and EGM validation

Date: 28 November 2026. Branch: `codex/event-trace-viewer`.

Status: validated in the reviewed scope; no remaining actionable EGM findings.

Scope: the existing uncommitted event preparation, portable inspection export,
Godot loader integration and browser viewer. Earlier audit reports are preserved.
This is a focused implementation and contract audit, not the five-stage EGM design
review loop or a security certification of the entire repository.

## Review execution

The reviewers used the installed Elephant-Goldfish Model `codebase_details`
persona, read-only, each with `fork_turns: "none"`. They read the full
`docs/EVENT_INSPECTION.md` contract, their assigned standard and mapped source files.
Parent conversation history was not supplied. Exclusion of host instruction files
was not independently tested. Reviewers did not run builds or tests; execution
results below were obtained by the primary agent.

| Review | Standard | Status | Result |
| --- | --- | --- | --- |
| Core, Godot, loader and packaging | Implementation readiness | Completed | No actionable findings. |
| Viewer, exports, source navigation and bounds | Feature specification | Completed | Three Major/P2 findings; all fixed and covered below. |
| Fresh review of the corrected implementation | Feature specification | Completed | No concrete actionable defects found; all three viewer repairs and loader UID packaging verified statically. |

## Findings and repairs

| ID | Severity | Finding | Repair and evidence |
| --- | --- | --- | --- |
| V1 | Major/P2 | A standalone failed explanation showed no diagnostics because only the enclosing execution result supplied its error. | `model.js:150` collects errors from visited trace rows, deduplicates shared errors and retains the logical path. Tests cover failed and truncated standalone explanations, full executions and bundles. Browser import displays a selectable `DIVISION_BY_ZERO` diagnostic. |
| V2 | Major/P2 | Attaching a valid source failed when its optional location index exceeded its budget. | `model.js:203` validates JSON independently of indexing; the viewer retains its bounded raw-source fallback. A 200,001-value source attaches, displays the explicit unindexed notice, downloads and reopens in the browser. Invalid replacement JSON preserves the previous source. |
| V3 | Major/P2 | Several individually valid source attachments could make a download exceed the 32 MiB import limit. | `model.js:195` serializes compact JSON and checks the full UTF-8 byte size, including JSON escaping, before an attachment is applied. Tests reject the overflowing second attachment while preserving the previous sources and a reimportable export. |
| P1 | Packaging warning | Godot recreated the missing UID for the packaged loader example during import. | Added `examples/on_attack_loader.gd.uid` and packaged it beside the loader. Final import has no missing-UID warning; package contents were inspected. |

## Executed verification

Environment: Windows, .NET SDK 10.0.301, Node 22.7.0, Godot .NET 4.7.2.

- Source core suite: **92/92 passed**.
- Packaged core suite in a new NuGet cache: **92/92 passed**.
- Viewer model suite after fixes: **18/18 passed**.
- Viewer JavaScript syntax check: passed.
- Direct Godot adapter build: zero warnings and zero errors.
- Both NuGet packages built locally. Final Godot package consumed from another
  new cache: build succeeded with zero warnings and zero errors.
- Final packaged headless Godot import and GDScript smoke: **PASS**, including
  event preparation, inspection exports and the packaged loader example.
- Godot package includes preparation wrapper source/UID and loader source/UID.
- Fresh engine-generated inspection examples match the committed fixture after
  newline normalization. Fresh node catalogue matches the committed catalogue.
- Browser checks on the loopback server: the 500-damage example, expression and
  original-source selection, validation diagnostics, truncated trace labels,
  invalid-import state preservation, standalone failure diagnostics, source
  attachment, download and reimport passed. No browser console errors observed.
- Actual browser download round trip checked separately: **405,286 bytes**, result
  **500**, attached original source with **200,001 values** preserved.
- `git diff --check` on the project changes passed. Existing inaccessible
  `.codex/skills/graphify/references` entries were excluded from that check.
- `graphify update .` completed: **1,803 nodes, 4,176 edges, 98 communities**.
  AST extraction only; API cost for this update: **0**.

## Angular and desktop completion verification

The viewer migration is complete: Angular owns the presentation and state, the
interface is in English, and Electron loads the production files directly without
an HTTP server. This completion check used Node 24.22.3 and Electron 45.5.0 on
Windows. It is an implementation check, not an additional EGM review.

- Viewer model and desktop policy: **21/21 passed**.
- Production Angular compilation and offline-entry checks: **2/2 passed**.
- Core source suite, including inspection exports: **92/92 passed**.
- Windows x64 portable packaging: succeeded. Packaging now reuses the pinned
  Electron runtime installed in `node_modules/electron/dist`, avoiding a second
  Electron download.
- The rebuilt portable executable opened the Angular interface from packaged
  local files. The real attack example displayed **500**, three visited
  expressions and two original sources.
- The validation example displayed `VALIDATION_UNKNOWN_VARIABLE`. Original-source
  navigation highlighted `/attack_stat` in `mods/balance.json`.
- Native save and open dialogs completed an export/import round trip. The
  **1,602-byte** JSON reopened with its diagnostic and both original sources intact.
- The test application closed normally after verification.

The executable is available at
`artifacts/trace-viewer/Resolver-Inspector-0.1.0-Windows-x64.exe`.

## Verification limits

The original browser check rejected `file://` navigation; the desktop completion
check above subsequently verified packaged local-file loading in Electron. The Linux CI was
not executed remotely. NuGet caches were new for Resolver packages, while the
installed Godot SDK dependencies were copied from an existing cache. No package
was published and no commit was created.
