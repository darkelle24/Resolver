# Resolver Atelier

[Nomenclature des termes](<../../docs/NOMENCLATURE.md>)

An English-language [Angular](../../docs/NOMENCLATURE.md#angular-electron) application for exploring real [Resolver](../../docs/NOMENCLATURE.md#resolver) event
executions, validation [diagnostics](../../docs/NOMENCLATURE.md#diagnostic) and original [mod](../../docs/NOMENCLATURE.md#mod) sources, with a visual/JSON
editor for mod files and event expressions.

Use **All tools** to find the project explorer, inspection, comparison, VM profiling and the desktop option to receive a capture from the game.

## Run as a Windows application

Double-click **Resolver-Atelier-0.1.0-Windows-x64.exe** from the release/build
output in `artifacts/trace-viewer/`. This is a portable application: it opens its
own window, works offline and requires no installation, [Node.js](../../docs/NOMENCLATURE.md#nodejs), [.NET](../../docs/NOMENCLATURE.md#dotnet-clr) [runtime](../../docs/NOMENCLATURE.md#vm),
web browser or separately started server. Choose **Open → Project folder** to browse
a local repository, or **Open → Open [inspection](../../docs/NOMENCLATURE.md#inspection)** to select an
export from the game. **Inspect** offers six included examples.

The first launch of the portable executable extracts its runtime to a temporary
folder. Keep the executable wherever you want to launch it from. The application
is currently unsigned; Windows may identify its publisher as unknown.

The desktop [wrapper](../../docs/NOMENCLATURE.md#facade) uses Electron to load the built Angular files directly.
It starts no [HTTP](../../docs/NOMENCLATURE.md#http) server and denies outbound requests. Imported [JSON](../../docs/NOMENCLATURE.md#json) is data;
it never executes game scripts or invokes host callbacks. The renderer has no
Node access or general filesystem API. A narrow, isolated preload bridge opens
user-selected JSON files and previews files from selected project folders. It saves JSON documents through
the main process. Inspection exports use a save dialog.

## Receive the next game inspection

In a Godot debug build, call `start_inspection_exchange()` on the bundled
[onAttack loader](../../examples/on_attack_loader.gd). In Resolver Atelier for Windows,
choose **Open → Receive from game** and select the session folder returned by the loader.
Play the event normally. When the capture arrives, choose **Open received inspection**
to view it or use it as After in a comparison.

The game arms one invocation for two minutes. The desktop starts its own
two-minute wait when it opens the folder and can also receive an already
published capture. **Stop waiting** cancels the desktop wait. The game can
end its session with `stop_inspection_exchange()` or `close()`. Exports are
limited to 8 MiB through the exchange and may contain game data. Use a private
local folder. The desktop reads only `inspection.v1.json` from that session.
**Open inspection** is available for other exports and for the browser build.
[Exchange contract and data lifetime](../../docs/proposals/F05_LIAISON_JEU_DIAGNOSTIC.md#frontière-et-durée-de-vie)

## Follow the game live

In a Godot debug build, call `start_live_inspection_exchange()` on the bundled [onAttack loader](../../examples/on_attack_loader.gd). It returns the session directory. Pass that directory to **Open → Follow game live** in Resolver Atelier for Windows, then play the event normally.

```gdscript
var session_folder: String = attack_loader.start_live_inspection_exchange()
if not session_folder.is_empty():
    print(session_folder)
```

**Inspect** updates as new captures arrive. Choose **Pause** to keep the current result on screen. Switching tabs or opening another inspection also pauses the view. **Resume live** jumps to the latest published capture. Comparison baselines and editor drafts remain available during the session. **Stop live** disconnects the viewer and leaves the last inspection available to save. End publication and remove the session folder in the game with `stop_inspection_exchange()` or `close()`.

The loader publishes at most once every 250 ms and replaces a single file of up to 8 MiB. The Windows app checks for updates about every 250 ms while following. The view shows the latest sampled execution. Use manual exports to retain individual captures. Use a private local folder because an export can contain game data. [Exchange contract](../../docs/EVENT_INSPECTION.md#follow-a-live-inspection-session).

## Tabbed workspace and authoring

- **Project** opens first. Choose **Open → Project folder** and filter by filename or
  relative path. **Ctrl+P** (or **⌘P**) focuses the filter from any section when a
  folder is open. Enter opens the first match and the arrow keys move through the
  list. Files with the same name display their relative paths.
- The index includes all file types, up to 5,000 files, 10,000 visited entries and
  directory depth 12. The desktop skips symbolic links. Both builds exclude
  common dependency, Git and build directories. The browser uses its directory
  chooser. Partial indexes are marked in the explorer.
- The explorer reads contents on selection. It previews UTF-8 text and JSON up to
  2 MiB. Other files are listed with no text preview. JSON opens in read mode with
  **Nodes** when expressions are available and **JSON** for the original text,
  including syntax errors. Choose **Edit** to start editing. Browsing previews
  does not consume an editing tab. The explorer can collapse on a wide screen.
  On a narrow screen, **Project files** returns to the list and its filter.
- **Create** is available in every section. Choose an event, mod item or empty
  object template to start a draft. Open JSON documents have tabs. Switching
  documents or tools keeps their edits, including unapplied node inputs, for the
  current session.
- **Inspect** shows the recorded evaluation, any diagnostics, the selected
  [expression](../../docs/NOMENCLATURE.md#fragment) and its source. An export
  recognized in the explorer offers **Open in Inspect**. **Open → Open inspection**
  continues to accept exports up to 32 MiB. **Edit a copy in Project** starts an
  independent [draft](../../docs/NOMENCLATURE.md#workspace) of the fragment.
- **Compare** shows Before/After results and diagnostics. It is available from
  **Inspect** and from **All tools**, which lists the tools available in the app.

The editor switches between **Nodes** and **JSON** without changing the file.
The node view uses the bundled Resolver [catalog](../../docs/NOMENCLATURE.md#catalogue): select an event expression,
select a node, apply parameter values, add/remove ordered inputs or explicitly
replace a node with an operation from the palette. Node replacement includes its
children and can be undone. Full mod [metadata](../../docs/NOMENCLATURE.md#metadonnees) stays in JSON mode. Unknown project
nodes remain opaque and can be edited as JSON. [Literal](../../docs/NOMENCLATURE.md#constante) dictionaries are not
traversed as executable children. The node outline and its input controls are
bounded to 500 nodes and depth 64. Event discovery examines at most 10,000 entries
and lists at most 500 expressions. Partial lists are indicated; the full document
remains available in JSON mode.

Editable files are bounded to 2 [MiB](../../docs/NOMENCLATURE.md#mib) and 12 open documents. Filenames are limited to 120
characters without path separators or reserved Windows names. Changes stay in memory until
saved. Undo/redo keeps at most 20 text revisions within a 4 MiB history budget per
direction and document. JSON syntax checks do not compile or [execute](../../docs/NOMENCLATURE.md#invocation) scripts;
invalid JSON drafts can also be saved. The existing runtime must prepare/execute
the edited event to produce a new inspection. Visual changes replace only the
selected source span; formatting preserves JSON tokens, including floating-point
spelling, large metadata numbers and signed zero. Unedited fields are preserved.

In the native application, **Save file** writes an opened document and **Save as**
chooses a copy. New/renamed drafts open a save dialog. Ordinary saves reject a file
that changed on disk since it was opened or last saved. Saves write a sibling
temporary file before replacing the destination, and check for intervening changes.
Save cancellation preserves
the draft. In a browser, **Download JSON** requests a download and keeps unsaved
protection active because the page cannot confirm the browser saved the file.
Closing a dirty document requires an explicit discard action; closing the page/app
warns when drafts or pending parameter changes remain. Parameter form edits must
be applied or discarded before changing nodes or saving. Sources and drafts are
not persisted in browser storage.

## First-visit guided tour

The first visit offers a six-step interactive tour. It follows the actual workspace:
select an expression, pin a baseline, create a file and edit it. Saving a file is
optional. **Skip tour** is available at every step; **Guided tour** in the header
restarts it without discarding documents or inspections. Only the completed/skipped
preference is stored locally. If storage is [unavailable](../../docs/NOMENCLATURE.md#null-any-unavailable), the tour still closes but
can appear again on the next visit.

## Compare two inspections

1. Open the first inspection and select **Use current as Before**.
2. Use **Open inspection** to load the second inspection as After.
3. **Diagnostic changes** groups new, resolved and unchanged errors. It works when
   validation fails, with no execution required. Unknown diagnostics have an
   [explanation](../../docs/NOMENCLATURE.md#explain) when a check/run was unavailable, incomplete or ambiguous.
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

Repeated paths match by recorded [occurrence](../../docs/NOMENCLATURE.md#occurrence) order. A changed loop can shift those
occurrences; the pairing does not establish equivalent game iterations. Partial
histories, [truncated](../../docs/NOMENCLATURE.md#troncature) [snapshots](../../docs/NOMENCLATURE.md#snapshot) and comparisons exceeding the shared 100,000-value
traversal budget are marked **Unknown**. **Only in Before/After** means an expression
appears in just that recorded history, not that source code was added or deleted.
[Registry](../../docs/NOMENCLATURE.md#registre) changes and opaque project inputs have explicit notices. The viewer does
not provide a source-text diff.
Complete inspections preserve static parameter types and truncation flags.
Standalone traces lose that metadata; expressions with static parameters remain
**Unknown** when the metadata is unavailable. Attached original texts are retained
in Before even when the imported export is standalone.

### Diagnostic matching and limits

Diagnostics match first by stage (Validation, [Compilation](../../docs/NOMENCLATURE.md#compilation) or Execution), code and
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
[collection](../../docs/NOMENCLATURE.md#collections), depth 8, 4,096 values and 65,536 characters. These are presentation
limits; a trailing **…** still marks any omitted recorded data.

## Profile VM execution

Choose **VM profiling** in the workspace or **All tools**. The engine sample shows a loop with allocations in two different branches. Use **Import VM profile** or **Open → Open VM profile** for local JSON files up to 8 MiB. The tool accepts a version 1 standalone profile, a full execution result with a profile or an inspection with a profiled execution. The dedicated profile export contains the counters and source references. [Activation and export](../../docs/RUNTIME.md#profilage-de-la-vm).

- Switch between instructions, allocation and entries to rank the measured expressions. Select a row in the chart or the hierarchy to see its own counters and source position.
- The summary shows the execution budgets and flags incomplete runs, shortened identity fields or omitted node details. Omitted costs remain in the totals.
- Open the game project to preview an indexed source file from the selected expression. On desktop, absolute source paths resolve within the chosen project folder. Open the Resolver repository as a project to access the implementation file map. Both actions use the current project’s file index.
- A profile in the current inspection is available through **View VM profile**. The project preview offers **Open in VM profiling** for recognized reports within the project preview limit.

The workspace runs offline in Electron or in the local browser build. To refresh the engine sample after a change to its scenario or report, run this command from the repository root.

```text
dotnet run --project tests/Resolver.Tests.csproj -c Release -- --export-vm-profile-example tools/trace-viewer/src/app/profile-example.json
```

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
on loopback. To preview the production web [build](../../docs/NOMENCLATURE.md#build-msbuild), run `node serve.cjs` and open
the printed loopback URL. Browser ES modules need HTTP; directly opening the
web build's `index.html` is not the supported desktop launch method.

Build a distributable Windows x64 portable executable:

```text
npm run package:win
```

The output is `artifacts/trace-viewer/Resolver-Atelier-0.1.0-Windows-x64.exe`
relative to the repository root. The unpacked application is also available in
`artifacts/trace-viewer/win-unpacked/Resolver Atelier.exe`.

Angular and Electron versions are pinned in `package.json` and `package-lock.json`.
Packaging reuses the Electron runtime installed by `npm ci`, so it does not
download a second copy. Install dependencies without `ELECTRON_SKIP_BINARY_DOWNLOAD`
when building or launching the desktop application.
The shared `model.js` retains the format checks, [source mapping](../../docs/NOMENCLATURE.md#source-map) and limits used
by both browser and desktop builds. `src/app/` owns all presentation and state
through Angular templates, components and signals.

## Fixtures and checks

Examples are generated from actual core invocations. From the repository root:

```text
dotnet run --project tests/Resolver.Tests.csproj -- --export-inspection-examples tools/trace-viewer/examples.js
```

Regenerate them after changing their labels or execution scenarios. The [CI](../../docs/NOMENCLATURE.md#ci-smoke) checks
[fixture](../../docs/NOMENCLATURE.md#runner-scenario) consistency, the shared model and desktop request policy, then builds
Angular. See `docs/EVENT_INSPECTION.md` for export contracts and processing limits.
