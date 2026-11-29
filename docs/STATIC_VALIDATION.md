# Static fragment validation

[Nomenclature des termes](<NOMENCLATURE.md>)

[Documentation index](README.md) · [Consumer integration guide](INTEGRATION.md)

## Purpose and contract

[Mod](NOMENCLATURE.md#mod) authors need errors before an event runs, including misspelled variable names,
incompatible [inputs](NOMENCLATURE.md#entrees-parametres) and incompatible event results. Existing [compilation](NOMENCLATURE.md#compilation) APIs stay
unchanged. The optional validation [API](NOMENCLATURE.md#api) takes a [fragment](NOMENCLATURE.md#fragment) and an event context schema.
The schema maps case-sensitive variable names to nonempty sets of [VM](NOMENCLATURE.md#vm) type names;
[`any`](NOMENCLATURE.md#null-any-unavailable) can only appear alone. An empty variable map declares no available variables.
Result types default to `any`.

`VmEngine.ValidateFragment` accepts [JsonNode](NOMENCLATURE.md#json) or JsonElement. [`ValidateFragmentJson`](NOMENCLATURE.md#validation)
accepts JSON text. Both take a required VmContextSchema and optional compilation
metadata. Results expose Success, [Diagnostics](NOMENCLATURE.md#diagnostic), [InferredTypes](NOMENCLATURE.md#inference) and Truncated. Errors
are existing VmCompilationError objects with source locations and existing JSON
serialization, including specialized missing-field information.

Validation is a separate optional analysis, not proof that compilation or execution
will succeed. It does not [execute](NOMENCLATURE.md#invocation) scripts, [callbacks](NOMENCLATURE.md#callback), custom compiler delegates,
[host methods](NOMENCLATURE.md#hote), or constant-fold values. It does not modify the compilation cache.
Every invocation [snapshots](NOMENCLATURE.md#snapshot) the context schema and the current [node](NOMENCLATURE.md#noeud) registry.

## Analysis and error handling

LocatedJson supplies the existing parser, 16 [MiB](NOMENCLATURE.md#mib) input limit, maximum depth of 128,
duplicate key detection, numeric policy and source mapping. VmJsonSyntax shares
field lookup, [literal](NOMENCLATURE.md#constante) decoding and tagged vector/color syntax with the compiler.
The visitor uses actual registry registrations for [aliases](NOMENCLATURE.md#alias), required fields,
[variadic](NOMENCLATURE.md#variadique) inputs, defaults, parameter types, enums and string length constraints.
Independent parameter and input errors are collected across sibling expressions.
Unknown operations cannot be traversed because their input layout is unknown.
Malformed JSON cannot be recovered, and produces one parser diagnostic.

All expression branches are inspected regardless of runtime reachability. Constants
are treated as data. Variable types come from the schema. Built-in inference covers
conditional unions, nullable loop outputs, sequence results, unary negation,
selected input types and arithmetic promotion. Promotion reads ConversionTable's
type metadata, never its conversion delegates. Other nodes use declared output
types. Project definitions cannot activate built-in inference by setting metadata.
Host function results, object reads and unknown outputs remain `any`.

A type diagnostic is emitted only when the possible actual types and accepted
types have no overlap. Partial unions and `any` remain valid but uncertain.
This intentionally does not report every possible runtime type error. In particular
value-dependent conversions, zero division, bounds, host access and actual custom
compiler behavior remain runtime/compilation checks. A schema describes the host's
promise; ValidateFragment does not validate future injected variable values.

The visitor has the compiler's 100,000-expression limit. It retains at most 256
ordinary diagnostics; an additional diagnostic stops traversal and sets Truncated.
A node-limit diagnostic stops traversal globally. No validation diagnostics are
automatically logged, so callers can display the returned [collection](NOMENCLATURE.md#collections) once.
Expression expansion also stops at depth 128 with JSON_DEPTH_LIMIT, including
recursive defaults registered by extensions. The fatal [budget](NOMENCLATURE.md#budgets) diagnostic never
increases the returned collection beyond 256 entries.

Invalid host schemas throw ArgumentException in the core. Invalid metadata produces
INVALID_METADATA. [Godot](NOMENCLATURE.md#godot-gdscript) catches boundary argument/conversion failures and returns
INVALID_ARGUMENT; parsed fragments and JSON text have separate overloads, and
metadata is optional through real arity overloads.

## Alternatives and limits

- Executing sample scripts would invoke game [side effects](NOMENCLATURE.md#effet-transaction) and miss unvisited
  branches. A definition-based visitor gives predictable, side-effect-free checks.
- Calling the compiler for each subtree would repeatedly compile large trees and
  invoke project compiler delegates. Sharing syntax helpers avoids that work.
- Full abstract interpretation and host function [signatures](NOMENCLATURE.md#contrat-fonction) would detect more
  errors but add new language contracts. This first version uses declared types
  and conservative built-in inference. A successful result remains advisory.
- A separate external schema format could [drift](NOMENCLATURE.md#drift) from the active node registry.
  Registry snapshots keep extensions and aliases aligned with compilation.

## Changed files

Create:
- src/central/compiler/VmContextSchema.cs: schema snapshot and immutable result.
- src/central/compiler/VmFragmentValidator.cs: bounded traversal and type inference.
- src/central/compiler/VmJsonSyntax.cs: shared syntax helper extracted from compiler.
- src/godot/VmContextSchemaObject.cs and its .uid: dictionary/string-array schema conversion.
- src/godot/VmValidationResultObject.cs and its .uid: typed diagnostics and JSON result.
- tests/ValidationTests.cs: registered with the existing executable test runner.
- docs/STATIC_VALIDATION.md: implementation contract and review context.

Modify:
- src/central/compiler/VmJsonCompiler.cs: delegate field/literal reads to helper.
- src/central/runtime/VmEngine.cs: optional static validation entry points.
- src/central/value/ConversionTable.cs: internal conversion-availability metadata.
- src/godot/VmEngineNode.cs: Godot validation overloads and error boundary.
- tests/Program.cs and tests/Resolver.Tests.csproj: include validation tests.
- tests/godot/smoke.gd: GDScript inference, metadata, errors and schema conversion.
- README.md: C#/GDScript usage, diagnostics, bounds and uncertainty.
- graphify-out/: generated AST graph after source changes.

## Verification

Core tests cover promotion, event result types, independent diagnostics, mod
provenance, type errors, literal data, all branches, unknown types, sequence and
loop outputs, extension defaults/aliases, no callback execution, registry replacement,
compiler/parser compatibility, JsonNode/JsonElement, invalid host schemas,
diagnostic/node caps, serialization, and every built-in [catalogue](NOMENCLATURE.md#catalogue) example.
Existing execution tests cover unchanged compiler behavior after syntax extraction.

Run `dotnet run --project tests/Resolver.Tests.csproj`, `dotnet build Resolver.csproj`,
then package and repeat tests against the packages in a fresh [NuGet](NOMENCLATURE.md#nuget) cache. [Build](NOMENCLATURE.md#build-msbuild)
the Godot consuming project and run its packaged GDScript [smoke](NOMENCLATURE.md#ci-smoke) with the installed
Godot [.NET](NOMENCLATURE.md#dotnet-clr) executable when available. Re-export the node catalogue and compare it
with docs/node_catalog.json; node definitions have not changed.

[EGM](NOMENCLATURE.md#egm) reviewers must audit this contract against the current code and diff. Focus
on reproducible behavior, false claims, regressions, side effects, bounds and
Godot interoperability. Report missing verification as unverified, never passed.
