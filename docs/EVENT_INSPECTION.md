# Event preparation and local inspection

[Nomenclature des termes](<NOMENCLATURE.md>)

[Documentation index](README.md) · [Consumer diagnostics guide](DIAGNOSTICS.md)

## User workflow

The game merges [mod](NOMENCLATURE.md#mod) data and selects an event fragment. [PrepareFragment](NOMENCLATURE.md#preparation) validates
that event against its [context schema](NOMENCLATURE.md#schema), then compiles it only if validation succeeds.
The game retains the returned Script only on success. An invalid replacement does
not expose a script; the caller may retain its previous working event.

Preparation never executes the event. Custom [compiler](NOMENCLATURE.md#compilation) [delegates](NOMENCLATURE.md#callback) remain trusted
compilation code and may run after successful static validation. On [invocation](NOMENCLATURE.md#invocation),
the game explicitly executes its [handle](NOMENCLATURE.md#handle) with [Explain](NOMENCLATURE.md#explain) enabled, then exports the
preparation and that actual invocation as one portable [inspection](NOMENCLATURE.md#inspection) document.

The browser [viewer](NOMENCLATURE.md#inspector) opens this document, displays the result and actual evaluation
tree, and lets the author select an expression or diagnostic. The source pane
shows the corresponding fragment or original mod text when supplied. The viewer
never executes [JSON](NOMENCLATURE.md#json) scripts or callbacks, reads arbitrary paths, or sends data to
a service. It also opens standalone explanation, execution, validation and program
exports; those cannot provide source text that was not exported.

Use **VM profiling** in Resolver Atelier to explore per-node VM counters. An execution or inspection that includes a profile also offers **View VM profile** in Inspect. [Enable and export profiling](RUNTIME.md#profilage-de-la-vm).

Resolver Atelier opens a local folder through **Open → Project folder**.
Recognized exports in the explorer offer **Open in Inspect**, which applies the
same format and source checks as the dedicated import. The inspection continues
to display the recorded source. Work on a local JSON file or a copy of a
recorded fragment stays in the Project workspace when the user returns to Inspect
or Compare. See the [Resolver Atelier walkthrough](../tools/trace-viewer/README.md#tabbed-workspace-and-authoring).

This repository does not own the game's merger/loader. The integration points are
the new core/Godot preparation APIs and the packaged on_attack_loader.gd example.
The example validates one selected onAttack field and preserves its previous
working preparation if a reload fails. It must be closed by its owner to free its
engine node. It includes explicit invocation and export-to-user-file methods.
[Godot](NOMENCLATURE.md#godot-gdscript) conversion/argument failures that precede explanation creation are saved as
standalone execution exports, retaining the typed diagnostic without attaching a
trace to a script that did not run.

## Receive an inspection from the game

The packaged loader can arm its next invocation in a Godot debug build.
`start_inspection_exchange()` creates a session folder under `user://` and
returns its absolute path. Choose that folder with **Open → Receive from game** in the
desktop application and trigger the event normally. The loader publishes one
existing export, including a standalone execution result for a conversion
failure, up to 8 MiB. Once received, **Open received inspection** uses the same
format and source checks as the manual importer. See the
[exchange lifecycle](proposals/F05_LIAISON_JEU_DIAGNOSTIC.md#frontière-et-durée-de-vie)
and the [desktop instructions](../tools/trace-viewer/README.md#receive-the-next-game-inspection).

## Follow a live inspection session

For a separate, continuous debug session, the packaged Godot loader exposes `start_live_inspection_exchange()`. The game chooses when to arm it. Select the returned directory with **Open → Follow game live** in Resolver Atelier for Windows. The loader samples actual invocations at least 250 ms apart and atomically replaces the same `inspection.v1.json` file, bounded to 8 MiB. It keeps the latest export available through its existing manual API if publication fails.

The desktop reads only the selected session's capture file and checks its type, size, UTF-8 and session identity. It validates the inspection before updating **Inspect**. A rejected JSON document leaves the most recent usable inspection visible. Pausing returns control to the reader, and resuming displays the latest available snapshot. The exchange keeps one current capture on disk. The game closes the session with `stop_inspection_exchange()` or `close()`. [Follow game live in Resolver Atelier](../tools/trace-viewer/README.md#follow-the-game-live).

## Core contract

- VmEngine.PrepareFragment accepts JsonNode or JsonElement. PrepareFragmentJson
  accepts JSON text. ContextSchema is required, [Metadata](NOMENCLATURE.md#metadonnees) optional.
- Schema and metadata are copied. One [registry](NOMENCLATURE.md#registre) [snapshot](NOMENCLATURE.md#snapshot) is used for validation
  and compilation, including custom compilation that changes the live registry.
- Validation always runs before [cache](NOMENCLATURE.md#cache) reuse, so an old compiled handle cannot
  bypass a new event contract. Valid preparation reuses the existing fragment cache.
- VmPreparationResult exposes Success, Validation, CompilationError and Script.
  Script is present only after successful validation and compilation. A custom
  compiler error remains separate from the static validation result.
- Existing CompileFragment and Execute APIs remain available and unchanged.
- Host schema errors remain argument exceptions in core and typed INVALID_ARGUMENT
  diagnostics in Godot. Source and metadata failures retain typed diagnostics.

## Inspection document, version 1

ExportInspectionJson returns a JSON object with kind resolver_inspection and
[format_version](NOMENCLATURE.md#format-version) 1. It contains script_id, source_file, [root_path](NOMENCLATURE.md#json-pointer), [source_hash](NOMENCLATURE.md#identite-source),
[source_json](NOMENCLATURE.md#source-documents) (the exact text as a JSON string), metadata, context_schema, validation,
compilation_error, program, execution and source_documents.

Program is the existing program export as an object, not an encoded JSON string.
Execution is optional and contains the actual typed result and explanation. An
attached execution must have Explain enabled and match script ID, source filename,
source [hash](NOMENCLATURE.md#empreinte), root path, metadata hash, registry hash and registry version. A mismatch
throws an argument error; export never re-executes the script. Identity is checked
against the explained compiled script, using an internal per-handle token as well
as the exported identity fields. The token does not retain the compiled program
and is never serialized. Arbitrary uninstrumented results cannot be attached.

source_documents is an optional [dictionary](NOMENCLATURE.md#collections) of original filenames to JSON text.
These are supplied by the host; the exporter does not open files. The fragment's
SHA-256 does not authenticate the original documents. The UI labels them as supplied
or manually attached text and never invents [unavailable](NOMENCLATURE.md#null-any-unavailable) source positions.

The Godot VmPreparationResultObject exposes typed Script, Validation and
CompilationError properties, GetSourceJson, ToJson and real-arity ExportInspectionJson
overloads: no argument; one execution result; execution plus typed string dictionary
of original source texts. The new [wrapper](NOMENCLATURE.md#facade) and loader example are shipped in the
Godot source package.

## Angular application and desktop launch

The English-language viewer is an [Angular](NOMENCLATURE.md#angular-electron) 22 application in tools/trace-viewer.
Its standalone component, signals and templates own the interface; model.js is
the shared, tested format and source-mapping library. The production [build](NOMENCLATURE.md#build-msbuild) is
bundled with Electron as a portable Windows x64 executable. Users double-click
it without installing Node or starting a server. Electron loads packaged files
directly, with a [sandboxed](NOMENCLATURE.md#capacite) renderer, context isolation and no Node access in the renderer.
A narrow isolated preload bridge delegates user-selected project/file reads and native
saves to the main process. It does not expose general filesystem access to the renderer.
Network requests, unexpected resources, navigation, new windows and permissions remain
blocked. Dialogs and explicit file selections provide file capabilities.

The same Angular build supports a browser through a [loopback](NOMENCLATURE.md#csp-dom) [HTTP](NOMENCLATURE.md#http) server.
Direct file:// opening of the web build is not the supported launch method.
No registration, hosting, external fonts or network service is required by the
desktop application. Its content security policy blocks executable inline scripts
and outbound connections; Angular styles may be applied inline.

- Six examples are generated by real core invocations: 500-damage attack, unknown
  variable, zero division, selected branch, repeated loop and [truncated](NOMENCLATURE.md#troncature) failure trace.
- The tree shows individual execution [occurrences](NOMENCLATURE.md#occurrence), their input edges and typed
  outputs. Static [parameters](NOMENCLATURE.md#entrees-parametres) are not mistaken for trace children. Missing program
  nodes are marked unvisited only for a complete trace. A partial trace uses an
  explicit unknown-visit label. [Snapshot truncation](NOMENCLATURE.md#instantane-valeur) is distinguished from trace
  truncation. Search and error filters retain matched-node ancestors.
  In a standalone trace, project-node inputs stay opaque with a notice because
  unwrapped [literal](NOMENCLATURE.md#constante) parameters can resemble child traces. A full inspection's
  program metadata removes this ambiguity and allows those children to be explored.
- Diagnostic selection uses its [runtime](NOMENCLATURE.md#vm) logical path, or inverts merger metadata
  for a validation diagnostic. Ambiguous provenance stays unlinked. JSON Pointers
  handle escaped slash/tilde keys. Missing fields fall back to their existing parent.
- Source highlighting indexes JSON tokens in the displayed text. Formatting changes
  presentation only; the hash check uses the original source string. Unicode byte
  columns are shown as metadata, not interpreted as JavaScript character offsets.
  Formatting expansion is estimated before [allocation](NOMENCLATURE.md#allocation); large output keeps indexed
  raw text and displays an explicit notice instead of losing source correspondence.
- The viewer accepts imports up to 32 [MiB](NOMENCLATURE.md#mib) and source display up to 16 MiB, indexes
  source depth up to 128, and limits trace traversal to 20,000 rows/depth 128.
  200,000 values and 32 million pointer characters are indexed per source. Above
  either ceiling the raw text remains viewable with an explicit unindexed notice.
  At most 800 source lines are rendered near the selection and very long lines are clipped.
  Expression details render at most 256 inputs with an explicit omission message.
  Large unvisited-node lists can be narrowed with search. Every omitted view is labeled.
- Bundle, program and explanation identities/versions must agree. The fragment
  SHA-256 is checked using Web Crypto when available; otherwise a warning states
  that it was not checked. Original sources can be attached to a known filename
  through a file chooser, in memory only. Download includes attached originals for
  bundle exports. Attachments are accepted only when the complete compact export
  stays within the 32 MiB import limit; a rejected attachment preserves prior sources.
  Downloads use compact JSON to preserve this round trip. Standalone exports retain
  their original format.
- UI content uses DOM text nodes rather than HTML interpolation. Imported operation
  names, paths, messages and JSON values cannot become markup or executable code.
- An import failure leaves the last usable inspection available with an error message.

The Before / After comparison keeps one inspection in memory while a second is
imported. Both must have the same script ID and root path. When both have execution
traces, it aligns expressions by logical path and recorded
occurrence order, compares their typed outputs, static inputs, states, branches,
errors and provenance, and opens either side in the existing detail/source panels.
It requires the same script ID and root path. Partial histories, truncated values
and exhausted comparison [budgets](NOMENCLATURE.md#budgets) remain explicitly unknown. Static parameter
types and truncation flags come from program metadata; when that metadata is
unavailable, static parameter comparisons remain unknown. In-memory Before
snapshots retain attached original texts, including standalone exports, and
preserve floating negative zero. Abbreviated value previews have an ellipsis;
View recorded value exposes a larger, explicitly bounded snapshot view.
Standalone traces can omit the `output` field on a completed expression. If both
sides omit it, the pair can be marked unchanged even though no output values were supplied.
Diagnostic comparison also works for failed preparations without execution. Errors
match by stage, code and logical path; a labeled unique original-source fallback
is available when logical metadata is missing. Messages and line-number changes
do not change diagnostic identity. New/Resolved require a complete opposite stage;
truncated lists, structural/parser failures, unrecorded stages and ambiguous
matches remain Unknown. A successful validation does not establish runtime-error
resolution without a recorded successful execution. Normalization keeps at most
256 diagnostics per stage and marks omissions. Groups show 50 entries at first,
with explicit counts and a Show more control. Selecting either side opens its
diagnostic and source in the existing panels.

Validation occurrences remain separate even with identical code, message and
original source. Runtime propagation is deduplicated without erasing different
explicit logical error paths. Malformed retained diagnostic entries reject the
import. Partial Before/After results keep side-specific notices even when every
observed diagnostic is Unchanged.

Bare validation exports without event identity remain readable individually; use
ExportInspectionJson for comparison. The viewer does not show a source-text diff. Usage and
alignment limits are documented in [the Resolver Atelier guide](../tools/trace-viewer/README.md).

Validation remains advisory, as documented in [static validation](STATIC_VALIDATION.md). The application also includes a JSON/node editor for mod files and selected event
expressions. Editing checks JSON syntax, preserves unrelated source text and supports
[undo/redo](NOMENCLATURE.md#workspace) and native saves; it does not compile or execute an event. The application
is not an executor, native debugger or replacement for the merger.
See [the workspace and editor contract](../tools/trace-viewer/README.md#tabbed-workspace-and-authoring)
for file, history, discovery and conflict limits.

## Alternatives

Embedding a second VM in JavaScript would duplicate language semantics and could
execute game [side effects](NOMENCLATURE.md#effet-transaction) incorrectly. The viewer instead consumes real invocations.
An HTTP service for compilation would add an always-running backend and a file/data
transport boundary; this version uses local files. Angular implements the requested
maintainable UI, while Electron packages its browser runtime for a direct desktop
launch. Electron increases the distribution size but avoids requiring a browser,
web server or system webview setup. Sharing source text,
program metadata and explanation in one document avoids pairing stale files manually.

## Files and validation

Create: src/central/compiler/VmPreparationResult.cs,
src/godot/VmPreparationResultObject.cs and .uid, examples/on_attack_loader.gd and .uid,
tests/InspectionTests.cs, tools/trace-viewer/{src/,desktop/,package.json,package-lock.json,
angular.json,tsconfig.json,model.d.ts,examples.d.ts,README.md,viewer.css,model.js,
examples.js,serve.cjs,model.test.cjs}, and this contract.

Modify: src/central/runtime/VmEngine.cs, src/godot/VmEngineNode.cs,
packaging/Resolver.Godot.csproj, tests/{Program.cs,Resolver.Tests.csproj,godot/smoke.gd},
README.md, .github/workflows/nuget.yml, and generated graphify-out files.

Core tests cover validate-before-compile, cached-contract rejection, source/schema
snapshots, compiler diagnostics, registry consistency, no callback replay, export
identity checks and real examples. Node tests exercise the model with those exports,
provenance, escaping, loops, truncation, identity mismatch, filters and bounded data.
Godot [smoke](NOMENCLATURE.md#ci-smoke) exercises preparation, export, original sources and the packaged loader.
The CI regenerates examples and compares them with the committed [fixture](NOMENCLATURE.md#runner-scenario) before
running the Node checks and Angular production build. Desktop policy tests cover
packaged-file access and blocked external requests. Browser and native application
checks cover navigation, import, source attachment, saving and responsive layout.

Run:

```text
dotnet run --project tests/Resolver.Tests.csproj
node --test tools/trace-viewer/model.test.cjs tools/trace-viewer/desktop/main.test.cjs
dotnet build Resolver.csproj
dotnet run --project tests/Resolver.Tests.csproj -- --export-inspection-examples tools/trace-viewer/examples.js
node tools/trace-viewer/serve.cjs
```

From tools/trace-viewer, use `npm ci`, `npm test`, `npm run build`, `npm start`
and `npm run package:win`. Build before using the optional production preview server.

Package and test with a fresh [NuGet](NOMENCLATURE.md#nuget) cache and run the consuming Godot project's
headless smoke as in [the contribution guide](CONTRIBUTING.md). No packages are published by these local checks.
