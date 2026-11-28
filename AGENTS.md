## Review reports

EGM artifact directory: docs/reviews

Store review results in `docs/reviews/`. Archive final reports with descriptive,
feature-specific filenames, preserve earlier reviews, and update the index in
`docs/reviews/README.md`. Do not leave review reports at the repository root.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

When the user types `/graphify`, use the installed graphify skill or instructions before doing anything else.

Rules:
- When graphify-out/graph.json exists, run `graphify query "<question>"` before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. Read raw files only for lines the graph or an earlier read already located. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. When the answer is under a Markdown heading, `graphify section "<heading>"` prints that section's text, so the .md need not be opened. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- Dirty graphify-out/ files are expected after hooks or incremental updates; dirty graph files are not a reason to skip graphify. Only skip graphify if the task is about stale or incorrect graph output, or the user explicitly says not to use it.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.

## Documentation and consumer changelog — required for every commit

Before creating any commit, follow `docs/MAINTENANCE.md` and include the documentation work in that same commit:

- Update `CHANGELOG.md` under `Non publié`. Write for projects consuming Resolver: new capability or behavior, affected API/JSON/error/limit/prerequisite, compatibility or migration impact, and the action they need to take. Do not paste the Git commit log or claim an unverified release.
- Read the documents mapped to the change in `docs/MAINTENANCE.md`; update the affected explanations, examples, contracts and caveats against the actual source. Keep `docs/README.md` and the root README navigation current when moving or adding documentation.
- Add a dated row to the documentation verification journal in `docs/MAINTENANCE.md` describing the lot, documents checked, outcome and checks actually run. Do not claim a check passed if it was not run.
- For an internal-only change, still update the changelog with `Maintenance — aucune action requise pour les projets consommateurs` and record the documentation check. Do not change unrelated behavior guides just to manufacture a diff.
- When node definitions or registry fingerprints change, verify/regenerate both `docs/node_catalog.json` and `tools/trace-viewer/examples.js`, and check Godot catalog assertions. Follow `docs/CONTRIBUTING.md` for the appropriate checks.
- Keep current integration guides separate from historical review evidence. Archive reports only in `docs/reviews/`, preserve previous reviews, and update its index.
- A release section requires an actual version and verified release date. Until then keep changes under `Non publié`; a development version in `Directory.Build.props` is not proof of publication.

This is an agent workflow requirement, not an installed Git hook. Do not create a commit while its consumer changelog or required documentation updates are missing.
