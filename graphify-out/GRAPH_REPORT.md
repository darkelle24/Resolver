# Graph Report - Resolver  (2026-11-28)

## Corpus Check
- 190 files · ~78,048 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 58 file(s) not represented in the graph (top: .uid 47, (none) 5, .props 2)
- WARNING: 58 of 250 files seen (23%) have no supported extractor and are missing from this graph entirely. It may look complete while representing only part of the codebase.

## Summary
- 2001 nodes · 4529 edges · 100 communities (84 shown, 16 thin omitted)
- Extraction: 86% EXTRACTED · 14% INFERRED · 0% AMBIGUOUS · INFERRED: 638 edges (avg confidence: 0.83)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `92bff087`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- VmSourceLocationObject
- VMRuntime
- ScriptColor
- OpcodeId
- Program
- ValueType
- Audit du dépôt Resolver
- VmJsonObject
- VM
- publish
- VmCompilationError
- options
- VMRuntime
- Type
- VmNodeRegistry
- VmExecutionOptions
- VmEngineNode
- ExecuteInstructionGenerator
- package.json
- Resolver : compilation de fragments JSON et VM de modding
- VmTraceNode
- VmNodeDefinition
- VmTraceNodeObject
- DefaultExposedMethods.RegisterDefaults
- model.js
- VmNodeDefinitionObject
- VmNodeInputDefinition
- CompiledScript
- VmNodeInfo
- VmValueSnapshot
- AppComponent
- VmCompiledScriptObject
- VmNodeCompilationContext
- main.test.cjs
- DynValue
- VmExplanation
- VmNodeInputDefinitionObject
- FieldMeta
- VmNodeArguments
- Resolver.Core.csproj
- Findings and resolution
- ValidationTests.Register
- VmEngine.Execute
- comparison.js
- Initializer.Initialize
- Corrections de l’audit et vérification EGM
- VmNodeKind
- VmExplanationObject
- VmEngine
- comparison.test.cjs
- RefCounted
- Static fragment validation
- VmNodeParameterDefinitionObject
- VmExecutionResultObject
- Findings and resolution
- IVmHostObjects
- InputFieldAttribute
- VmBytecodeInstructionObject
- IReadOnlyList
- RuleNode
- VmBuiltinNodes
- Type
- Compilation.Expression
- VmFragmentJson.Serialize
- VmCompilationMetadata
- VariadicInputAttribute
- compilerOptions
- VmNodeParameterDefinition
- bounded
- Resolver.Godot.Smoke.csproj
- AGENTS.md
- serve.cjs
- RefCounted
- VmError
- LocatedJson
- VmNodeOutputDefinition
- build
- RuleNodeProcessor.ProcessJson
- StaticFieldAttribute
- VmErrorObject.Wrap
- EGM review: static fragment validation
- Event inspection: completion and EGM validation
- VmPreparationResultObject
- IReadOnlyDictionary
- VariadicInputAttribute
- build.test.cjs
- app.component.ts
- VMException
- GodotLogSystem
- ILogSystem
- scripts
- OpcodeAttribute
- model.test.cjs
- Resolver Inspector

## God Nodes (most connected - your core abstractions)
1. `DynValue` - 124 edges
2. `VMRuntime` - 90 edges
3. `VM` - 86 edges
4. `OpcodeId` - 57 edges
5. `ValueType` - 54 edges
6. `IOpcode` - 50 edges
7. `VMRuntime.Diagnostics` - 41 edges
8. `CompiledScript` - 40 edges
9. `VmNodeDefinition` - 39 edges
10. `VmEngine` - 37 edges

## Surprising Connections (you probably didn't know these)
- `Architecture et contribution` --references--> `CompiledScript`  [INFERRED]
  docs/ARCHITECTURE.md → src/central/runtime/Program.cs
- `Frontières` --references--> `VmNodeRegistry`  [INFERRED]
  docs/ARCHITECTURE.md → src/central/nodes/VmNodeRegistry.cs
- `Où intervenir` --references--> `RuleNodeProcessor`  [INFERRED]
  docs/ARCHITECTURE.md → src/central/rule_node_system/RuleNodeProcessor.cs
- `Architecture et contribution` --references--> `VmJsonCompiler`  [INFERRED]
  docs/ARCHITECTURE.md → src/central/compiler/VmJsonCompiler.cs
- `Architecture : ce qui fonctionne bien` --references--> `RuleNodeProcessor`  [INFERRED]
  AUDIT_REPO.md → src/central/rule_node_system/RuleNodeProcessor.cs

## Import Cycles
- None detected.

## Communities (100 total, 16 thin omitted)

### Community 0 - "VmSourceLocationObject"
Cohesion: 0.18
Nodes (8): Source, VmSourceLocationObject, ByteColumn, File, HasPosition, Line, Path, Source

### Community 1 - "VMRuntime"
Cohesion: 0.06
Nodes (16): VMRuntime.Logging, VMRuntime, VMRuntime.Diagnostics, VMRuntime.Errors, VMRuntime.GodotApi, Alternatives, Angular application and desktop launch, Core contract (+8 more)

### Community 2 - "ScriptColor"
Cohesion: 0.05
Nodes (7): ValueUnion, ScriptColor, ScriptVector2, ScriptVector2I, ScriptVector3, ScriptVector3I, GodotScriptConversions

### Community 3 - "OpcodeId"
Cohesion: 0.04
Nodes (49): OpcodeId, Add, ArrayConcat, ArrayContains, ArrayGet, ArrayLength, ArrayPush, ArrayRemoveAt (+41 more)

### Community 4 - "Program"
Cohesion: 0.14
Nodes (10): Assembler, ArrayContainsOpcode, ArrayGetOpcode, ArrayRemoveAtOpcode, ArraySetOpcode, MakeArrayOpcode, JumpIfFalseOpcode, JumpIfTrueOpcode (+2 more)

### Community 5 - "ValueType"
Cohesion: 0.05
Nodes (32): ConversionTable, ValueConverterFn, EqualOperator, NotEqualOperator, GreaterOrEqualOperator, GreaterThanOperator, LessOrEqualOperator, LessThanOperator (+24 more)

### Community 6 - "Audit du dépôt Resolver"
Cohesion: 0.13
Nodes (15): A1 — P1 — Plusieurs méthodes Godot autorisées par défaut sont inutilisables, A2 — P2 — Le README étend trop la portée des limites de taille, A3 — P2 — Les capacités accordées aux objets Godot doivent être explicites, A4 — P2 avant publication publique — Licence et métadonnées à décider, A5 — P3 — La procédure de montée de version oublie le workflow, A6 — P3 — La vérification locale d’un paquet peut réutiliser une ancienne version, Audit du dépôt Resolver, Avis général (+7 more)

### Community 7 - "VmJsonObject"
Cohesion: 0.16
Nodes (12): VmDivisionByZeroError, VmExecutionError, BytecodeInstruction, JsonInstruction, Kind, VmHostCallError, Method, VmTypeMismatchError (+4 more)

### Community 9 - "publish"
Cohesion: 0.06
Nodes (36): ELECTRON_SKIP_BINARY_DOWNLOAD, NUGET_API_KEY, jobs, package, publish, name, on, pull_request (+28 more)

### Community 10 - "VmCompilationError"
Cohesion: 0.14
Nodes (6): VmFragmentValidator, DiagnosticLimit, VmJsonSyntax, VmMissingFieldError, Field, VmNodeTypes

### Community 11 - "options"
Cohesion: 0.06
Nodes (34): build, serve, builder, configurations, defaultConfiguration, options, cli, analytics (+26 more)

### Community 12 - "VMRuntime"
Cohesion: 0.03
Nodes (41): IOpcode, ArrayConcatOpcode, ArrayLengthOpcode, ArrayPushOpcode, NewArrayOpcode, EqOpcode, GeOpcode, GtOpcode (+33 more)

### Community 13 - "Type"
Cohesion: 0.19
Nodes (5): VmJson, ErrorConverter, ErrorConverterFactory, TraceConverterFactory, TraceInputConverter

### Community 14 - "VmNodeRegistry"
Cohesion: 0.15
Nodes (9): Architecture et contribution, Frontières, Valider une modification, VmJsonCompiler, Compilation, Program, VmNodeRegistry, VmNodeRegistrySnapshot (+1 more)

### Community 15 - "VmExecutionOptions"
Cohesion: 0.13
Nodes (14): VmExecutionOptions, Explain, MaxAllocatedValues, MaxCollectionItems, MaxInstructions, MaxStringLength, MaxTraceSteps, VmExecutionOptionsObject (+6 more)

### Community 16 - "VmEngineNode"
Cohesion: 0.10
Nodes (11): VmCompilationError, Kind, VmCompileFault, Error, VmCompilationResultObject, Script, Success, VmEngineNode (+3 more)

### Community 17 - "ExecuteInstructionGenerator"
Cohesion: 0.12
Nodes (5): ExecuteInstructionGenerator, OpcodeTypeReceiver, CandidateTypes, CollectingLogger, Errors

### Community 18 - "package.json"
Cohesion: 0.07
Nodes (37): @angular/build, @angular/cli, @angular/common, @angular/compiler, @angular/compiler-cli, @angular/core, @angular/forms, @angular/platform-browser (+29 more)

### Community 19 - "Resolver : compilation de fragments JSON et VM de modding"
Cohesion: 0.08
Nodes (26): Ajouter un nœud de contrôle de flux en C#, Ajouter un nœud depuis GDScript, Ajouter un nœud en C#, Cache et changement du JSON, Catalogue JSON des nœuds disponibles, Compiler seulement onAttack depuis GDScript, Contrat du catalogue, format_version = 1, Distribution NuGet (+18 more)

### Community 20 - "VmTraceNode"
Cohesion: 0.12
Nodes (18): VmTraceChild, Node, VmTraceInput, VmTraceLiteral, Value, VmTraceNode, Error, ExecutionId (+10 more)

### Community 21 - "VmNodeDefinition"
Cohesion: 0.11
Nodes (14): VmNodeDefinition, Aliases, Category, Deprecated, Description, Evaluation, Examples, Inputs (+6 more)

### Community 22 - "VmTraceNodeObject"
Cohesion: 0.13
Nodes (13): Tree, VmTraceInputObject, Kind, Node, Occurrences, VmTraceNodeObject, ExecutionId, Inputs (+5 more)

### Community 24 - "model.js"
Cohesion: 0.17
Nodes (16): attachSource(), errorShape(), formatSource(), isTrace(), logicalPath(), nearestLocation(), normalize(), addDiagnostic() (+8 more)

### Community 25 - "VmNodeDefinitionObject"
Cohesion: 0.10
Nodes (18): VmNodeDefinitionObject, Aliases, Category, Deprecated, Description, Evaluation, ExamplesJson, Inputs (+10 more)

### Community 26 - "VmNodeInputDefinition"
Cohesion: 0.15
Nodes (11): ChildExpression, VmNodeInputDefinition, AcceptedTypes, DefaultValue, Description, HasDefault, MinItems, Name (+3 more)

### Community 27 - "CompiledScript"
Cohesion: 0.11
Nodes (18): CompiledScript, Bytecode, CompilerVersion, FormatVersion, Id, InspectionIdentity, InstructionCount, IsFragment (+10 more)

### Community 28 - "VmNodeInfo"
Cohesion: 0.15
Nodes (11): VmNodeInfo, Id, InputNames, InputTypes, Operation, OutputTypes, Parameters, ParentInput (+3 more)

### Community 30 - "VmValueSnapshot"
Cohesion: 0.10
Nodes (16): VmValueSnapshot, Truncated, Type, Value, Frame, Info, StackBase, Trace (+8 more)

### Community 32 - "VmCompiledScriptObject"
Cohesion: 0.13
Nodes (10): VmCompiledScriptObject, Id, InstructionCount, IsFragment, MetadataHash, RegistryHash, RegistryVersion, RootPath (+2 more)

### Community 33 - "VmNodeCompilationContext"
Cohesion: 0.12
Nodes (9): IVmJsonNodeCompiler, Definition, VmNodeCompilationContext, Definition, Parameters, Position, VmNodeRegistration, WhenNode (+1 more)

### Community 34 - "main.test.cjs"
Cohesion: 0.15
Nodes (11): { app, BrowserWindow, Menu, session }, path, root, assert, path, { pathToFileURL }, root, test (+3 more)

### Community 35 - "DynValue"
Cohesion: 0.11
Nodes (7): DynValue, IsArray, IsDict, IsNull, RefValue, Type, DynValueConverter

### Community 36 - "VmExplanation"
Cohesion: 0.13
Nodes (14): VmExplanation, FormatVersion, InspectionIdentity, IsFragment, MetadataHash, RegistryHash, RegistryVersion, RootPath (+6 more)

### Community 37 - "VmNodeInputDefinitionObject"
Cohesion: 0.18
Nodes (10): VmNodeInputDefinitionObject, AcceptedTypes, DefaultValueJson, Description, HasDefault, MinItems, Name, NullAsEmpty (+2 more)

### Community 38 - "FieldMeta"
Cohesion: 0.25
Nodes (8): FieldMeta, AcceptedTypes, AllowedValues, DefaultValue, Description, Name, Required, SkipAutoValidation

### Community 39 - "VmNodeArguments"
Cohesion: 0.18
Nodes (7): IVmJsonNode, Definition, VmNodeArguments, Inputs, Parameters, AddPercentNode, Definition

### Community 40 - "Resolver.Core.csproj"
Cohesion: 0.13
Nodes (11): net10.0, Microsoft.NET.Sdk, netstandard2.0, Microsoft.NET.Sdk, Darkelle.Resolver.Core ([$(Version)]), Microsoft.CodeAnalysis.Analyzers (3.3.4), Microsoft.CodeAnalysis.CSharp (4.8.0), net10.0 (+3 more)

### Community 41 - "Findings and resolution"
Cohesion: 0.18
Nodes (10): D1 — Blocker: malformed entries could establish false resolution, D2 — Blocker: deduplication erased validation multiplicity, D3 — Major: execution-error deduplication lost the trace fallback path, D4 — Blocker: asymmetric runtime metadata duplicated one fault, EGM diagnostic comparison review, Findings and resolution, Limits, Method and scope (+2 more)

### Community 43 - "VmEngine.Execute"
Cohesion: 0.09
Nodes (7): VmRuntimeFault, Code, Detail, Stack, VmValueCastException, ActualType, ExpectedType

### Community 44 - "comparison.js"
Cohesion: 0.31
Nodes (6): compare(), coverage(), diagnosticChanges(), equal(), index(), parameters()

### Community 45 - "Initializer.Initialize"
Cohesion: 0.18
Nodes (5): Initializer, GodotPrintSystem, IPrintSystem, PrintManager, Current

### Community 46 - "Corrections de l’audit et vérification EGM"
Cohesion: 0.33
Nodes (6): Améliorations différées, Corrections, Corrections de l’audit et vérification EGM, Revue indépendante après corrections, Résultat, Validations exécutées

### Community 47 - "VmNodeKind"
Cohesion: 0.14
Nodes (14): VmNodeKind, And, Array, Call, Callback, Constant, CustomCompiler, If (+6 more)

### Community 48 - "VmExplanationObject"
Cohesion: 0.13
Nodes (13): Explanation, VmExplanationObject, FormatVersion, IsFragment, MetadataHash, RegistryHash, RegistryVersion, RootPath (+5 more)

### Community 49 - "VmEngine"
Cohesion: 0.15
Nodes (11): IVmLogger, NullVmLogger, Instance, TextWriterVmLogger, VmCompilationResult, Error, Script, Success (+3 more)

### Community 50 - "comparison.test.cjs"
Cohesion: 0.27
Nodes (8): assert, attack(), example(), issue(), preparedDocument(), runtimeFailure(), test, validationDocument()

### Community 51 - "RefCounted"
Cohesion: 0.22
Nodes (6): Metadata, VmSourceOriginObject, ByteColumn, File, Line, Path

### Community 52 - "Static fragment validation"
Cohesion: 0.29
Nodes (6): Alternatives and limits, Analysis and error handling, Changed files, Purpose and contract, Static fragment validation, Verification

### Community 53 - "VmNodeParameterDefinitionObject"
Cohesion: 0.17
Nodes (10): NodeDefinitionJson, VmNodeParameterDefinitionObject, AcceptedTypes, DefaultValueJson, Description, EnumValues, HasDefault, MinLength (+2 more)

### Community 54 - "VmExecutionResultObject"
Cohesion: 0.11
Nodes (9): VmExecutionResult, Error, Explanation, Success, Value, ValueSnapshot, VmExecutionResultObject, Success (+1 more)

### Community 55 - "Findings and resolution"
Cohesion: 0.18
Nodes (10): A1 — Major: standalone Before snapshots lost attached originals, A2 — Major: collection previews silently hid differing recorded values, A3 — Nit: source heading did not identify the selected side, C1 — Major: static parameter truncation and types were lost, D1 — Nit: serializing the baseline changed floating negative zero, EGM review of Before / After comparison, Executed checks, Findings and resolution (+2 more)

### Community 56 - "IVmHostObjects"
Cohesion: 0.12
Nodes (4): IVmHostObjects, UnavailableHostObjects, GodotHostObjects, FakeHost

### Community 57 - "InputFieldAttribute"
Cohesion: 0.18
Nodes (9): Architecture : ce qui fonctionne bien, Où intervenir, RuleNodeProcessor, InputFieldAttribute, AcceptedTypes, Description, Name, Required (+1 more)

### Community 58 - "VmBytecodeInstructionObject"
Cohesion: 0.16
Nodes (10): VmBytecodeInstructionContext, Inputs, InstructionIndex, Opcode, Operands, VmBytecodeInstructionObject, InstructionIndex, Opcode (+2 more)

### Community 59 - "IReadOnlyList"
Cohesion: 0.09
Nodes (21): VmNodeCatalog, FormatVersion, LiteralTypes, Nodes, RegistryHash, RegistryVersion, Syntax, ValueTypes (+13 more)

### Community 60 - "RuleNode"
Cohesion: 0.17
Nodes (10): RuleNode, JsonPath, NodeId, RuleNodeMeta, Description, Example, InputFields, StaticFields (+2 more)

### Community 61 - "VmBuiltinNodes"
Cohesion: 0.27
Nodes (3): VmBuiltinNodes, LiteralTypes, Example

### Community 62 - "Type"
Cohesion: 0.22
Nodes (3): ExposedMethodRegistry, PackageProbe, EngineType

### Community 63 - "Compilation.Expression"
Cohesion: 0.14
Nodes (10): VmBoundNodeInput, VmNodeCallBinding, Program, Constants, Count, NodeBindings, Nodes, OpcodeList (+2 more)

### Community 65 - "VmCompilationMetadata"
Cohesion: 0.09
Nodes (24): VmCompilationMetadata, EffectiveId, RootPath, ScriptId, SourceFile, SourceMap, Tags, VmContextSchema (+16 more)

### Community 66 - "VariadicInputAttribute"
Cohesion: 0.43
Nodes (4): ValidationContext, Errors, HasErrors, ValidationError

### Community 67 - "compilerOptions"
Cohesion: 0.12
Nodes (15): angularCompilerOptions, strictInjectionParameters, strictTemplates, compilerOptions, esModuleInterop, experimentalDecorators, lib, module (+7 more)

### Community 68 - "VmNodeParameterDefinition"
Cohesion: 0.14
Nodes (13): VmLiteralTypeDefinition, Components, Description, Tag, VmNodeParameterDefinition, AcceptedTypes, DefaultValue, Description (+5 more)

### Community 70 - "Resolver.Godot.Smoke.csproj"
Cohesion: 0.50
Nodes (3): Darkelle.Resolver.Godot ([$(Version)]), net10.0, Godot.NET.Sdk/4.7.2

### Community 73 - "serve.cjs"
Cohesion: 0.20
Nodes (8): files, fs, http, path, port, root, server, types

### Community 74 - "RefCounted"
Cohesion: 0.09
Nodes (15): VmNodeRegistrationResult, Error, Success, VmLiteralTypeDefinitionObject, Description, Tag, VmNodeCatalogObject, FormatVersion (+7 more)

### Community 76 - "VmError"
Cohesion: 0.20
Nodes (9): VmError, Code, Kind, Message, Source, VmErrorObject, Code, Kind (+1 more)

### Community 77 - "LocatedJson"
Cohesion: 0.17
Nodes (10): LocatedJson, File, Root, VmJsonSyntaxError, VmSourceLocation, ByteColumn, File, HasPosition (+2 more)

### Community 79 - "VmNodeOutputDefinition"
Cohesion: 0.20
Nodes (6): VmNodeOutputDefinition, Description, Inference, Types, Components, Nodes

### Community 80 - "build"
Cohesion: 0.14
Nodes (14): build, appId, asar, directories, electronDist, files, portable, productName (+6 more)

### Community 81 - "RuleNodeProcessor.ProcessJson"
Cohesion: 0.23
Nodes (4): RuleParseException, RuleNodeFactory, VmCompilationException, Error

### Community 83 - "StaticFieldAttribute"
Cohesion: 0.11
Nodes (13): VM.RuleNodeSystem, ExposedToVM, RuleNodeTypeAttribute, Description, Example, TypeName, StaticFieldAttribute, AllowedValues (+5 more)

### Community 84 - "VmErrorObject.Wrap"
Cohesion: 0.14
Nodes (18): VmCompilationErrorObject, Error, VmDivisionByZeroErrorObject, VmExecutionErrorObject, Error, VmHostCallErrorObject, Method, VmJsonSyntaxErrorObject (+10 more)

### Community 86 - "EGM review: static fragment validation"
Cohesion: 0.33
Nodes (5): EGM review: static fragment validation, Executed verification, Findings and resolution, Remaining limits, Round status

### Community 87 - "Event inspection: completion and EGM validation"
Cohesion: 0.18
Nodes (9): docs/EVENT_INSPECTION.md, EGM implementation drift report, README.md — Préparer un événement et inspecter son calcul, Angular and desktop completion verification, Event inspection: completion and EGM validation, Executed verification, Findings and repairs, Review execution (+1 more)

### Community 90 - "VmPreparationResultObject"
Cohesion: 0.10
Nodes (16): VmCompilationMetadataObject, RootPath, ScriptId, SourceFile, SourceMap, Tags, VmContextSchemaObject, ResultTypes (+8 more)

### Community 92 - "IReadOnlyDictionary"
Cohesion: 0.16
Nodes (9): VmJsonInstructionContext, Inputs, Operation, Path, JsonInstruction, VmJsonInstructionObject, Inputs, Operation (+1 more)

### Community 93 - "VariadicInputAttribute"
Cohesion: 0.29
Nodes (6): VariadicInputAttribute, AcceptedTypes, Description, Name, Required, SkipAutoValidation

### Community 95 - "build.test.cjs"
Cohesion: 0.25
Nodes (6): assert, fs, html, path, root, test

### Community 97 - "app.component.ts"
Cohesion: 0.12
Nodes (12): Comparison, ComparisonRow, DiagnosticComparison, DiagnosticComparisonRow, DiagnosticError, Inspection, Selection, SourceIndex (+4 more)

### Community 101 - "ILogSystem"
Cohesion: 0.29
Nodes (3): ILogSystem, LogManager, Current

### Community 102 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, package:win, start, test

### Community 104 - "model.test.cjs"
Cohesion: 0.25
Nodes (6): locatedSource(), string(), value(), assert, examples, test

### Community 112 - "Resolver Inspector"
Cohesion: 0.29
Nodes (6): Compare two inspections, Develop and build, Diagnostic matching and limits, Fixtures and checks, Resolver Inspector, Run as a Windows application

## Knowledge Gaps
- **455 isolated node(s):** `Code`, `Kind`, `Message`, `Explain`, `MaxAllocatedValues` (+450 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 796 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **16 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `DynValue` connect `DynValue` to `VmNodeCompilationContext`, `ScriptColor`, `ValueType`, `VmNodeArguments`, `VM`, `VmCompilationError`, `VmEngine.Execute`, `ValidationTests.Register`, `VmEngine`, `VmExecutionResultObject`, `IVmHostObjects`, `ConversionTable.ConversionTable`, `Compilation.Expression`?**
  _High betweenness centrality (0.122) - this node is a cross-community bridge._
- **What connects `Code`, `Kind`, `Message` to the rest of the system?**
  _455 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `VMRuntime` be split into smaller, more focused modules?**
  _Cohesion score 0.057661788044436606 - nodes in this community are weakly interconnected._
- **Why does `VM` connect `VM` to `VMRuntime`, `DynValue`, `VmExplanation`, `VmJsonObject`, `VmCompilationError`, `VmEngine.Execute`, `VmExecutionOptions`, `RuleNodeProcessor.ProcessJson`, `VmTraceNode`, `VmExecutionResultObject`, `IVmHostObjects`, `CompiledScript`, `IReadOnlyDictionary`, `ConversionTable.ConversionTable`, `VmValueSnapshot`, `Compilation.Expression`?**
  _High betweenness centrality (0.085) - this node is a cross-community bridge._
- **Should `ScriptColor` be split into smaller, more focused modules?**
  _Cohesion score 0.04915824915824916 - nodes in this community are weakly interconnected._
- **Why does `VMRuntime` connect `VMRuntime` to `VmNodeCompilationContext`, `ScriptColor`, `OpcodeId`, `Program`, `ValueType`, `OpcodeAttribute`, `VMRuntime`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._
- **Should `OpcodeId` be split into smaller, more focused modules?**
  _Cohesion score 0.04 - nodes in this community are weakly interconnected._