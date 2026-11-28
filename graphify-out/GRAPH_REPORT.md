# Graph Report - Resolver  (2026-11-28)

## Corpus Check
- 203 files · ~90,520 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 58 file(s) not represented in the graph (top: .uid 47, (none) 5, .props 2)
- WARNING: 58 of 264 files seen (22%) have no supported extractor and are missing from this graph entirely. It may look complete while representing only part of the codebase.

## Summary
- 2217 nodes · 4919 edges · 126 communities (97 shown, 29 thin omitted)
- Extraction: 86% EXTRACTED · 14% INFERRED · 0% AMBIGUOUS · INFERRED: 687 edges (avg confidence: 0.83)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `cc23fdcf`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- VmSourceLocationObject
- system_collections_generic
- EGM local variable review
- OpcodeId
- Program
- Operators
- RuleNodeProcessor.ProcessJson
- VmJsonObject
- IOpcode.Execute
- publish
- ConversionTable.ConversionTable
- options
- VMRuntime
- Type
- VmCompilationMetadata
- VmExecutionOptions
- VmEngineNode
- ExecuteInstructionGenerator
- package.json
- Resolver : compilation de fragments JSON et VM de modding
- VmTraceNode
- VmNodeDefinition
- VmTraceNodeObject
- CompiledScript
- model.js
- VmNodeDefinitionObject
- workspace.js
- LocalVariableTests.Register
- IOpcode
- editor.test.cjs
- VmValueSnapshot
- AppComponent
- VmRuntimeFault
- VmNodeCompilationContext
- main.test.cjs
- VmExplanation
- VmNodeInputDefinitionObject
- RuleNodeMeta
- VariadicInputAttribute
- Resolver.Core.csproj
- EditorComponent
- DynValueConverter.ToVariant
- VmNodeSyntax
- comparison.js
- DefaultExposedMethods.RegisterDefaults
- VM
- VmEngine
- VmExecutionResultObject
- VmError
- comparison.test.cjs
- RefCounted
- Static fragment validation
- Audit du dépôt Resolver
- VMRuntime.Logging
- files.test.cjs
- IVmHostObjects
- DynValue
- VmErrorObject.Wrap
- UnavailableHostObjects
- RuleNode
- IReadOnlyList
- Type
- VmCompiledScriptObject
- IPrintSystem
- VmNodeOutputDefinition
- ScriptColor
- compilerOptions
- VmExplanationObject
- dependencies
- Resolver.Godot.Smoke.csproj
- AGENTS.md
- serve.cjs
- VmNodeInfo
- app.component.ts
- VmJsonObject.ToJson
- VmCompilationError
- EGM review: tabbed workspace, node editor and native files
- ScriptVector2I
- build
- GodotHostObjects.cs
- VmNodeCatalogObject
- StaticFieldAttribute
- Findings and resolution
- Selection
- EGM implementation drift report
- GodotHostObjects
- system_text_json
- VmPreparationResultObject
- Program
- Initializer.Initialize
- ILogSystem
- Corrections de l’audit et vérification EGM
- build.test.cjs
- VmBytecodeInstructionContext
- VmCompilationMetadataObject
- VmCompilationMetadata
- ConsoleLogSystem
- Findings and resolution
- Findings and resolution
- scripts
- Event inspection: completion and EGM validation
- EGM review: static fragment validation
- files.cjs
- Event preparation and local inspection
- InputFieldAttribute
- value
- Frame
- VmJsonInstructionContext
- Resolver Inspector
- ValidationContext
- bounded
- editor.component.ts
- FileBridge
- reviews/README.md
- Q: Quelles fonctionnalités ajouter à Resolver ?
- electron
- VMException
- OpcodeAttribute
- VmCompiledScriptObject.Wrap
- engines

## God Nodes (most connected - your core abstractions)
1. `DynValue` - 126 edges
2. `VMRuntime` - 91 edges
3. `VM` - 91 edges
4. `OpcodeId` - 59 edges
5. `ValueType` - 54 edges
6. `IOpcode` - 52 edges
7. `EditorComponent` - 44 edges
8. `VMRuntime.Diagnostics` - 41 edges
9. `CompiledScript` - 41 edges
10. `VmNodeDefinition` - 39 edges

## Surprising Connections (you probably didn't know these)
- `Variables locales à une exécution` --references--> `VmContextSchema`  [INFERRED]
  README.md → src/central/compiler/VmContextSchema.cs
- `Frontières` --references--> `VmNodeRegistry`  [INFERRED]
  docs/ARCHITECTURE.md → src/central/nodes/VmNodeRegistry.cs
- `Architecture et contribution` --references--> `VmJsonCompiler`  [INFERRED]
  docs/ARCHITECTURE.md → src/central/compiler/VmJsonCompiler.cs
- `Où intervenir` --references--> `RuleNodeProcessor`  [INFERRED]
  docs/ARCHITECTURE.md → src/central/rule_node_system/RuleNodeProcessor.cs
- `Architecture et contribution` --references--> `CompiledScript`  [INFERRED]
  docs/ARCHITECTURE.md → src/central/runtime/Program.cs

## Import Cycles
- None detected.

## Communities (126 total, 29 thin omitted)

### Community 0 - "VmSourceLocationObject"
Cohesion: 0.14
Nodes (12): VmErrorObject, Code, Kind, Message, Source, VmSourceLocationObject, ByteColumn, File (+4 more)

### Community 2 - "EGM local variable review"
Cohesion: 0.29
Nodes (7): EGM local variable review, Findings and resolution, JSON and validation check, Limits, Method and target, Runtime check, Verification

### Community 3 - "OpcodeId"
Cohesion: 0.04
Nodes (51): OpcodeId, Add, ArrayConcat, ArrayContains, ArrayGet, ArrayLength, ArrayPush, ArrayRemoveAt (+43 more)

### Community 4 - "Program"
Cohesion: 0.14
Nodes (11): Assembler, ArrayContainsOpcode, ArrayGetOpcode, ArrayRemoveAtOpcode, ArraySetOpcode, MakeArrayOpcode, JumpIfFalseOpcode, JumpIfTrueOpcode (+3 more)

### Community 5 - "Operators"
Cohesion: 0.06
Nodes (28): ConversionTable, ValueConverterFn, EqualOperator, NotEqualOperator, GreaterOrEqualOperator, GreaterThanOperator, LessOrEqualOperator, LessThanOperator (+20 more)

### Community 6 - "RuleNodeProcessor.ProcessJson"
Cohesion: 0.32
Nodes (4): RuleParseException, RuleNodeFactory, VmCompilationException, Error

### Community 7 - "VmJsonObject"
Cohesion: 0.18
Nodes (12): VmDivisionByZeroError, VmExecutionError, BytecodeInstruction, JsonInstruction, Kind, VmHostCallError, Method, VmTypeMismatchError (+4 more)

### Community 8 - "IOpcode.Execute"
Cohesion: 0.13
Nodes (4): GtOpcode, LeOpcode, LtOpcode, ClampOpcode

### Community 9 - "publish"
Cohesion: 0.06
Nodes (36): ELECTRON_SKIP_BINARY_DOWNLOAD, NUGET_API_KEY, jobs, package, publish, name, on, pull_request (+28 more)

### Community 10 - "ConversionTable.ConversionTable"
Cohesion: 0.14
Nodes (4): DivisionOperator, MultiplicationOperator, SubtractionOperator, ScriptVector3I

### Community 11 - "options"
Cohesion: 0.06
Nodes (34): build, serve, builder, configurations, defaultConfiguration, options, cli, analytics (+26 more)

### Community 13 - "Type"
Cohesion: 0.16
Nodes (5): VmJson, ErrorConverter, ErrorConverterFactory, TraceConverterFactory, TraceInputConverter

### Community 14 - "VmCompilationMetadata"
Cohesion: 0.12
Nodes (12): VmCompilationMetadata, EffectiveId, RootPath, ScriptId, SourceFile, SourceMap, Tags, VmJsonCompiler (+4 more)

### Community 15 - "VmExecutionOptions"
Cohesion: 0.13
Nodes (14): VmExecutionOptions, Explain, MaxAllocatedValues, MaxCollectionItems, MaxInstructions, MaxStringLength, MaxTraceSteps, VmExecutionOptionsObject (+6 more)

### Community 16 - "VmEngineNode"
Cohesion: 0.15
Nodes (6): VmCompilationResultObject, Success, VmEngineNode, CoreEngine, GodotVmLogger, LogErrors

### Community 17 - "ExecuteInstructionGenerator"
Cohesion: 0.14
Nodes (3): ExecuteInstructionGenerator, OpcodeTypeReceiver, CandidateTypes

### Community 18 - "package.json"
Cohesion: 0.13
Nodes (18): @angular/build, @angular/cli, @angular/compiler-cli, electron-builder, typescript, author, description, devDependencies (+10 more)

### Community 19 - "Resolver : compilation de fragments JSON et VM de modding"
Cohesion: 0.07
Nodes (28): Ajouter un nœud de contrôle de flux en C#, Ajouter un nœud depuis GDScript, Ajouter un nœud en C#, Cache et changement du JSON, Catalogue JSON des nœuds disponibles, Compiler seulement onAttack depuis GDScript, Contrat du catalogue, format_version = 1, Distribution NuGet (+20 more)

### Community 20 - "VmTraceNode"
Cohesion: 0.13
Nodes (18): VmTraceChild, Node, VmTraceInput, VmTraceLiteral, Value, VmTraceNode, Error, ExecutionId (+10 more)

### Community 21 - "VmNodeDefinition"
Cohesion: 0.05
Nodes (37): IVmJsonNodeCompiler, Definition, VmNodeDefinition, Aliases, Category, Deprecated, Description, Evaluation (+29 more)

### Community 22 - "VmTraceNodeObject"
Cohesion: 0.13
Nodes (13): Tree, VmTraceInputObject, Kind, Node, Occurrences, VmTraceNodeObject, ExecutionId, Inputs (+5 more)

### Community 23 - "CompiledScript"
Cohesion: 0.11
Nodes (18): CompiledScript, Bytecode, CompilerVersion, FormatVersion, Id, InspectionIdentity, InstructionCount, IsFragment (+10 more)

### Community 24 - "model.js"
Cohesion: 0.17
Nodes (16): attachSource(), errorShape(), formatSource(), isTrace(), logicalPath(), nearestLocation(), normalize(), addDiagnostic() (+8 more)

### Community 25 - "VmNodeDefinitionObject"
Cohesion: 0.12
Nodes (14): VmNodeDefinitionObject, Aliases, Category, Deprecated, Description, Evaluation, ExamplesJson, Inputs (+6 more)

### Community 26 - "workspace.js"
Cohesion: 0.05
Nodes (25): arrayEdit(), checkText(), createDraft(), child(), Draft, NodeRow, TourState, definition() (+17 more)

### Community 28 - "IOpcode"
Cohesion: 0.06
Nodes (33): IOpcode, ArrayConcatOpcode, ArrayLengthOpcode, ArrayPushOpcode, EqOpcode, GeOpcode, InRangeOpcode, NeqOpcode (+25 more)

### Community 29 - "editor.test.cjs"
Cohesion: 0.14
Nodes (11): assert, compiled, {createRequire}, editor(), fs, path, requireSource, source (+3 more)

### Community 30 - "VmValueSnapshot"
Cohesion: 0.13
Nodes (12): VmValueSnapshot, Truncated, Type, Value, Inputs, Inputs, Literal, Output (+4 more)

### Community 32 - "VmRuntimeFault"
Cohesion: 0.13
Nodes (8): VmRuntimeFault, Code, Detail, NewArrayOpcode, NewDictOpcode, ObjectGetMethodListOpcode, VM, Host

### Community 33 - "VmNodeCompilationContext"
Cohesion: 0.20
Nodes (4): VmNodeCompilationContext, Definition, Parameters, Position

### Community 34 - "main.test.cjs"
Cohesion: 0.14
Nodes (12): { app, BrowserWindow, Menu, session, dialog, ipcMain }, files, path, root, assert, path, { pathToFileURL }, root (+4 more)

### Community 36 - "VmExplanation"
Cohesion: 0.13
Nodes (14): VmExplanation, FormatVersion, InspectionIdentity, IsFragment, MetadataHash, RegistryHash, RegistryVersion, RootPath (+6 more)

### Community 37 - "VmNodeInputDefinitionObject"
Cohesion: 0.08
Nodes (23): VmLiteralTypeDefinitionObject, Description, Tag, NodeDefinitionJson, VmNodeInputDefinitionObject, AcceptedTypes, DefaultValueJson, Description (+15 more)

### Community 38 - "RuleNodeMeta"
Cohesion: 0.13
Nodes (15): FieldMeta, AcceptedTypes, AllowedValues, DefaultValue, Description, Name, Required, SkipAutoValidation (+7 more)

### Community 39 - "VariadicInputAttribute"
Cohesion: 0.29
Nodes (6): VariadicInputAttribute, AcceptedTypes, Description, Name, Required, SkipAutoValidation

### Community 40 - "Resolver.Core.csproj"
Cohesion: 0.13
Nodes (11): net10.0, Microsoft.NET.Sdk, netstandard2.0, Microsoft.NET.Sdk, Darkelle.Resolver.Core ([$(Version)]), Microsoft.CodeAnalysis.Analyzers (3.3.4), Microsoft.CodeAnalysis.CSharp (4.8.0), net10.0 (+3 more)

### Community 43 - "VmNodeSyntax"
Cohesion: 0.15
Nodes (13): VmNodeSyntax, AllowDirectInputs, AllowParametersInInputContainer, AllowUnknownFields, CanonicalParameterPlacement, FieldNamesCaseSensitive, InputContainer, InputOrder (+5 more)

### Community 44 - "comparison.js"
Cohesion: 0.31
Nodes (6): compare(), coverage(), diagnosticChanges(), equal(), index(), parameters()

### Community 46 - "VM"
Cohesion: 0.16
Nodes (4): Stack, VmValueCastException, ActualType, ExpectedType

### Community 47 - "VmEngine"
Cohesion: 0.12
Nodes (10): IVmJsonNode, Definition, VmBoundNodeInput, VmNodeCallBinding, VmEngine, Nodes, InspectionTests, AddPercentNode (+2 more)

### Community 48 - "VmExecutionResultObject"
Cohesion: 0.11
Nodes (9): VmExecutionResult, Error, Explanation, Success, Value, ValueSnapshot, VmExecutionResultObject, Success (+1 more)

### Community 49 - "VmError"
Cohesion: 0.15
Nodes (11): VmError, Code, Kind, Message, Source, IVmLogger, NullVmLogger, Instance (+3 more)

### Community 50 - "comparison.test.cjs"
Cohesion: 0.31
Nodes (8): assert, attack(), example(), issue(), preparedDocument(), runtimeFailure(), test, validationDocument()

### Community 51 - "RefCounted"
Cohesion: 0.13
Nodes (12): VmSourceLocation, ByteColumn, File, HasPosition, Line, Path, Metadata, VmSourceOriginObject (+4 more)

### Community 52 - "Static fragment validation"
Cohesion: 0.29
Nodes (6): Alternatives and limits, Analysis and error handling, Changed files, Purpose and contract, Static fragment validation, Verification

### Community 53 - "Audit du dépôt Resolver"
Cohesion: 0.10
Nodes (21): A1 — P1 — Plusieurs méthodes Godot autorisées par défaut sont inutilisables, A2 — P2 — Le README étend trop la portée des limites de taille, A3 — P2 — Les capacités accordées aux objets Godot doivent être explicites, A4 — P2 avant publication publique — Licence et métadonnées à décider, A5 — P3 — La procédure de montée de version oublie le workflow, A6 — P3 — La vérification locale d’un paquet peut réutiliser une ancienne version, Architecture : ce qui fonctionne bien, Audit du dépôt Resolver (+13 more)

### Community 55 - "files.test.cjs"
Cohesion: 0.13
Nodes (11): createFileService(), atomicWrite(), openPath(), read(), scan(), assert, fixture(), fs (+3 more)

### Community 56 - "IVmHostObjects"
Cohesion: 0.13
Nodes (4): ObjectFreeOpcode, ObjectGetPropertyListOpcode, IVmHostObjects, FakeHost

### Community 57 - "DynValue"
Cohesion: 0.11
Nodes (10): VmNodeArguments, Inputs, Parameters, DynValue, IsArray, IsDict, IsNull, RefValue (+2 more)

### Community 58 - "VmErrorObject.Wrap"
Cohesion: 0.14
Nodes (18): VmCompilationErrorObject, Error, VmDivisionByZeroErrorObject, VmExecutionErrorObject, Error, VmHostCallErrorObject, Method, VmJsonSyntaxErrorObject (+10 more)

### Community 60 - "RuleNode"
Cohesion: 0.30
Nodes (3): RuleNode, JsonPath, NodeId

### Community 61 - "IReadOnlyList"
Cohesion: 0.04
Nodes (43): ChildExpression, VmJsonObject, VmBuiltinNodes, LiteralTypes, VmLiteralTypeDefinition, Components, Description, Tag (+35 more)

### Community 63 - "VmCompiledScriptObject"
Cohesion: 0.13
Nodes (10): VmCompiledScriptObject, Id, InstructionCount, IsFragment, MetadataHash, RegistryHash, RegistryVersion, RootPath (+2 more)

### Community 64 - "IPrintSystem"
Cohesion: 0.19
Nodes (4): GodotPrintSystem, IPrintSystem, PrintManager, Current

### Community 65 - "VmNodeOutputDefinition"
Cohesion: 0.20
Nodes (6): VmNodeOutputDefinitionObject, Description, Inference, Types, PackageProbe, EngineType

### Community 66 - "ScriptColor"
Cohesion: 0.06
Nodes (5): ValueUnion, ScriptColor, ScriptVector2, ScriptVector3, GodotScriptConversions

### Community 67 - "compilerOptions"
Cohesion: 0.12
Nodes (16): angularCompilerOptions, strictInjectionParameters, strictTemplates, compilerOptions, esModuleInterop, experimentalDecorators, lib, module (+8 more)

### Community 68 - "VmExplanationObject"
Cohesion: 0.13
Nodes (13): Explanation, VmExplanationObject, FormatVersion, IsFragment, MetadataHash, RegistryHash, RegistryVersion, RootPath (+5 more)

### Community 69 - "dependencies"
Cohesion: 0.17
Nodes (11): @angular/common, @angular/compiler, @angular/platform-browser, rxjs, tslib, dependencies, @angular/common@22.3.0, @angular/compiler@22.3.0 (+3 more)

### Community 70 - "Resolver.Godot.Smoke.csproj"
Cohesion: 0.50
Nodes (3): Darkelle.Resolver.Godot ([$(Version)]), net10.0, Godot.NET.Sdk/4.7.2

### Community 73 - "serve.cjs"
Cohesion: 0.20
Nodes (8): files, fs, http, path, port, root, server, types

### Community 74 - "VmNodeInfo"
Cohesion: 0.17
Nodes (11): VmNodeInfo, Id, InputNames, InputTypes, Operation, OutputTypes, Parameters, ParentInput (+3 more)

### Community 75 - "app.component.ts"
Cohesion: 0.17
Nodes (7): DiagnosticError, Inspection, SourceIndex, SourceLocation, ValueSnapshot, SourcePresenter, SourceView

### Community 76 - "VmJsonObject.ToJson"
Cohesion: 0.20
Nodes (6): VmNodeRegistrationResult, Error, Success, VmNodeRegistrationResultObject, Error, Success

### Community 77 - "VmCompilationError"
Cohesion: 0.12
Nodes (15): LocatedJson, File, Root, VmFragmentValidator, DiagnosticLimit, Compilation, Program, VmJsonSyntax (+7 more)

### Community 78 - "EGM review: tabbed workspace, node editor and native files"
Cohesion: 0.33
Nodes (5): EGM review: tabbed workspace, node editor and native files, Existing work and archives, Review rounds, Scope and method, Verification

### Community 80 - "build"
Cohesion: 0.14
Nodes (14): build, appId, asar, directories, electronDist, files, portable, productName (+6 more)

### Community 81 - "GodotHostObjects.cs"
Cohesion: 0.20
Nodes (3): VMRuntime.Errors, net10.0, Godot.NET.Sdk/4.7.2

### Community 82 - "VmNodeCatalogObject"
Cohesion: 0.20
Nodes (6): VmNodeCatalogObject, FormatVersion, LiteralTypes, RegistryHash, RegistryVersion, ValueTypes

### Community 83 - "StaticFieldAttribute"
Cohesion: 0.12
Nodes (12): ExposedToVM, RuleNodeTypeAttribute, Description, Example, TypeName, StaticFieldAttribute, AllowedValues, DefaultValue (+4 more)

### Community 84 - "Findings and resolution"
Cohesion: 0.20
Nodes (10): desktop-1-1: Save as could create files that the editor could not reopen, editor-1-1: Rejected JSON input could remain visible while Save wrote old text, editor-3-1: Duplicate keys could redirect a visual edit into shadowed JSON, editor-4-1: Variadic inputs bypassed the bounded node outline, Findings and resolution, workspace-1-1: Unknown project events disappeared with direct-field type tags, workspace-2-1: Builtin type names in mod metadata hid event expressions, workspace-3-1: Event-looking metadata exposed opaque expressions and literals (+2 more)

### Community 86 - "Selection"
Cohesion: 0.24
Nodes (5): Comparison, ComparisonRow, DiagnosticComparison, DiagnosticComparisonRow, Selection

### Community 87 - "EGM implementation drift report"
Cohesion: 0.50
Nodes (3): docs/EVENT_INSPECTION.md, EGM implementation drift report, README.md — Préparer un événement et inspecter son calcul

### Community 90 - "VmPreparationResultObject"
Cohesion: 0.12
Nodes (11): GodotJsonFragment, VmContextSchemaObject, ResultTypes, Variables, VmPreparationResultObject, Success, Validation, VmValidationResultObject (+3 more)

### Community 91 - "Program"
Cohesion: 0.17
Nodes (8): Program, Constants, Count, NodeBindings, Nodes, OpcodeList, Sources, this[]

### Community 93 - "ILogSystem"
Cohesion: 0.29
Nodes (3): ILogSystem, LogManager, Current

### Community 94 - "Corrections de l’audit et vérification EGM"
Cohesion: 0.33
Nodes (6): Améliorations différées, Corrections, Corrections de l’audit et vérification EGM, Revue indépendante après corrections, Résultat, Validations exécutées

### Community 95 - "build.test.cjs"
Cohesion: 0.12
Nodes (11): assert, fs, html, path, root, test, assert, examples (+3 more)

### Community 96 - "VmBytecodeInstructionContext"
Cohesion: 0.16
Nodes (10): VmBytecodeInstructionContext, Inputs, InstructionIndex, Opcode, Operands, VmBytecodeInstructionObject, InstructionIndex, Opcode (+2 more)

### Community 97 - "VmCompilationMetadataObject"
Cohesion: 0.29
Nodes (6): VmCompilationMetadataObject, RootPath, ScriptId, SourceFile, SourceMap, Tags

### Community 98 - "VmCompilationMetadata"
Cohesion: 0.12
Nodes (17): VmContextSchema, ResultTypes, Variables, VmValidationResult, Diagnostics, InferredTypes, Success, Truncated (+9 more)

### Community 100 - "Findings and resolution"
Cohesion: 0.18
Nodes (10): A1 — Major: standalone Before snapshots lost attached originals, A2 — Major: collection previews silently hid differing recorded values, A3 — Nit: source heading did not identify the selected side, C1 — Major: static parameter truncation and types were lost, D1 — Nit: serializing the baseline changed floating negative zero, EGM review of Before / After comparison, Executed checks, Findings and resolution (+2 more)

### Community 101 - "Findings and resolution"
Cohesion: 0.18
Nodes (10): D1 — Blocker: malformed entries could establish false resolution, D2 — Blocker: deduplication erased validation multiplicity, D3 — Major: execution-error deduplication lost the trace fallback path, D4 — Blocker: asymmetric runtime metadata duplicated one fault, EGM diagnostic comparison review, Findings and resolution, Limits, Method and scope (+2 more)

### Community 102 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, package:win, start, test

### Community 103 - "Event inspection: completion and EGM validation"
Cohesion: 0.33
Nodes (6): Angular and desktop completion verification, Event inspection: completion and EGM validation, Executed verification, Findings and repairs, Review execution, Verification limits

### Community 104 - "EGM review: static fragment validation"
Cohesion: 0.33
Nodes (5): EGM review: static fragment validation, Executed verification, Findings and resolution, Remaining limits, Round status

### Community 105 - "files.cjs"
Cohesion: 0.29
Nodes (4): ignored, path, { randomUUID, createHash }, systemFs

### Community 106 - "Event preparation and local inspection"
Cohesion: 0.25
Nodes (7): Alternatives, Angular application and desktop launch, Core contract, Event preparation and local inspection, Files and validation, Inspection document, version 1, User workflow

### Community 108 - "InputFieldAttribute"
Cohesion: 0.29
Nodes (6): InputFieldAttribute, AcceptedTypes, Description, Name, Required, SkipAutoValidation

### Community 109 - "value"
Cohesion: 1.00
Nodes (3): locatedSource(), string(), value()

### Community 110 - "Frame"
Cohesion: 0.33
Nodes (5): Frame, Info, StackBase, Trace, Values

### Community 111 - "VmJsonInstructionContext"
Cohesion: 0.20
Nodes (8): VmJsonInstructionContext, Inputs, Operation, Path, JsonInstruction, VmJsonInstructionObject, Operation, Path

### Community 112 - "Resolver Inspector"
Cohesion: 0.22
Nodes (8): Compare two inspections, Develop and build, Diagnostic matching and limits, First-visit guided tour, Fixtures and checks, Resolver Inspector, Run as a Windows application, Tabbed workspace and authoring

### Community 113 - "ValidationContext"
Cohesion: 0.47
Nodes (4): ValidationContext, Errors, HasErrors, ValidationError

### Community 115 - "editor.component.ts"
Cohesion: 0.20
Nodes (7): @angular/core, @angular/forms, @angular/core@22.3.0, @angular/forms@22.3.0, NativeFile, ProjectFile, Window

### Community 118 - "Q: Quelles fonctionnalités ajouter à Resolver ?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Quelles fonctionnalités ajouter à Resolver ?, Source Nodes

### Community 119 - "electron"
Cohesion: 0.50
Nodes (3): electron, { contextBridge, ipcRenderer }, electron@45.5.0

## Knowledge Gaps
- **459 isolated node(s):** `net10.0`, `Godot.NET.Sdk/4.7.2`, `net10.0`, `Microsoft.NET.Sdk`, `CandidateTypes` (+454 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 903 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **29 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `DynValue` connect `DynValue` to `Operators`, `IOpcode.Execute`, `ConversionTable.ConversionTable`, `VmNodeDefinition`, `LocalVariableTests.Register`, `VmRuntimeFault`, `VmNodeCompilationContext`, `DynValueConverter.ToVariant`, `VM`, `VmEngine`, `VmExecutionResultObject`, `IVmHostObjects`, `UnavailableHostObjects`, `IReadOnlyList`, `ScriptColor`, `VmCompilationError`, `ScriptVector2I`, `GodotHostObjects`, `Program`?**
  _High betweenness centrality (0.100) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `VM` (e.g. with `VmEngine.Execute()` and `LocalVariableTests.Register()`) actually correct?**
  _`VM` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `net10.0`, `Godot.NET.Sdk/4.7.2`, `net10.0` to the rest of the system?**
  _459 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `VmSourceLocationObject` be split into smaller, more focused modules?**
  _Cohesion score 0.13970588235294118 - nodes in this community are weakly interconnected._
- **Why does `VMRuntime` connect `VMRuntime` to `VmRuntimeFault`, `VmNodeCompilationContext`, `OpcodeAttribute`, `OpcodeId`, `Program`, `ScriptColor`, `system_collections_generic`, `Operators`, `ConversionTable.ConversionTable`, `VmEngine`, `GodotHostObjects.cs`, `VMRuntime.Logging`, `IVmHostObjects`, `system_text_json`, `ExecuteInstructionGenerator.cs`, `LocalVariableTests.Register`, `IOpcode`, `IReadOnlyList`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **Should `OpcodeId` be split into smaller, more focused modules?**
  _Cohesion score 0.038461538461538464 - nodes in this community are weakly interconnected._
- **Why does `VM` connect `VmRuntimeFault` to `Program`, `VmExplanation`, `VmJsonObject`, `IOpcode.Execute`, `LocalVariableTests.Register`, `VM`, `VmEngine`, `VmExecutionResultObject`, `GodotHostObjects.cs`, `Frame`, `VmExecutionOptions`, `CompiledScript`, `IVmHostObjects`, `DynValue`, `Program`, `IReadOnlyList`, `VmValueSnapshot`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._