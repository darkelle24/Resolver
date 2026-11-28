# Graph Report - Resolver  (2026-11-28)

## Corpus Check
- 192 files · ~80,218 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 58 file(s) not represented in the graph (top: .uid 47, (none) 5, .props 2)
- WARNING: 58 of 252 files seen (23%) have no supported extractor and are missing from this graph entirely. It may look complete while representing only part of the codebase.

## Summary
- 2064 nodes · 4541 edges · 127 communities (97 shown, 30 thin omitted)
- Extraction: 87% EXTRACTED · 13% INFERRED · 0% AMBIGUOUS · INFERRED: 611 edges (avg confidence: 0.83)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6ef3e930`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- VmSourceLocationObject
- system_collections_generic
- ScriptVector3I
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
- VmJsonCompiler
- VmExecutionOptionsObject
- VmCompilationMetadataObject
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
- VmJsonSyntax.Literal
- VmValueSnapshot
- AppComponent
- VmCompiledScriptObject
- VmNodeCompilationContext
- main.test.cjs
- DynValueConverter.ToVariant
- VmExplanation
- VmNodeInputDefinitionObject
- RuleNodeMeta
- IReadOnlyDictionary
- Resolver.Core.csproj
- Findings and resolution
- ValidationTests.Register
- DynValue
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
- UnavailableHostObjects
- DynValue
- VmBytecodeInstructionObject
- IReadOnlyList
- RuleNode
- VmBuiltinNodes
- Type
- Compilation.Expression
- JsonElement
- VmCompilationMetadata
- VariadicInputAttribute
- compilerOptions
- VmNodeParameterDefinition
- bounded
- Resolver.Godot.Smoke.csproj
- AGENTS.md
- serve.cjs
- VmNodeCatalogObject
- model.d.ts
- VmError
- VmCompilationError
- Operators
- VmNodeOutputDefinition
- build
- RuleNodeProcessor.ProcessJson
- InputFieldAttribute
- VmErrorObject.Wrap
- EGM review: static fragment validation
- Event inspection: completion and EGM validation
- ScriptVector2
- VMRuntime
- VmPreparationResultObject
- VmJsonObject
- VMRuntime.Logging
- VM.Execute
- ExecutionOpcodes.cs
- build.test.cjs
- VmNodeRegistry
- Selection
- VmCompilationMetadata
- GodotLogSystem
- VmEngineNode
- ILogSystem
- scripts
- VmFragmentValidator.VisitExpression
- value
- VmValidationResultObject
- Event preparation and local inspection
- Frame
- LocalVariableTests.Register
- IReadOnlyList
- VmJsonInstructionContext
- Resolver Inspector
- RefCounted
- GodotHostObjects
- WhenNode
- ScriptColor
- VmSourceLocation
- VmCompiledScriptObject.Wrap
- EGM local variable review
- StaticFieldAttribute
- Constats à traiter
- VmExecutionOptions
- VmErrorObject
- Initializer.Initialize
- VmCompilationErrorObject
- Resolver.csproj

## God Nodes (most connected - your core abstractions)
1. `DynValue` - 107 edges
2. `VMRuntime` - 91 edges
3. `VM` - 90 edges
4. `OpcodeId` - 59 edges
5. `ValueType` - 53 edges
6. `CompiledScript` - 41 edges
7. `IOpcode` - 41 edges
8. `VmEngine` - 37 edges
9. `VmEngineNode` - 35 edges
10. `VMRuntime.Diagnostics` - 35 edges

## Surprising Connections (you probably didn't know these)
- `Variables locales à une exécution` --references--> `VmContextSchema`  [INFERRED]
  README.md → src/central/compiler/VmContextSchema.cs
- `Frontières` --references--> `VmNodeRegistry`  [INFERRED]
  docs/ARCHITECTURE.md → src/central/nodes/VmNodeRegistry.cs
- `Architecture et contribution` --references--> `VmJsonCompiler`  [INFERRED]
  docs/ARCHITECTURE.md → src/central/compiler/VmJsonCompiler.cs
- `Architecture et contribution` --references--> `CompiledScript`  [INFERRED]
  docs/ARCHITECTURE.md → src/central/runtime/Program.cs
- `Où intervenir` --references--> `RuleNodeProcessor`  [INFERRED]
  docs/ARCHITECTURE.md → src/central/rule_node_system/RuleNodeProcessor.cs

## Import Cycles
- None detected.

## Communities (127 total, 30 thin omitted)

### Community 0 - "VmSourceLocationObject"
Cohesion: 0.16
Nodes (8): Source, VmSourceLocationObject, ByteColumn, File, HasPosition, Line, Path, Source

### Community 3 - "OpcodeId"
Cohesion: 0.04
Nodes (51): OpcodeId, Add, ArrayConcat, ArrayContains, ArrayGet, ArrayLength, ArrayPush, ArrayRemoveAt (+43 more)

### Community 4 - "Program"
Cohesion: 0.08
Nodes (20): Assembler, IOpcode, ArrayContainsOpcode, ArrayGetOpcode, ArrayRemoveAtOpcode, ArraySetOpcode, MakeArrayOpcode, JumpIfFalseOpcode (+12 more)

### Community 5 - "ValueType"
Cohesion: 0.07
Nodes (21): ConversionTable, ValueConverterFn, EqualOperator, NotEqualOperator, AdditionOperator, NegateOperator, NotOperator, ValueType (+13 more)

### Community 6 - "Audit du dépôt Resolver"
Cohesion: 0.14
Nodes (14): Architecture : ce qui fonctionne bien, Audit du dépôt Resolver, Avis général, Documentation et maintenance : améliorations proportionnées, Limites de l’audit, Livraison et CI : appréciation, Méthode et périmètre, Ordre de travail recommandé (+6 more)

### Community 7 - "VmJsonObject"
Cohesion: 0.15
Nodes (12): VmDivisionByZeroError, VmExecutionError, BytecodeInstruction, JsonInstruction, Kind, VmHostCallError, Method, VmTypeMismatchError (+4 more)

### Community 9 - "publish"
Cohesion: 0.06
Nodes (36): ELECTRON_SKIP_BINARY_DOWNLOAD, NUGET_API_KEY, jobs, package, publish, name, on, pull_request (+28 more)

### Community 10 - "VmCompilationError"
Cohesion: 0.13
Nodes (8): LocatedJson, File, Root, Compilation, Program, VmJsonSyntax, VmMissingFieldError, Field

### Community 11 - "options"
Cohesion: 0.06
Nodes (34): build, serve, builder, configurations, defaultConfiguration, options, cli, analytics (+26 more)

### Community 12 - "VMRuntime"
Cohesion: 0.04
Nodes (22): ArrayConcatOpcode, ArrayLengthOpcode, ArrayPushOpcode, NewArrayOpcode, EqOpcode, GeOpcode, GtOpcode, InRangeOpcode (+14 more)

### Community 13 - "Type"
Cohesion: 0.17
Nodes (5): VmJson, ErrorConverter, ErrorConverterFactory, TraceConverterFactory, TraceInputConverter

### Community 15 - "VmExecutionOptionsObject"
Cohesion: 0.25
Nodes (7): VmExecutionOptionsObject, Explain, MaxAllocatedValues, MaxCollectionItems, MaxInstructions, MaxStringLength, MaxTraceSteps

### Community 16 - "VmCompilationMetadataObject"
Cohesion: 0.17
Nodes (8): VmCompilationMetadataObject, RootPath, ScriptId, SourceFile, SourceMap, Tags, VmCompilationResultObject, Success

### Community 17 - "ExecuteInstructionGenerator"
Cohesion: 0.11
Nodes (5): ExecuteInstructionGenerator, OpcodeTypeReceiver, CandidateTypes, CollectingLogger, Errors

### Community 18 - "package.json"
Cohesion: 0.07
Nodes (37): @angular/build, @angular/cli, @angular/common, @angular/compiler, @angular/compiler-cli, @angular/core, @angular/forms, @angular/platform-browser (+29 more)

### Community 19 - "Resolver : compilation de fragments JSON et VM de modding"
Cohesion: 0.07
Nodes (28): Ajouter un nœud de contrôle de flux en C#, Ajouter un nœud depuis GDScript, Ajouter un nœud en C#, Cache et changement du JSON, Catalogue JSON des nœuds disponibles, Compiler seulement onAttack depuis GDScript, Contrat du catalogue, format_version = 1, Distribution NuGet (+20 more)

### Community 20 - "VmTraceNode"
Cohesion: 0.13
Nodes (18): VmTraceChild, Node, VmTraceInput, VmTraceLiteral, Value, VmTraceNode, Error, ExecutionId (+10 more)

### Community 21 - "VmNodeDefinition"
Cohesion: 0.14
Nodes (14): VmNodeDefinition, Aliases, Category, Deprecated, Description, Evaluation, Examples, Inputs (+6 more)

### Community 22 - "VmTraceNodeObject"
Cohesion: 0.13
Nodes (13): Tree, VmTraceInputObject, Kind, Node, Occurrences, VmTraceNodeObject, ExecutionId, Inputs (+5 more)

### Community 24 - "model.js"
Cohesion: 0.17
Nodes (16): attachSource(), errorShape(), formatSource(), isTrace(), logicalPath(), nearestLocation(), normalize(), addDiagnostic() (+8 more)

### Community 25 - "VmNodeDefinitionObject"
Cohesion: 0.13
Nodes (14): VmNodeDefinitionObject, Aliases, Category, Deprecated, Description, Evaluation, ExamplesJson, Inputs (+6 more)

### Community 26 - "VmNodeInputDefinition"
Cohesion: 0.15
Nodes (11): VmNodeInputDefinition, AcceptedTypes, DefaultValue, Description, HasDefault, MinItems, Name, NullAsEmpty (+3 more)

### Community 27 - "CompiledScript"
Cohesion: 0.11
Nodes (18): CompiledScript, Bytecode, CompilerVersion, FormatVersion, Id, InspectionIdentity, InstructionCount, IsFragment (+10 more)

### Community 28 - "VmNodeInfo"
Cohesion: 0.14
Nodes (11): VmNodeInfo, Id, InputNames, InputTypes, Operation, OutputTypes, Parameters, ParentInput (+3 more)

### Community 30 - "VmValueSnapshot"
Cohesion: 0.13
Nodes (12): VmValueSnapshot, Truncated, Type, Value, Inputs, Inputs, Literal, Output (+4 more)

### Community 32 - "VmCompiledScriptObject"
Cohesion: 0.13
Nodes (10): VmCompiledScriptObject, Id, InstructionCount, IsFragment, MetadataHash, RegistryHash, RegistryVersion, RootPath (+2 more)

### Community 33 - "VmNodeCompilationContext"
Cohesion: 0.15
Nodes (6): IVmJsonNodeCompiler, Definition, VmNodeCompilationContext, Definition, Parameters, Position

### Community 34 - "main.test.cjs"
Cohesion: 0.15
Nodes (11): { app, BrowserWindow, Menu, session }, path, root, assert, path, { pathToFileURL }, root, test (+3 more)

### Community 36 - "VmExplanation"
Cohesion: 0.13
Nodes (14): VmExplanation, FormatVersion, InspectionIdentity, IsFragment, MetadataHash, RegistryHash, RegistryVersion, RootPath (+6 more)

### Community 37 - "VmNodeInputDefinitionObject"
Cohesion: 0.15
Nodes (11): NodeDefinitionJson, VmNodeInputDefinitionObject, AcceptedTypes, DefaultValueJson, Description, HasDefault, MinItems, Name (+3 more)

### Community 38 - "RuleNodeMeta"
Cohesion: 0.09
Nodes (20): VM.RuleNodeSystem, FieldMeta, AcceptedTypes, AllowedValues, DefaultValue, Description, Name, Required (+12 more)

### Community 39 - "IReadOnlyDictionary"
Cohesion: 0.15
Nodes (7): IVmJsonNode, Definition, VmBoundNodeInput, VmNodeArguments, Inputs, Parameters, VmNodeCallBinding

### Community 40 - "Resolver.Core.csproj"
Cohesion: 0.13
Nodes (11): net10.0, Microsoft.NET.Sdk, net10.0, netstandard2.0, Microsoft.NET.Sdk, Darkelle.Resolver.Core ([$(Version)]), Microsoft.CodeAnalysis.Analyzers (3.3.4), Microsoft.CodeAnalysis.CSharp (4.8.0) (+3 more)

### Community 41 - "Findings and resolution"
Cohesion: 0.18
Nodes (10): D1 — Blocker: malformed entries could establish false resolution, D2 — Blocker: deduplication erased validation multiplicity, D3 — Major: execution-error deduplication lost the trace fallback path, D4 — Blocker: asymmetric runtime metadata duplicated one fault, EGM diagnostic comparison review, Findings and resolution, Limits, Method and scope (+2 more)

### Community 43 - "DynValue"
Cohesion: 0.18
Nodes (3): VmRuntimeFault, Code, Detail

### Community 44 - "comparison.js"
Cohesion: 0.31
Nodes (6): compare(), coverage(), diagnosticChanges(), equal(), index(), parameters()

### Community 45 - "Initializer.Initialize"
Cohesion: 0.24
Nodes (4): GodotPrintSystem, IPrintSystem, PrintManager, Current

### Community 46 - "Corrections de l’audit et vérification EGM"
Cohesion: 0.33
Nodes (6): Améliorations différées, Corrections, Corrections de l’audit et vérification EGM, Revue indépendante après corrections, Résultat, Validations exécutées

### Community 47 - "VmNodeKind"
Cohesion: 0.12
Nodes (16): VmNodeKind, And, Array, Call, Callback, Constant, CustomCompiler, GetLocal (+8 more)

### Community 48 - "VmExplanationObject"
Cohesion: 0.13
Nodes (13): Explanation, VmExplanationObject, FormatVersion, IsFragment, MetadataHash, RegistryHash, RegistryVersion, RootPath (+5 more)

### Community 49 - "VmEngine"
Cohesion: 0.29
Nodes (6): VmCompilationResult, Error, Script, Success, VmEngine, Nodes

### Community 50 - "comparison.test.cjs"
Cohesion: 0.31
Nodes (8): assert, attack(), example(), issue(), preparedDocument(), runtimeFailure(), test, validationDocument()

### Community 51 - "RefCounted"
Cohesion: 0.22
Nodes (6): Metadata, VmSourceOriginObject, ByteColumn, File, Line, Path

### Community 52 - "Static fragment validation"
Cohesion: 0.29
Nodes (6): Alternatives and limits, Analysis and error handling, Changed files, Purpose and contract, Static fragment validation, Verification

### Community 53 - "VmNodeParameterDefinitionObject"
Cohesion: 0.12
Nodes (13): VmLiteralTypeDefinitionObject, Components, Description, Tag, VmNodeParameterDefinitionObject, AcceptedTypes, DefaultValueJson, Description (+5 more)

### Community 54 - "VmExecutionResultObject"
Cohesion: 0.10
Nodes (9): VmExecutionResult, Error, Explanation, Success, Value, ValueSnapshot, VmExecutionResultObject, Success (+1 more)

### Community 55 - "Findings and resolution"
Cohesion: 0.18
Nodes (10): A1 — Major: standalone Before snapshots lost attached originals, A2 — Major: collection previews silently hid differing recorded values, A3 — Nit: source heading did not identify the selected side, C1 — Major: static parameter truncation and types were lost, D1 — Nit: serializing the baseline changed floating negative zero, EGM review of Before / After comparison, Executed checks, Findings and resolution (+2 more)

### Community 57 - "DynValue"
Cohesion: 0.14
Nodes (7): DynValue, IsArray, IsDict, IsNull, RefValue, Type, UnaryOperator

### Community 58 - "VmBytecodeInstructionObject"
Cohesion: 0.16
Nodes (10): VmBytecodeInstructionContext, Inputs, InstructionIndex, Opcode, Operands, VmBytecodeInstructionObject, InstructionIndex, Opcode (+2 more)

### Community 59 - "IReadOnlyList"
Cohesion: 0.15
Nodes (13): VmNodeSyntax, AllowDirectInputs, AllowParametersInInputContainer, AllowUnknownFields, CanonicalParameterPlacement, FieldNamesCaseSensitive, InputContainer, InputOrder (+5 more)

### Community 60 - "RuleNode"
Cohesion: 0.33
Nodes (3): RuleNode, JsonPath, NodeId

### Community 61 - "VmBuiltinNodes"
Cohesion: 0.20
Nodes (3): ChildExpression, VmBuiltinNodes, LiteralTypes

### Community 63 - "Compilation.Expression"
Cohesion: 0.16
Nodes (8): Program, Constants, Count, NodeBindings, Nodes, OpcodeList, Sources, this[]

### Community 65 - "VmCompilationMetadata"
Cohesion: 0.18
Nodes (11): VmContextSchema, ResultTypes, Variables, VmPreparationResult, CompilationError, ContextSchema, Metadata, Script (+3 more)

### Community 66 - "VariadicInputAttribute"
Cohesion: 0.17
Nodes (10): VariadicInputAttribute, AcceptedTypes, Description, Name, Required, SkipAutoValidation, ValidationContext, Errors (+2 more)

### Community 67 - "compilerOptions"
Cohesion: 0.12
Nodes (15): angularCompilerOptions, strictInjectionParameters, strictTemplates, compilerOptions, esModuleInterop, experimentalDecorators, lib, module (+7 more)

### Community 68 - "VmNodeParameterDefinition"
Cohesion: 0.17
Nodes (9): VmNodeParameterDefinition, AcceptedTypes, DefaultValue, Description, EnumValues, HasDefault, MinLength, Name (+1 more)

### Community 70 - "Resolver.Godot.Smoke.csproj"
Cohesion: 0.50
Nodes (3): Darkelle.Resolver.Godot ([$(Version)]), net10.0, Godot.NET.Sdk/4.7.2

### Community 73 - "serve.cjs"
Cohesion: 0.20
Nodes (8): files, fs, http, path, port, root, server, types

### Community 74 - "VmNodeCatalogObject"
Cohesion: 0.22
Nodes (6): VmNodeCatalogObject, FormatVersion, LiteralTypes, RegistryHash, RegistryVersion, ValueTypes

### Community 75 - "model.d.ts"
Cohesion: 0.10
Nodes (6): DiagnosticError, Inspection, SourceIndex, SourceLocation, SourcePresenter, SourceView

### Community 76 - "VmError"
Cohesion: 0.17
Nodes (10): VmError, Code, Kind, Message, Source, VmJsonObject, IVmLogger, NullVmLogger (+2 more)

### Community 77 - "VmCompilationError"
Cohesion: 0.32
Nodes (5): VmCompilationError, Kind, VmCompileFault, Error, VmJsonSyntaxError

### Community 78 - "Operators"
Cohesion: 0.11
Nodes (9): GreaterOrEqualOperator, GreaterThanOperator, LessOrEqualOperator, LessThanOperator, DivisionOperator, MultiplicationOperator, SubtractionOperator, OperatorBase (+1 more)

### Community 79 - "VmNodeOutputDefinition"
Cohesion: 0.22
Nodes (8): VmNodeOutputDefinition, Description, Inference, Types, VmNodeOutputDefinitionObject, Description, Inference, Types

### Community 80 - "build"
Cohesion: 0.14
Nodes (14): build, appId, asar, directories, electronDist, files, portable, productName (+6 more)

### Community 81 - "RuleNodeProcessor.ProcessJson"
Cohesion: 0.24
Nodes (4): RuleParseException, RuleNodeFactory, VmCompilationException, Error

### Community 83 - "InputFieldAttribute"
Cohesion: 0.14
Nodes (9): ExposedToVM, OpcodeAttribute, Id, InputFieldAttribute, AcceptedTypes, Description, Name, Required (+1 more)

### Community 84 - "VmErrorObject.Wrap"
Cohesion: 0.17
Nodes (14): Error, VmDivisionByZeroErrorObject, VmExecutionErrorObject, Error, VmHostCallErrorObject, Method, CompilationError, Error (+6 more)

### Community 86 - "EGM review: static fragment validation"
Cohesion: 0.33
Nodes (5): EGM review: static fragment validation, Executed verification, Findings and resolution, Remaining limits, Round status

### Community 87 - "Event inspection: completion and EGM validation"
Cohesion: 0.18
Nodes (9): docs/EVENT_INSPECTION.md, EGM implementation drift report, README.md — Préparer un événement et inspecter son calcul, Angular and desktop completion verification, Event inspection: completion and EGM validation, Executed verification, Findings and repairs, Review execution (+1 more)

### Community 88 - "ScriptVector2"
Cohesion: 0.09
Nodes (4): ValueUnion, ScriptVector2, ScriptVector2I, GodotScriptConversions

### Community 90 - "VmPreparationResultObject"
Cohesion: 0.18
Nodes (7): GodotJsonFragment, VmContextSchemaObject, ResultTypes, Variables, VmPreparationResultObject, Success, Validation

### Community 91 - "VmJsonObject"
Cohesion: 0.14
Nodes (12): VmLiteralTypeDefinition, Components, Description, Tag, VmNodeCatalog, FormatVersion, LiteralTypes, Nodes (+4 more)

### Community 93 - "VM.Execute"
Cohesion: 0.12
Nodes (5): VmNodeTypes, Stack, VmValueCastException, ActualType, ExpectedType

### Community 94 - "ExecutionOpcodes.cs"
Cohesion: 0.19
Nodes (11): AssertBoolOpcode, AssertNodeInputOpcode, CallFunctionOpcode, EnterNodeOpcode, ExitNodeOpcode, InvokeNodeOpcode, LoadLocalOpcode, LoadVariableOpcode (+3 more)

### Community 95 - "build.test.cjs"
Cohesion: 0.14
Nodes (9): assert, fs, html, path, root, test, assert, examples (+1 more)

### Community 96 - "VmNodeRegistry"
Cohesion: 0.14
Nodes (5): VmNodeRegistration, VmNodeRegistry, VmNodeRegistrySnapshot, AddPercentNode, Definition

### Community 97 - "Selection"
Cohesion: 0.24
Nodes (5): Comparison, ComparisonRow, DiagnosticComparison, DiagnosticComparisonRow, Selection

### Community 98 - "VmCompilationMetadata"
Cohesion: 0.15
Nodes (12): VmCompilationMetadata, EffectiveId, RootPath, ScriptId, SourceFile, SourceMap, Tags, VmValidationResult (+4 more)

### Community 100 - "VmEngineNode"
Cohesion: 0.17
Nodes (4): VmEngineNode, CoreEngine, GodotVmLogger, LogErrors

### Community 101 - "ILogSystem"
Cohesion: 0.27
Nodes (4): ILogSystem, ConsoleLogSystem, LogManager, Current

### Community 102 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, package:win, start, test

### Community 104 - "value"
Cohesion: 1.00
Nodes (3): locatedSource(), string(), value()

### Community 105 - "VmValidationResultObject"
Cohesion: 0.20
Nodes (5): VMException, VmValidationResultObject, InferredTypes, Success, Truncated

### Community 106 - "Event preparation and local inspection"
Cohesion: 0.25
Nodes (7): Alternatives, Angular application and desktop launch, Core contract, Event preparation and local inspection, Files and validation, Inspection document, version 1, User workflow

### Community 108 - "Frame"
Cohesion: 0.25
Nodes (5): Frame, Info, StackBase, Trace, Values

### Community 111 - "VmJsonInstructionContext"
Cohesion: 0.20
Nodes (8): VmJsonInstructionContext, Inputs, Operation, Path, JsonInstruction, VmJsonInstructionObject, Operation, Path

### Community 112 - "Resolver Inspector"
Cohesion: 0.29
Nodes (6): Compare two inspections, Develop and build, Diagnostic matching and limits, Fixtures and checks, Resolver Inspector, Run as a Windows application

### Community 113 - "RefCounted"
Cohesion: 0.14
Nodes (8): VmNodeRegistrationResult, Error, Success, VmNodeRegistrationResultObject, Error, Success, PackageProbe, EngineType

### Community 117 - "VmSourceLocation"
Cohesion: 0.25
Nodes (6): VmSourceLocation, ByteColumn, File, HasPosition, Line, Path

### Community 119 - "EGM local variable review"
Cohesion: 0.25
Nodes (7): EGM local variable review, Findings and resolution, JSON and validation check, Limits, Method and target, Runtime check, Verification

### Community 120 - "StaticFieldAttribute"
Cohesion: 0.25
Nodes (7): StaticFieldAttribute, AllowedValues, DefaultValue, Description, Name, Required, SkipAutoValidation

### Community 121 - "Constats à traiter"
Cohesion: 0.29
Nodes (7): A1 — P1 — Plusieurs méthodes Godot autorisées par défaut sont inutilisables, A2 — P2 — Le README étend trop la portée des limites de taille, A3 — P2 — Les capacités accordées aux objets Godot doivent être explicites, A4 — P2 avant publication publique — Licence et métadonnées à décider, A5 — P3 — La procédure de montée de version oublie le workflow, A6 — P3 — La vérification locale d’un paquet peut réutiliser une ancienne version, Constats à traiter

### Community 122 - "VmExecutionOptions"
Cohesion: 0.29
Nodes (7): VmExecutionOptions, Explain, MaxAllocatedValues, MaxCollectionItems, MaxInstructions, MaxStringLength, MaxTraceSteps

### Community 123 - "VmErrorObject"
Cohesion: 0.40
Nodes (4): VmErrorObject, Code, Kind, Message

### Community 125 - "VmCompilationErrorObject"
Cohesion: 0.50
Nodes (4): VmCompilationErrorObject, VmJsonSyntaxErrorObject, VmMissingFieldErrorObject, Field

## Knowledge Gaps
- **459 isolated node(s):** `ByteColumn`, `File`, `HasPosition`, `Line`, `Path` (+454 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 829 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **30 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `VMRuntime` connect `VMRuntime` to `system_collections_generic`, `OpcodeId`, `Program`, `ValueType`, `VMRuntime`, `VmJsonSyntax.Literal`, `VmNodeCompilationContext`, `IReadOnlyDictionary`, `UnavailableHostObjects`, `DynValue`, `Type`, `Operators`, `InputFieldAttribute`, `ScriptVector2`, `VmJsonObject`, `ExecutionOpcodes.cs`, `LocalVariableTests.Register`, `RefCounted`, `Initializer.Initialize`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `VM` (e.g. with `VmEngine.Execute()` and `LocalVariableTests.Register()`) actually correct?**
  _`VM` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `ByteColumn`, `File`, `HasPosition` to the rest of the system?**
  _459 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `OpcodeId` be split into smaller, more focused modules?**
  _Cohesion score 0.038461538461538464 - nodes in this community are weakly interconnected._
- **Why does `DynValue` connect `DynValue` to `ScriptVector3I`, `ValueType`, `VM`, `VmJsonSyntax.Literal`, `VmNodeCompilationContext`, `DynValueConverter.ToVariant`, `IReadOnlyDictionary`, `ValidationTests.Register`, `DynValue`, `VmEngine`, `VmExecutionResultObject`, `UnavailableHostObjects`, `Operators`, `ScriptVector2`, `VM.Execute`, `VmNodeRegistry`, `VmEngineNode`, `IReadOnlyList`, `GodotHostObjects`, `ScriptColor`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._
- **Should `Program` be split into smaller, more focused modules?**
  _Cohesion score 0.08163265306122448 - nodes in this community are weakly interconnected._
- **Why does `VM` connect `VM` to `VmNodeRegistry`, `VmJsonObject`, `ValidationTests.Register`, `DynValue`, `Frame`, `LocalVariableTests.Register`, `IReadOnlyList`, `VmExecutionResultObject`, `VMRuntime`, `CompiledScript`, `VM.Execute`, `ExecutionOpcodes.cs`, `Compilation.Expression`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._