# Resolver Inspector

An English-language Angular application for exploring real Resolver event
executions, validation diagnostics and original mod sources.

## Run as a Windows application

Double-click **Resolver-Inspector-0.1.0-Windows-x64.exe** from the release/build
output in `artifacts/trace-viewer/`. This is a portable application: it opens its
own window, works offline and requires no installation, Node.js, .NET runtime,
web browser or separately started server. Use **Open inspection** to select an
export from the game, or explore one of the six included examples.

The first launch of the portable executable extracts its runtime to a temporary
folder. Keep the executable wherever you want to launch it from. The application
is currently unsigned; Windows may identify its publisher as unknown.

The desktop wrapper uses Electron to load the built Angular files directly.
It starts no HTTP server and denies outbound requests. Imported JSON is data;
it never executes game scripts or invokes host callbacks. The renderer has no
Node access, preload bridge or direct filesystem API. Files are opened through
the file chooser; inspection exports use a save dialog.

## Compare two inspections

1. Open the first inspection and select **Use current as Before**.
2. Use **Open inspection** to load the second inspection as After.
3. **Diagnostic changes** groups new, resolved and unchanged errors. It works when
   validation fails, with no execution required. Unknown diagnostics have an
   explanation when a check/run was unavailable, incomplete or ambiguous.
4. Select a diagnostic on either side to open its details and original source.
   When both inspections have traces, the expression table also compares recorded
   values. Turn off **Show only differences** to include unchanged expressions.
   Select either value to inspect that execution's inputs, result and original
   source in the detail and source panels below. Their heading identifies Before
   or After. **Save inspection** continues to save the current After document.

Both inspections must describe the same script ID and root path. Source hashes
and node IDs can differ. Expression comparison requires two traces and compares operations, typed
outputs, static inputs, execution states, selected branches, errors attached to
expressions and original source filenames/pointers. Changes to line numbers alone
do not count as provenance changes. Comparison stays in memory; clearing it or
closing the application discards the Before selection.

Repeated paths match by recorded occurrence order. A changed loop can shift those
occurrences; the pairing does not establish equivalent game iterations. Partial
histories, truncated snapshots and comparisons exceeding the shared 100,000-value
traversal budget are marked **Unknown**. **Only in Before/After** means an expression
appears in just that recorded history, not that source code was added or deleted.
Registry changes and opaque project inputs have explicit notices. The viewer does
not provide a source-text diff.
Complete inspections preserve static parameter types and truncation flags.
Standalone traces lose that metadata; expressions with static parameters remain
**Unknown** when the metadata is unavailable. Attached original texts are retained
in Before even when the imported export is standalone.

### Diagnostic matching and limits

Diagnostics match first by stage (Validation, Compilation or Execution), code and
logical path. A unique original-source filename/pointer can match when logical
metadata is missing; that fallback is labeled. Line numbers and message changes
do not change the error's identity. Repeated identities pair in recorded order.
Both messages remain available. Ambiguous matches stay Unknown.

New and Resolved mean an error is present on only one side and the opposite stage
has a complete result. Successful validation can resolve earlier validation
errors without running the script. It cannot resolve a runtime error when no
execution was recorded. Parser, shape, metadata and budget failures can hide
diagnostics and are treated as partial; failed compilation/execution can also
stop before another error is reached. Observed matches remain Unchanged even in
partial lists. These labels describe the supplied checks/runs, not all future
contexts or branches.

Imports retain up to 256 diagnostics per stage, with an explicit partial-list
notice above that limit. Each comparison group initially renders 50 entries and
offers **Show more diagnostics** with the omitted count. Normalization keeps the
same error separate across different stages and preserves every validation
occurrence, even when two entries have identical messages and original locations.
Repeated runtime propagation is coalesced while retaining explicit logical paths.
When the result-level error lacks a logical path, a unique trace location can
supply it without adding another diagnostic for the same fault. This also works
when only one copy retains optional instruction metadata. Propagated parent
errors do not replace the failing child's location.
Malformed retained diagnostic entries reject the import and preserve the previous
usable inspection. Before/After partial-result notices remain visible even when
all observed errors match and no diagnostic is classified Unknown.

Use `preparation.ExportInspectionJson()` for failures to retain script ID,
root path, fragment text and provenance. A bare validation result remains readable
individually but has no event identity for safe comparison. For a quick example,
pin **Validation · unknown variable** as Before, then choose **Attack · 500 damage**:
the typo appears under **Resolved errors**. Pin the successful attack and switch
back to the validation example to see **New errors**.

Value previews end in **…** whenever entries, nesting or text are omitted. Use
**View recorded value** in the selected expression to inspect up to 128 entries per
collection, depth 8, 4,096 values and 65,536 characters. These are presentation
limits; a trailing **…** still marks any omitted recorded data.

## Develop and build

Use Node **22.22.3+** in the 22.x line, **24.15+** in the 24.x line, or **26+**.
From this directory:

```text
npm ci
npm test
npm run build
npm start
```

`npm start` builds and opens the desktop application in one step. It does not
require a web server. For browser development only, `npm run dev` starts Angular
on loopback. To preview the production web build, run `node serve.cjs` and open
the printed loopback URL. Browser ES modules need HTTP; directly opening the
web build's `index.html` is not the supported desktop launch method.

Build a distributable Windows x64 portable executable:

```text
npm run package:win
```

The output is `artifacts/trace-viewer/Resolver-Inspector-0.1.0-Windows-x64.exe`
relative to the repository root. The unpacked application is also available in
`artifacts/trace-viewer/win-unpacked/Resolver Inspector.exe`.

Angular and Electron versions are pinned in `package.json` and `package-lock.json`.
Packaging reuses the Electron runtime installed by `npm ci`, so it does not
download a second copy. Install dependencies without `ELECTRON_SKIP_BINARY_DOWNLOAD`
when building or launching the desktop application.
The shared `model.js` retains the format checks, source mapping and limits used
by both browser and desktop builds. `src/app/` owns all presentation and state
through Angular templates, components and signals.

## Fixtures and checks

Examples are generated from actual core invocations. From the repository root:

```text
dotnet run --project tests/Resolver.Tests.csproj -- --export-inspection-examples tools/trace-viewer/examples.js
```

Regenerate them after changing their labels or execution scenarios. The CI checks
fixture consistency, the shared model and desktop request policy, then builds
Angular. See `docs/EVENT_INSPECTION.md` for export contracts and processing limits.
