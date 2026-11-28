# Graph Report - Resolver  (2026-11-28)

## Corpus Check
- 185 files · ~70,242 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 58 file(s) not represented in the graph (top: .uid 47, (none) 5, .props 2)
- WARNING: 58 of 245 files seen (24%) have no supported extractor and are missing from this graph entirely. It may look complete while representing only part of the codebase.

## Summary
- 1939 nodes · 4447 edges · 109 communities (87 shown, 22 thin omitted)
- Extraction: 86% EXTRACTED · 14% INFERRED · 0% AMBIGUOUS · INFERRED: 636 edges (avg confidence: 0.83)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c681bc3b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- VmErrorObject
- VMRuntime
- ScriptVector2
- OpcodeId
- Program
- DynValue
- ValueType
- VmJsonObject
- VM
- publish
- VmCompilationError
- options
- VMRuntime
- Type
- Compilation.Expression
- VmNodeRegistry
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
- VmBytecodeInstructionContext
- VmJsonSyntax.Literal
- VmValueSnapshot
- AppComponent
- VmEngineNode
- VmNodeCompilationContext
- main.test.cjs
- VmSourceLocationObject
- VmExplanation
- VmNodeInputDefinitionObject
- InputFieldAttribute
- VmJsonInstructionContext
- Resolver.Core.csproj
- VM.Execute
- VmEngine
- VM.Execute
- VmExecutionOptions
- Initializer.Initialize
- dependencies
- VmNodeKind
- VmExplanationObject
- VmCompilationMetadata
- FieldMeta
- RefCounted
- Static fragment validation
- VmJsonObject
- VmExecutionResultObject
- VmCompiledScriptObject
- GodotHostObjects
- VmCompiledScriptObject.Wrap
- DynValue
- VmNodeSyntax
- RuleNode
- IVmHostObjects
- RefCounted
- VmNodeInfo
- Audit du dépôt Resolver
- VmJsonObject
- VariadicInputAttribute
- compilerOptions
- VmNodeParameterDefinition
- Program
- Resolver.Godot.Smoke.csproj
- AGENTS.md
- serve.cjs
- VmNodeCatalogObject
- VmError
- Corrections de l’audit et vérification EGM
- Event preparation and local inspection
- VmNodeOutputDefinition
- build
- RuleNodeProcessor.ProcessJson
- IReadOnlyList
- StaticFieldAttribute
- VmErrorObject.Wrap
- EGM review: static fragment validation
- Event inspection: completion and EGM validation
- VmErrorObject.Wrap
- VmNodeRegistrationResultObject
- VmPreparationResultObject
- ConsoleLogSystem
- VmBuiltinNodes
- VariadicInputAttribute
- UnavailableHostObjects
- build.test.cjs
- Frame
- app.component.ts
- VMException
- GodotLogSystem
- IVmJsonNodeCompiler
- ILogSystem
- scripts
- OpcodeAttribute
- value
- logicalPath
- bounded
- Architecture et contribution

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
- `Frontières` --references--> `VmNodeRegistry`  [INFERRED]
  docs/ARCHITECTURE.md → src/central/nodes/VmNodeRegistry.cs
- `Architecture et contribution` --references--> `CompiledScript`  [INFERRED]
  docs/ARCHITECTURE.md → src/central/runtime/Program.cs
- `Où intervenir` --references--> `RuleNodeProcessor`  [INFERRED]
  docs/ARCHITECTURE.md → src/central/rule_node_system/RuleNodeProcessor.cs
- `Architecture et contribution` --references--> `VmJsonCompiler`  [INFERRED]
  docs/ARCHITECTURE.md → src/central/compiler/VmJsonCompiler.cs
- `Architecture : ce qui fonctionne bien` --references--> `RuleNodeProcessor`  [INFERRED]
  AUDIT_REPO.md → src/central/rule_node_system/RuleNodeProcessor.cs

## Import Cycles
- None detected.

## Communities (109 total, 22 thin omitted)

### Community 0 - "VmErrorObject"
Cohesion: 0.25
Nodes (6): VmErrorObject, Code, Kind, Message, Source, Source

### Community 1 - "VMRuntime"
Cohesion: 0.06
Nodes (11): VMRuntime.Logging, VMRuntime, VMRuntime.Diagnostics, VMRuntime.Errors, VMRuntime.GodotApi, net10.0, Godot.NET.Sdk/4.7.2, Develop and build (+3 more)

### Community 2 - "ScriptVector2"
Cohesion: 0.06
Nodes (5): ValueUnion, ScriptVector2, ScriptVector2I, ScriptVector3I, GodotScriptConversions

### Community 3 - "OpcodeId"
Cohesion: 0.04
Nodes (49): OpcodeId, Add, ArrayConcat, ArrayContains, ArrayGet, ArrayLength, ArrayPush, ArrayRemoveAt (+41 more)

### Community 4 - "Program"
Cohesion: 0.15
Nodes (10): Assembler, ArrayContainsOpcode, ArrayGetOpcode, ArrayRemoveAtOpcode, ArraySetOpcode, MakeArrayOpcode, JumpIfFalseOpcode, JumpIfTrueOpcode (+2 more)

### Community 5 - "DynValue"
Cohesion: 0.11
Nodes (9): EqualOperator, NotEqualOperator, GreaterOrEqualOperator, GreaterThanOperator, LessOrEqualOperator, LessThanOperator, AdditionOperator, OperatorBase (+1 more)

### Community 6 - "ValueType"
Cohesion: 0.08
Nodes (19): ConversionTable, ValueConverterFn, NegateOperator, NotOperator, UnaryOperator, ValueType, Array, Bool (+11 more)

### Community 7 - "VmJsonObject"
Cohesion: 0.13
Nodes (16): VmDivisionByZeroError, VmExecutionError, BytecodeInstruction, JsonInstruction, Kind, VmHostCallError, Method, VmJsonInstructionContext (+8 more)

### Community 9 - "publish"
Cohesion: 0.06
Nodes (36): ELECTRON_SKIP_BINARY_DOWNLOAD, NUGET_API_KEY, jobs, package, publish, name, on, pull_request (+28 more)

### Community 10 - "VmCompilationError"
Cohesion: 0.15
Nodes (14): LocatedJson, File, Root, VmCompilationError, Kind, VmCompileFault, Error, VmJsonSyntaxError (+6 more)

### Community 11 - "options"
Cohesion: 0.06
Nodes (34): build, serve, builder, configurations, defaultConfiguration, options, cli, analytics (+26 more)

### Community 12 - "VMRuntime"
Cohesion: 0.03
Nodes (41): IOpcode, ArrayConcatOpcode, ArrayLengthOpcode, ArrayPushOpcode, NewArrayOpcode, EqOpcode, GeOpcode, GtOpcode (+33 more)

### Community 13 - "Type"
Cohesion: 0.15
Nodes (6): VmJson, ErrorConverter, ErrorConverterFactory, TraceConverterFactory, TraceInputConverter, ExposedMethodRegistry

### Community 14 - "Compilation.Expression"
Cohesion: 0.12
Nodes (8): VmFragmentJson, ChildExpression, Compilation, Program, VmJsonSyntax, VmMissingFieldError, Field, VmBoundNodeInput

### Community 16 - "VmEngineNode"
Cohesion: 0.16
Nodes (8): VmCompilationMetadataObject, RootPath, ScriptId, SourceFile, SourceMap, Tags, VmCompilationResultObject, Success

### Community 17 - "ExecuteInstructionGenerator"
Cohesion: 0.14
Nodes (3): ExecuteInstructionGenerator, OpcodeTypeReceiver, CandidateTypes

### Community 18 - "package.json"
Cohesion: 0.11
Nodes (22): @angular/build, @angular/cli, @angular/compiler-cli, electron, electron-builder, typescript, author, description (+14 more)

### Community 19 - "Resolver : compilation de fragments JSON et VM de modding"
Cohesion: 0.08
Nodes (26): Ajouter un nœud de contrôle de flux en C#, Ajouter un nœud depuis GDScript, Ajouter un nœud en C#, Cache et changement du JSON, Catalogue JSON des nœuds disponibles, Compiler seulement onAttack depuis GDScript, Contrat du catalogue, format_version = 1, Distribution NuGet (+18 more)

### Community 20 - "VmTraceNode"
Cohesion: 0.13
Nodes (18): VmTraceChild, Node, VmTraceInput, VmTraceLiteral, Value, VmTraceNode, Error, ExecutionId (+10 more)

### Community 21 - "VmNodeDefinition"
Cohesion: 0.11
Nodes (18): IVmJsonNode, Definition, VmNodeDefinition, Aliases, Category, Deprecated, Description, Evaluation (+10 more)

### Community 22 - "VmTraceNodeObject"
Cohesion: 0.13
Nodes (13): Tree, VmTraceInputObject, Kind, Node, Occurrences, VmTraceNodeObject, ExecutionId, Inputs (+5 more)

### Community 24 - "model.js"
Cohesion: 0.22
Nodes (13): attachSource(), errorShape(), formatSource(), isTrace(), nearestLocation(), normalize(), addDiagnostic(), pointerTokens() (+5 more)

### Community 25 - "VmNodeDefinitionObject"
Cohesion: 0.13
Nodes (14): VmNodeDefinitionObject, Aliases, Category, Deprecated, Description, Evaluation, ExamplesJson, Inputs (+6 more)

### Community 26 - "VmNodeInputDefinition"
Cohesion: 0.13
Nodes (11): VmNodeInputDefinition, AcceptedTypes, DefaultValue, Description, HasDefault, MinItems, Name, NullAsEmpty (+3 more)

### Community 27 - "CompiledScript"
Cohesion: 0.11
Nodes (18): CompiledScript, Bytecode, CompilerVersion, FormatVersion, Id, InspectionIdentity, InstructionCount, IsFragment (+10 more)

### Community 28 - "VmBytecodeInstructionContext"
Cohesion: 0.18
Nodes (9): VmBytecodeInstructionContext, Inputs, InstructionIndex, Opcode, Operands, VmBytecodeInstructionObject, InstructionIndex, Opcode (+1 more)

### Community 29 - "VmJsonSyntax.Literal"
Cohesion: 0.10
Nodes (6): DivisionOperator, ModuloOperator, MultiplicationOperator, SubtractionOperator, ScriptColor, ScriptVector3

### Community 30 - "VmValueSnapshot"
Cohesion: 0.13
Nodes (12): VmValueSnapshot, Truncated, Type, Value, Inputs, Inputs, Literal, Output (+4 more)

### Community 32 - "VmEngineNode"
Cohesion: 0.19
Nodes (3): VmEngineNode, CoreEngine, LogErrors

### Community 33 - "VmNodeCompilationContext"
Cohesion: 0.24
Nodes (4): VmNodeCompilationContext, Definition, Parameters, Position

### Community 34 - "main.test.cjs"
Cohesion: 0.15
Nodes (11): { app, BrowserWindow, Menu, session }, path, root, assert, path, { pathToFileURL }, root, test (+3 more)

### Community 35 - "VmSourceLocationObject"
Cohesion: 0.29
Nodes (6): VmSourceLocationObject, ByteColumn, File, HasPosition, Line, Path

### Community 36 - "VmExplanation"
Cohesion: 0.13
Nodes (14): VmExplanation, FormatVersion, InspectionIdentity, IsFragment, MetadataHash, RegistryHash, RegistryVersion, RootPath (+6 more)

### Community 37 - "VmNodeInputDefinitionObject"
Cohesion: 0.07
Nodes (24): VmLiteralTypeDefinitionObject, Components, Description, Tag, NodeDefinitionJson, VmNodeInputDefinitionObject, AcceptedTypes, DefaultValueJson (+16 more)

### Community 38 - "InputFieldAttribute"
Cohesion: 0.12
Nodes (12): VM.RuleNodeSystem, ExposedToVM, InputFieldAttribute, AcceptedTypes, Description, Name, Required, SkipAutoValidation (+4 more)

### Community 39 - "VmJsonInstructionContext"
Cohesion: 0.33
Nodes (4): JsonInstruction, VmJsonInstructionObject, Operation, Path

### Community 40 - "Resolver.Core.csproj"
Cohesion: 0.13
Nodes (11): net10.0, Microsoft.NET.Sdk, netstandard2.0, Microsoft.NET.Sdk, Darkelle.Resolver.Core ([$(Version)]), Microsoft.CodeAnalysis.Analyzers (3.3.4), Microsoft.CodeAnalysis.CSharp (4.8.0), net10.0 (+3 more)

### Community 41 - "VM.Execute"
Cohesion: 0.18
Nodes (6): VmRuntimeFault, Code, Detail, VmValueCastException, ActualType, ExpectedType

### Community 42 - "VmEngine"
Cohesion: 0.18
Nodes (5): VmEngine, Nodes, InspectionTests, Example, ValidationTests

### Community 44 - "VmExecutionOptions"
Cohesion: 0.13
Nodes (14): VmExecutionOptions, Explain, MaxAllocatedValues, MaxCollectionItems, MaxInstructions, MaxStringLength, MaxTraceSteps, VmExecutionOptionsObject (+6 more)

### Community 45 - "Initializer.Initialize"
Cohesion: 0.18
Nodes (5): Initializer, GodotPrintSystem, IPrintSystem, PrintManager, Current

### Community 46 - "dependencies"
Cohesion: 0.12
Nodes (15): @angular/common, @angular/compiler, @angular/core, @angular/forms, @angular/platform-browser, rxjs, tslib, dependencies (+7 more)

### Community 47 - "VmNodeKind"
Cohesion: 0.14
Nodes (14): VmNodeKind, And, Array, Call, Callback, Constant, CustomCompiler, If (+6 more)

### Community 48 - "VmExplanationObject"
Cohesion: 0.13
Nodes (13): Explanation, VmExplanationObject, FormatVersion, IsFragment, MetadataHash, RegistryHash, RegistryVersion, RootPath (+5 more)

### Community 49 - "VmCompilationMetadata"
Cohesion: 0.13
Nodes (13): VmCompilationMetadata, EffectiveId, RootPath, ScriptId, SourceFile, SourceMap, Tags, VmJsonCompiler (+5 more)

### Community 50 - "FieldMeta"
Cohesion: 0.25
Nodes (8): FieldMeta, AcceptedTypes, AllowedValues, DefaultValue, Description, Name, Required, SkipAutoValidation

### Community 51 - "RefCounted"
Cohesion: 0.22
Nodes (6): Metadata, VmSourceOriginObject, ByteColumn, File, Line, Path

### Community 52 - "Static fragment validation"
Cohesion: 0.29
Nodes (6): Alternatives and limits, Analysis and error handling, Changed files, Purpose and contract, Static fragment validation, Verification

### Community 53 - "VmJsonObject"
Cohesion: 0.14
Nodes (12): VmLiteralTypeDefinition, Components, Description, Tag, VmNodeCatalog, FormatVersion, LiteralTypes, Nodes (+4 more)

### Community 54 - "VmExecutionResultObject"
Cohesion: 0.11
Nodes (9): VmExecutionResult, Error, Explanation, Success, Value, ValueSnapshot, VmExecutionResultObject, Success (+1 more)

### Community 55 - "VmCompiledScriptObject"
Cohesion: 0.12
Nodes (10): VmCompiledScriptObject, Id, InstructionCount, IsFragment, MetadataHash, RegistryHash, RegistryVersion, RootPath (+2 more)

### Community 58 - "DynValue"
Cohesion: 0.10
Nodes (10): VmNodeArguments, Inputs, Parameters, DynValue, IsArray, IsDict, IsNull, RefValue (+2 more)

### Community 59 - "VmNodeSyntax"
Cohesion: 0.15
Nodes (13): VmNodeSyntax, AllowDirectInputs, AllowParametersInInputContainer, AllowUnknownFields, CanonicalParameterPlacement, FieldNamesCaseSensitive, InputContainer, InputOrder (+5 more)

### Community 60 - "RuleNode"
Cohesion: 0.17
Nodes (10): RuleNode, JsonPath, NodeId, RuleNodeMeta, Description, Example, InputFields, StaticFields (+2 more)

### Community 62 - "RefCounted"
Cohesion: 0.20
Nodes (6): VmNodeOutputDefinitionObject, Description, Inference, Types, PackageProbe, EngineType

### Community 63 - "VmNodeInfo"
Cohesion: 0.17
Nodes (11): VmNodeInfo, Id, InputNames, InputTypes, Operation, OutputTypes, Parameters, ParentInput (+3 more)

### Community 64 - "Audit du dépôt Resolver"
Cohesion: 0.13
Nodes (15): A1 — P1 — Plusieurs méthodes Godot autorisées par défaut sont inutilisables, A2 — P2 — Le README étend trop la portée des limites de taille, A3 — P2 — Les capacités accordées aux objets Godot doivent être explicites, A4 — P2 avant publication publique — Licence et métadonnées à décider, A5 — P3 — La procédure de montée de version oublie le workflow, A6 — P3 — La vérification locale d’un paquet peut réutiliser une ancienne version, Audit du dépôt Resolver, Avis général (+7 more)

### Community 65 - "VmJsonObject"
Cohesion: 0.11
Nodes (18): VmContextSchema, ResultTypes, Variables, VmValidationResult, Diagnostics, InferredTypes, Success, Truncated (+10 more)

### Community 66 - "VariadicInputAttribute"
Cohesion: 0.24
Nodes (7): Architecture : ce qui fonctionne bien, Où intervenir, RuleNodeProcessor, ValidationContext, Errors, HasErrors, ValidationError

### Community 67 - "compilerOptions"
Cohesion: 0.12
Nodes (15): angularCompilerOptions, strictInjectionParameters, strictTemplates, compilerOptions, esModuleInterop, experimentalDecorators, lib, module (+7 more)

### Community 68 - "VmNodeParameterDefinition"
Cohesion: 0.22
Nodes (9): VmNodeParameterDefinition, AcceptedTypes, DefaultValue, Description, EnumValues, HasDefault, MinLength, Name (+1 more)

### Community 69 - "Program"
Cohesion: 0.13
Nodes (9): VmNodeCallBinding, Program, Constants, Count, NodeBindings, Nodes, OpcodeList, Sources (+1 more)

### Community 70 - "Resolver.Godot.Smoke.csproj"
Cohesion: 0.50
Nodes (3): Darkelle.Resolver.Godot ([$(Version)]), net10.0, Godot.NET.Sdk/4.7.2

### Community 73 - "serve.cjs"
Cohesion: 0.20
Nodes (8): files, fs, http, path, port, root, server, types

### Community 74 - "VmNodeCatalogObject"
Cohesion: 0.20
Nodes (6): VmNodeCatalogObject, FormatVersion, LiteralTypes, RegistryHash, RegistryVersion, ValueTypes

### Community 76 - "VmError"
Cohesion: 0.13
Nodes (13): VmError, Code, Kind, Message, Source, VmJsonObject, IVmLogger, NullVmLogger (+5 more)

### Community 77 - "Corrections de l’audit et vérification EGM"
Cohesion: 0.33
Nodes (6): Améliorations différées, Corrections, Corrections de l’audit et vérification EGM, Revue indépendante après corrections, Résultat, Validations exécutées

### Community 78 - "Event preparation and local inspection"
Cohesion: 0.25
Nodes (7): Alternatives, Angular application and desktop launch, Core contract, Event preparation and local inspection, Files and validation, Inspection document, version 1, User workflow

### Community 79 - "VmNodeOutputDefinition"
Cohesion: 0.25
Nodes (4): VmNodeOutputDefinition, Description, Inference, Types

### Community 80 - "build"
Cohesion: 0.14
Nodes (14): build, appId, asar, directories, electronDist, files, portable, productName (+6 more)

### Community 81 - "RuleNodeProcessor.ProcessJson"
Cohesion: 0.16
Nodes (5): RuleParseException, RuleNodeFactory, VmCompilationException, Error, LegacySmokeNode

### Community 83 - "StaticFieldAttribute"
Cohesion: 0.25
Nodes (7): StaticFieldAttribute, AllowedValues, DefaultValue, Description, Name, Required, SkipAutoValidation

### Community 84 - "VmErrorObject.Wrap"
Cohesion: 0.20
Nodes (10): VmDivisionByZeroErrorObject, VmExecutionErrorObject, BytecodeInstruction, VmHostCallErrorObject, Method, VmTypeMismatchErrorObject, ActualType, ExpectedType (+2 more)

### Community 86 - "EGM review: static fragment validation"
Cohesion: 0.33
Nodes (5): EGM review: static fragment validation, Executed verification, Findings and resolution, Remaining limits, Round status

### Community 87 - "Event inspection: completion and EGM validation"
Cohesion: 0.18
Nodes (9): docs/EVENT_INSPECTION.md, EGM implementation drift report, README.md — Préparer un événement et inspecter son calcul, Angular and desktop completion verification, Event inspection: completion and EGM validation, Executed verification, Findings and repairs, Review execution (+1 more)

### Community 88 - "VmErrorObject.Wrap"
Cohesion: 0.24
Nodes (9): VmCompilationErrorObject, Error, Error, VmJsonSyntaxErrorObject, VmMissingFieldErrorObject, Field, CompilationError, Error (+1 more)

### Community 89 - "VmNodeRegistrationResultObject"
Cohesion: 0.25
Nodes (6): VmNodeRegistrationResult, Error, Success, VmNodeRegistrationResultObject, Error, Success

### Community 90 - "VmPreparationResultObject"
Cohesion: 0.13
Nodes (11): GodotJsonFragment, VmContextSchemaObject, ResultTypes, Variables, VmPreparationResultObject, Success, Validation, VmValidationResultObject (+3 more)

### Community 93 - "VariadicInputAttribute"
Cohesion: 0.29
Nodes (6): VariadicInputAttribute, AcceptedTypes, Description, Name, Required, SkipAutoValidation

### Community 95 - "build.test.cjs"
Cohesion: 0.14
Nodes (9): assert, fs, html, path, root, test, assert, examples (+1 more)

### Community 96 - "Frame"
Cohesion: 0.33
Nodes (5): Frame, Info, StackBase, Trace, Values

### Community 97 - "app.component.ts"
Cohesion: 0.27
Nodes (7): DiagnosticError, Inspection, SourceIndex, SourceLocation, ValueSnapshot, SourcePresenter, SourceView

### Community 100 - "IVmJsonNodeCompiler"
Cohesion: 0.40
Nodes (4): IVmJsonNodeCompiler, Definition, WhenNode, Definition

### Community 101 - "ILogSystem"
Cohesion: 0.40
Nodes (3): ILogSystem, LogManager, Current

### Community 102 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, package:win, start, test

### Community 104 - "value"
Cohesion: 1.00
Nodes (3): locatedSource(), string(), value()

### Community 108 - "Architecture et contribution"
Cohesion: 0.67
Nodes (3): Architecture et contribution, Frontières, Valider une modification

## Knowledge Gaps
- **455 isolated node(s):** `Code`, `Kind`, `Message`, `Success`, `Field` (+450 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 760 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `DynValue` connect `DynValue` to `VmNodeCompilationContext`, `ScriptVector2`, `Program`, `ValueType`, `DynValue`, `VM`, `VM.Execute`, `VmEngine`, `VmNodeRegistry`, `IReadOnlyList`, `IVmHostObjects`, `VmExecutionResultObject`, `GodotHostObjects`, `VmJsonSyntax.Literal`, `UnavailableHostObjects`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **What connects `Code`, `Kind`, `Message` to the rest of the system?**
  _455 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `VMRuntime` be split into smaller, more focused modules?**
  _Cohesion score 0.06376237623762376 - nodes in this community are weakly interconnected._
- **Why does `VM` connect `VM` to `Frame`, `VMRuntime`, `VmExplanation`, `Program`, `VmJsonObject`, `VM.Execute`, `VmEngine`, `VM.Execute`, `VMRuntime`, `VmExecutionOptions`, `RuleNodeProcessor.ProcessJson`, `IReadOnlyList`, `VmExecutionResultObject`, `DynValue`, `CompiledScript`, `IVmHostObjects`, `VmValueSnapshot`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **Should `ScriptVector2` be split into smaller, more focused modules?**
  _Cohesion score 0.05757575757575758 - nodes in this community are weakly interconnected._
- **Why does `VMRuntime` connect `VMRuntime` to `VmNodeCompilationContext`, `ScriptVector2`, `OpcodeId`, `Program`, `DynValue`, `ValueType`, `OpcodeAttribute`, `VMRuntime`, `VmJsonSyntax.Literal`, `IVmHostObjects`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._
- **Should `OpcodeId` be split into smaller, more focused modules?**
  _Cohesion score 0.04 - nodes in this community are weakly interconnected._