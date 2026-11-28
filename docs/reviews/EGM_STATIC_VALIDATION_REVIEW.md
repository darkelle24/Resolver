# EGM review: static fragment validation

Target: docs/STATIC_VALIDATION.md, full file, checked against the implementation,
README usage and tests on branch `codex/fragment-static-validation`.

Two reviewers per round: Codebase Details and Design Critic. Each reviewer read
its bundled EGM persona and the implementation-readiness or feature-spec standard.
All reviewers were spawned with `fork_turns: "none"`. Parent conversation history
was not supplied. Exclusion of host instruction files was not independently tested.
Reviewers were read-only; builds and runtime checks were performed by the primary
agent, not inferred from reviewer completion. Graph navigation used graphify or a
scoped graph.json fallback when the installed Python was inaccessible in sandbox.

## Findings and resolution

| ID | Severity | Finding | Resolution | Regression evidence |
| --- | --- | --- | --- | --- |
| F1 | Major | Arithmetic inference used common promotion for mixed string addition, while runtime addition forces string. Raised by both round-1 reviewers. | Fixed: apply the runtime addition override using type metadata without executing conversions. | Both operand orders, collection/string and union cases; a differential test covers 576 arithmetic type pairs and checks every successful runtime result. |
| F2 | Major | Recursive registered expression defaults could exhaust the call stack before the node limit. Raised by round-1 Design Critic. | Fixed: global expression-expansion depth limit of 128, reported as JSON_DEPTH_LIMIT. | Self-referencing extension default returns one structured diagnostic. |
| F3 | Major | Defaults accepted with JSON depths above 64 were reparsed at a lower default depth and could throw JsonException. Raised by round-1 Design Critic; Codebase Details also noted it as a shared existing compiler limitation. | Fixed: parse defaults with MaxDepth 128 in validation and compilation. | A depth-70 parameter default and input default both validate, compile and execute. |

No findings were contested or accepted as unresolved risks. The diagnostic limit
also remains capped at 256 when a fatal traversal budget is reached.

## Round status

| Round | Codebase Details | Design Critic | Result |
| --- | --- | --- | --- |
| 1 | Completed; F1 | Completed; F1, F2, F3 | Not clean; fixes applied and tested. |
| 2 | Completed; no actionable findings | Completed; no actionable findings | Clean. |
| 3 | Completed; no actionable findings | Completed; no actionable findings | Clean. |

Converged after three rounds: rounds 2 and 3 were consecutive clean rounds. All
six requested reviewer executions completed. No open Blocker, Major or Nit findings.

## Executed verification

- Source tests: 84/84 passed, including the 20 new validation checks.
- Packaged-core tests: 84/84 passed using a new NuGet cache and local packages.
- `dotnet build Resolver.csproj`: succeeded with zero warnings and errors.
- Core and Godot NuGet packaging: succeeded locally; no publication performed.
- Consuming Godot project: restored from local packages in a fresh NuGet cache
  and built with zero warnings and errors.
- Godot .NET 4.7.2 packaged headless import and GDScript smoke: PASS. New wrapper
  resource UIDs are included in the package; final import had no missing-UID warnings.
- Fresh node catalogue export: byte-for-byte unchanged from docs/node_catalog.json.
- `git diff --check`: passed.
- `graphify update .`: completed after implementation and regression fixes.

## Remaining limits

Validation is advisory. Opaque host results remain `any`; partial type unions are
rejected only when no possible type is accepted. All branches are checked, including
unreachable ones. Host side effects, value-dependent conversion, zero division,
bounds and budgets remain execution checks. Custom compiler bodies are not called
or verified. These limits are documented in the README and implementation contract.
