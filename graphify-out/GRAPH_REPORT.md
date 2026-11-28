# Graph Report - Resolver  (2026-11-28)

## Corpus Check
- 216 files · ~96,442 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 58 file(s) not represented in the graph (top: .uid 47, (none) 5, .props 2)
- WARNING: 58 of 277 files seen (21%) have no supported extractor and are missing from this graph entirely. It may look complete while representing only part of the codebase.

## Summary
- 2299 nodes · 5085 edges · 124 communities (111 shown, 13 thin omitted)
- Extraction: 86% EXTRACTED · 14% INFERRED · 0% AMBIGUOUS · INFERRED: 698 edges (avg confidence: 0.83)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b3603c69`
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
- VM
- publish
- ConversionTable.ConversionTable
- options
- Operators
- Type
- VmCompilationMetadata
- VmExecutionOptions
- VmEngineNode
- ExecuteInstructionGenerator
- package.json
- Resolver
- VmTraceNode
- VmNodeDefinition
- VmTraceNodeObject
- CompiledScript
- model.js
- VmNodeDefinitionObject
- workspace.js
- Compilation.Expression
- VMRuntime
- editor.test.cjs
- VmValueSnapshot
- AppComponent
- EGM — dérive de la documentation et du changelog
- VmNodeCompilationContext
- main.test.cjs
- VmExplanation
- VmNodeInputDefinitionObject
- RuleNodeMeta
- VariadicInputAttribute
- Resolver.Core.csproj
- EditorComponent
- VmNodeKind
- VmNodeSyntax
- comparison.js
- DefaultExposedMethods.RegisterDefaults
- Audit du dépôt Resolver
- VmEngine
- VmExecutionResultObject
- VmError
- comparison.test.cjs
- RefCounted
- Static fragment validation
- VmNodeRegistry
- VmNodeParameterDefinitionObject
- files.test.cjs
- IReadOnlyList
- DynValue
- VmErrorObject.Wrap
- VmNodeCatalog
- RuleNode
- VmNodeInputDefinition
- Type
- VmCompiledScriptObject
- ConsoleLogSystem
- VmNodeOutputDefinition
- ScriptColor
- compilerOptions
- VmExplanationObject
- dependencies
- Resolver.Godot.Smoke.csproj
- docs/README.md
- serve.cjs
- VmNodeInfo
- app.component.ts
- VmJsonObject
- VmCompilationError
- VmExecutionErrorObject
- Catalogue et extensions du jeu
- build
- Resolver.csproj
- VmNodeCatalogObject
- InputFieldAttribute
- Findings and resolution
- Selection
- StaticFieldAttribute
- IReadOnlyDictionary
- system_text_json
- VmPreparationResultObject
- Program
- VmSourceLocation
- Contribuer et vérifier une modification
- Distribution, installation et mise à jour
- build.test.cjs
- VmBytecodeInstructionContext
- VmCompilationMetadataObject
- VmCompilationMetadata
- Maintenance de la documentation et du changelog
- Findings and resolution
- Findings and resolution
- scripts
- reviews/README.md
- Corrections de l’audit et vérification EGM
- files.cjs
- Event preparation and local inspection
- Non publié
- value
- Diagnostics, traces et provenance
- VmJsonInstructionContext
- Resolver Inspector
- ValidationContext
- bounded
- editor.component.ts
- FileBridge
- Revue EGM — documentation organisée et changelog consommateur
- Q: Quelles fonctionnalités ajouter à Resolver ?
- electron
- JSON accepté
- Documentation de Resolver
- IVmJsonNodeCompiler
- engines

## God Nodes (most connected - your core abstractions)
1. `DynValue` - 127 edges
2. `VM` - 91 edges
3. `VMRuntime` - 91 edges
4. `OpcodeId` - 59 edges
5. `ValueType` - 54 edges
6. `IOpcode` - 52 edges
7. `EditorComponent` - 44 edges
8. `CompiledScript` - 42 edges
9. `VMRuntime.Diagnostics` - 41 edges
10. `VmNodeDefinition` - 39 edges

## Surprising Connections (you probably didn't know these)
- `Tables par invocation, références et concurrence` --references--> `DynValue`  [INFERRED]
  docs/RUNTIME.md → src/central/value/DynValue.cs
- `Variables locales à une exécution` --references--> `VmContextSchema`  [INFERRED]
  docs/LANGUAGE.md → src/central/compiler/VmContextSchema.cs
- `Constats et résolutions` --references--> `ExposedMethodRegistry`  [INFERRED]
  docs/reviews/2026-11-28_DOCUMENTATION_CHANGELOG_REVIEW.md → src/central/security/ExposedMethodRegistry.cs
- `Budgets par défaut` --references--> `VmExecutionOptions`  [INFERRED]
  docs/RUNTIME.md → src/central/runtime/VmContracts.cs
- `Fonctionnalités présentes dans le socle actuel` --references--> `CompiledScript`  [INFERRED]
  CHANGELOG.md → src/central/runtime/Program.cs

## Import Cycles
- None detected.

## Communities (124 total, 13 thin omitted)

### Community 0 - "VmSourceLocationObject"
Cohesion: 0.08
Nodes (17): VmErrorObject, Code, Kind, Message, Source, VmLiteralTypeDefinitionObject, Description, Tag (+9 more)

### Community 2 - "EGM local variable review"
Cohesion: 0.25
Nodes (7): EGM local variable review, Findings and resolution, JSON and validation check, Limits, Method and target, Runtime check, Verification

### Community 3 - "OpcodeId"
Cohesion: 0.04
Nodes (51): OpcodeId, Add, ArrayConcat, ArrayContains, ArrayGet, ArrayLength, ArrayPush, ArrayRemoveAt (+43 more)

### Community 4 - "Program"
Cohesion: 0.16
Nodes (10): Assembler, ArrayContainsOpcode, ArrayGetOpcode, ArrayRemoveAtOpcode, ArraySetOpcode, MakeArrayOpcode, JumpIfFalseOpcode, JumpIfTrueOpcode (+2 more)

### Community 5 - "Operators"
Cohesion: 0.08
Nodes (19): ConversionTable, ValueConverterFn, EqualOperator, NotEqualOperator, ModuloOperator, ValueType, Array, Bool (+11 more)

### Community 6 - "RuleNodeProcessor.ProcessJson"
Cohesion: 0.26
Nodes (4): RuleParseException, RuleNodeFactory, VmCompilationException, Error

### Community 7 - "VmJsonObject"
Cohesion: 0.14
Nodes (16): VmDivisionByZeroError, VmExecutionError, BytecodeInstruction, JsonInstruction, Kind, VmHostCallError, Method, VmJsonInstructionContext (+8 more)

### Community 8 - "VM"
Cohesion: 0.07
Nodes (9): VmRuntimeFault, Code, Detail, Stack, VM, Host, VmValueCastException, ActualType (+1 more)

### Community 9 - "publish"
Cohesion: 0.06
Nodes (36): ELECTRON_SKIP_BINARY_DOWNLOAD, NUGET_API_KEY, jobs, package, publish, name, on, pull_request (+28 more)

### Community 10 - "ConversionTable.ConversionTable"
Cohesion: 0.14
Nodes (4): DivisionOperator, MultiplicationOperator, SubtractionOperator, ScriptColor

### Community 11 - "options"
Cohesion: 0.06
Nodes (34): build, serve, builder, configurations, defaultConfiguration, options, cli, analytics (+26 more)

### Community 12 - "Operators"
Cohesion: 0.10
Nodes (10): GreaterOrEqualOperator, GreaterThanOperator, LessOrEqualOperator, LessThanOperator, AdditionOperator, NegateOperator, NotOperator, OperatorBase (+2 more)

### Community 13 - "Type"
Cohesion: 0.18
Nodes (5): VmJson, ErrorConverter, ErrorConverterFactory, TraceConverterFactory, TraceInputConverter

### Community 14 - "VmCompilationMetadata"
Cohesion: 0.16
Nodes (11): VmCompilationMetadata, EffectiveId, RootPath, ScriptId, SourceFile, SourceMap, Tags, VmCompilationResult (+3 more)

### Community 15 - "VmExecutionOptions"
Cohesion: 0.14
Nodes (14): Budgets par défaut, Cache et changement du JSON, Deux types de callbacks, Effets déjà produits en cas d'échec, Exécution, cache et limites, Sources du contrat, Tables par invocation, références et concurrence, VmExecutionOptions (+6 more)

### Community 16 - "VmEngineNode"
Cohesion: 0.17
Nodes (6): VmCompilationResultObject, Success, VmEngineNode, CoreEngine, GodotVmLogger, LogErrors

### Community 17 - "ExecuteInstructionGenerator"
Cohesion: 0.12
Nodes (5): ExecuteInstructionGenerator, OpcodeTypeReceiver, CandidateTypes, CollectingLogger, Errors

### Community 18 - "package.json"
Cohesion: 0.13
Nodes (18): @angular/build, @angular/cli, @angular/compiler-cli, electron-builder, typescript, author, description, devDependencies (+10 more)

### Community 19 - "Resolver"
Cohesion: 0.25
Nodes (8): Catalogue JSON des nœuds disponibles, Commencer, Distribution NuGet, Documentation organisée, Maintenance documentaire, Modèle de confiance, Resolver, Vérification

### Community 20 - "VmTraceNode"
Cohesion: 0.13
Nodes (18): VmTraceChild, Node, VmTraceInput, VmTraceLiteral, Value, VmTraceNode, Error, ExecutionId (+10 more)

### Community 21 - "VmNodeDefinition"
Cohesion: 0.11
Nodes (14): VmNodeDefinition, Aliases, Category, Deprecated, Description, Evaluation, Examples, Inputs (+6 more)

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
Cohesion: 0.13
Nodes (14): VmNodeDefinitionObject, Aliases, Category, Deprecated, Description, Evaluation, ExamplesJson, Inputs (+6 more)

### Community 26 - "workspace.js"
Cohesion: 0.05
Nodes (25): arrayEdit(), checkText(), createDraft(), child(), Draft, NodeRow, TourState, definition() (+17 more)

### Community 27 - "Compilation.Expression"
Cohesion: 0.14
Nodes (6): VmFragmentJson, ChildExpression, Compilation, Program, VmBoundNodeInput, Example

### Community 28 - "VMRuntime"
Cohesion: 0.04
Nodes (44): VMRuntime, IOpcode, ArrayConcatOpcode, ArrayLengthOpcode, ArrayPushOpcode, NewArrayOpcode, EqOpcode, GeOpcode (+36 more)

### Community 29 - "editor.test.cjs"
Cohesion: 0.14
Nodes (11): assert, compiled, {createRequire}, editor(), fs, path, requireSource, source (+3 more)

### Community 30 - "VmValueSnapshot"
Cohesion: 0.13
Nodes (12): VmValueSnapshot, Truncated, Type, Value, Inputs, Inputs, Literal, Output (+4 more)

### Community 32 - "EGM — dérive de la documentation et du changelog"
Cohesion: 0.11
Nodes (18): AGENTS.md, CHANGELOG.md, docs/ARCHITECTURE.md, docs/CONTRIBUTING.md, docs/DIAGNOSTICS.md, docs/DISTRIBUTION.md, docs/EVENT_INSPECTION.md, docs/EXTENSIONS.md (+10 more)

### Community 33 - "VmNodeCompilationContext"
Cohesion: 0.23
Nodes (4): VmNodeCompilationContext, Definition, Parameters, Position

### Community 34 - "main.test.cjs"
Cohesion: 0.14
Nodes (12): { app, BrowserWindow, Menu, session, dialog, ipcMain }, files, path, root, assert, path, { pathToFileURL }, root (+4 more)

### Community 36 - "VmExplanation"
Cohesion: 0.09
Nodes (20): VmExplanation, FormatVersion, InspectionIdentity, IsFragment, MetadataHash, RegistryHash, RegistryVersion, RootPath (+12 more)

### Community 37 - "VmNodeInputDefinitionObject"
Cohesion: 0.15
Nodes (11): NodeDefinitionJson, VmNodeInputDefinitionObject, AcceptedTypes, DefaultValueJson, Description, HasDefault, MinItems, Name (+3 more)

### Community 38 - "RuleNodeMeta"
Cohesion: 0.13
Nodes (15): FieldMeta, AcceptedTypes, AllowedValues, DefaultValue, Description, Name, Required, SkipAutoValidation (+7 more)

### Community 39 - "VariadicInputAttribute"
Cohesion: 0.18
Nodes (9): Où intervenir, Architecture : ce qui fonctionne bien, RuleNodeProcessor, VariadicInputAttribute, AcceptedTypes, Description, Name, Required (+1 more)

### Community 40 - "Resolver.Core.csproj"
Cohesion: 0.13
Nodes (11): net10.0, Microsoft.NET.Sdk, netstandard2.0, Microsoft.NET.Sdk, Darkelle.Resolver.Core ([$(Version)]), Microsoft.CodeAnalysis.Analyzers (3.3.4), Microsoft.CodeAnalysis.CSharp (4.8.0), net10.0 (+3 more)

### Community 41 - "EditorComponent"
Cohesion: 0.09
Nodes (9): Compiler seulement onAttack depuis GDScript, Durée de vie et effets d'un événement, Démarrage C# complet, Intégrer Resolver dans un jeu, Projets et points d'entrée, Préparer un événement et inspecter son calcul, Utilisation depuis C# sans Godot, Validation statique d'un événement (+1 more)

### Community 42 - "VmNodeKind"
Cohesion: 0.12
Nodes (16): VmNodeKind, And, Array, Call, Callback, Constant, CustomCompiler, GetLocal (+8 more)

### Community 43 - "VmNodeSyntax"
Cohesion: 0.15
Nodes (13): VmNodeSyntax, AllowDirectInputs, AllowParametersInInputContainer, AllowUnknownFields, CanonicalParameterPlacement, FieldNamesCaseSensitive, InputContainer, InputOrder (+5 more)

### Community 44 - "comparison.js"
Cohesion: 0.31
Nodes (6): compare(), coverage(), diagnosticChanges(), equal(), index(), parameters()

### Community 46 - "Audit du dépôt Resolver"
Cohesion: 0.13
Nodes (15): A1 — P1 — Plusieurs méthodes Godot autorisées par défaut sont inutilisables, A2 — P2 — Le README étend trop la portée des limites de taille, A3 — P2 — Les capacités accordées aux objets Godot doivent être explicites, A4 — P2 avant publication publique — Licence et métadonnées à décider, A5 — P3 — La procédure de montée de version oublie le workflow, A6 — P3 — La vérification locale d’un paquet peut réutiliser une ancienne version, Audit du dépôt Resolver, Avis général (+7 more)

### Community 47 - "VmEngine"
Cohesion: 0.13
Nodes (9): IVmJsonNode, Definition, VmEngine, Nodes, InspectionTests, LocalVariableTests, AddPercentNode, Definition (+1 more)

### Community 48 - "VmExecutionResultObject"
Cohesion: 0.11
Nodes (10): VmExecutionOptionsObject, Explain, MaxAllocatedValues, MaxCollectionItems, MaxInstructions, MaxStringLength, MaxTraceSteps, VmExecutionResultObject (+2 more)

### Community 49 - "VmError"
Cohesion: 0.18
Nodes (9): VmError, Code, Kind, Message, Source, IVmLogger, NullVmLogger, Instance (+1 more)

### Community 50 - "comparison.test.cjs"
Cohesion: 0.31
Nodes (8): assert, attack(), example(), issue(), preparedDocument(), runtimeFailure(), test, validationDocument()

### Community 51 - "RefCounted"
Cohesion: 0.22
Nodes (6): Metadata, VmSourceOriginObject, ByteColumn, File, Line, Path

### Community 52 - "Static fragment validation"
Cohesion: 0.33
Nodes (6): Alternatives and limits, Analysis and error handling, Changed files, Purpose and contract, Static fragment validation, Verification

### Community 53 - "VmNodeRegistry"
Cohesion: 0.12
Nodes (8): Architecture et contribution, Frontières, Valider une modification, Événement et outillage, VmJsonCompiler, VmNodeRegistration, VmNodeRegistry, VmNodeRegistrySnapshot

### Community 54 - "VmNodeParameterDefinitionObject"
Cohesion: 0.17
Nodes (10): Components, VmNodeParameterDefinitionObject, AcceptedTypes, DefaultValueJson, Description, EnumValues, HasDefault, MinLength (+2 more)

### Community 55 - "files.test.cjs"
Cohesion: 0.13
Nodes (11): createFileService(), atomicWrite(), openPath(), read(), scan(), assert, fixture(), fs (+3 more)

### Community 56 - "IReadOnlyList"
Cohesion: 0.11
Nodes (10): Constats et résolutions, Contrat du cœur et adaptateur choisi par le jeu, Limites et code de confiance, Règle pour le projet consommateur, Sécurité et pouvoirs des scripts, VmNodeTypes, IVmHostObjects, UnavailableHostObjects (+2 more)

### Community 57 - "DynValue"
Cohesion: 0.10
Nodes (10): VmNodeArguments, Inputs, Parameters, DynValue, IsArray, IsDict, IsNull, RefValue (+2 more)

### Community 58 - "VmErrorObject.Wrap"
Cohesion: 0.14
Nodes (12): VmCompilationErrorObject, Error, Error, VmJsonSyntaxErrorObject, VmMissingFieldErrorObject, Field, VmNodeRegistrationResultObject, Error (+4 more)

### Community 59 - "VmNodeCatalog"
Cohesion: 0.22
Nodes (8): VmNodeCatalog, FormatVersion, LiteralTypes, Nodes, RegistryHash, RegistryVersion, Syntax, ValueTypes

### Community 60 - "RuleNode"
Cohesion: 0.33
Nodes (3): RuleNode, JsonPath, NodeId

### Community 61 - "VmNodeInputDefinition"
Cohesion: 0.14
Nodes (12): VmBuiltinNodes, LiteralTypes, VmNodeInputDefinition, AcceptedTypes, DefaultValue, Description, HasDefault, MinItems (+4 more)

### Community 63 - "VmCompiledScriptObject"
Cohesion: 0.12
Nodes (12): Script, VmCompiledScriptObject, Id, InstructionCount, IsFragment, MetadataHash, RegistryHash, RegistryVersion (+4 more)

### Community 64 - "ConsoleLogSystem"
Cohesion: 0.08
Nodes (11): VMException, Initializer, GodotLogSystem, GodotPrintSystem, ILogSystem, IPrintSystem, ConsoleLogSystem, LogManager (+3 more)

### Community 65 - "VmNodeOutputDefinition"
Cohesion: 0.16
Nodes (9): VmNodeOutputDefinition, Description, Inference, Types, Nodes, VmNodeOutputDefinitionObject, Description, Inference (+1 more)

### Community 66 - "ScriptColor"
Cohesion: 0.05
Nodes (6): ValueUnion, ScriptVector2, ScriptVector2I, ScriptVector3, ScriptVector3I, GodotScriptConversions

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

### Community 71 - "docs/README.md"
Cohesion: 0.28
Nodes (3): Documentation and consumer changelog — required for every commit, graphify, Review reports

### Community 73 - "serve.cjs"
Cohesion: 0.20
Nodes (8): files, fs, http, path, port, root, server, types

### Community 74 - "VmNodeInfo"
Cohesion: 0.11
Nodes (16): VmNodeInfo, Id, InputNames, InputTypes, Operation, OutputTypes, Parameters, ParentInput (+8 more)

### Community 75 - "app.component.ts"
Cohesion: 0.17
Nodes (7): DiagnosticError, Inspection, SourceIndex, SourceLocation, ValueSnapshot, SourcePresenter, SourceView

### Community 76 - "VmJsonObject"
Cohesion: 0.11
Nodes (17): VmJsonObject, VmLiteralTypeDefinition, Components, Description, Tag, VmNodeParameterDefinition, AcceptedTypes, DefaultValue (+9 more)

### Community 77 - "VmCompilationError"
Cohesion: 0.15
Nodes (13): LocatedJson, File, Root, VmFragmentValidator, DiagnosticLimit, VmJsonSyntax, VmCompilationError, Kind (+5 more)

### Community 78 - "VmExecutionErrorObject"
Cohesion: 0.22
Nodes (9): VmDivisionByZeroErrorObject, VmExecutionErrorObject, VmHostCallErrorObject, Method, VmTypeMismatchErrorObject, ActualType, ExpectedType, VmVariableNotFoundErrorObject (+1 more)

### Community 79 - "Catalogue et extensions du jeu"
Cohesion: 0.25
Nodes (8): Ajouter un nœud de contrôle de flux en C#, Ajouter un nœud depuis GDScript, Ajouter un nœud en C#, Catalogue et extensions du jeu, Catalogue JSON des nœuds disponibles, Contrat du catalogue, format_version = 1, Objets Godot et fonctions C#/Lua, Registre, cache et explication

### Community 80 - "build"
Cohesion: 0.14
Nodes (14): build, appId, asar, directories, electronDist, files, portable, productName (+6 more)

### Community 82 - "VmNodeCatalogObject"
Cohesion: 0.20
Nodes (6): VmNodeCatalogObject, FormatVersion, LiteralTypes, RegistryHash, RegistryVersion, ValueTypes

### Community 83 - "InputFieldAttribute"
Cohesion: 0.11
Nodes (13): ExposedToVM, OpcodeAttribute, Id, InputFieldAttribute, AcceptedTypes, Description, Name, Required (+5 more)

### Community 84 - "Findings and resolution"
Cohesion: 0.12
Nodes (15): desktop-1-1: Save as could create files that the editor could not reopen, editor-1-1: Rejected JSON input could remain visible while Save wrote old text, editor-3-1: Duplicate keys could redirect a visual edit into shadowed JSON, editor-4-1: Variadic inputs bypassed the bounded node outline, EGM review: tabbed workspace, node editor and native files, Existing work and archives, Findings and resolution, Review rounds (+7 more)

### Community 86 - "Selection"
Cohesion: 0.24
Nodes (5): Comparison, ComparisonRow, DiagnosticComparison, DiagnosticComparisonRow, Selection

### Community 87 - "StaticFieldAttribute"
Cohesion: 0.25
Nodes (7): StaticFieldAttribute, AllowedValues, DefaultValue, Description, Name, Required, SkipAutoValidation

### Community 89 - "system_text_json"
Cohesion: 0.09
Nodes (4): VMRuntime.Logging, VMRuntime.Errors, VM.RuleNodeSystem, LegacySmokeNode

### Community 90 - "VmPreparationResultObject"
Cohesion: 0.12
Nodes (11): GodotJsonFragment, VmContextSchemaObject, ResultTypes, Variables, VmPreparationResultObject, Success, Validation, VmValidationResultObject (+3 more)

### Community 91 - "Program"
Cohesion: 0.16
Nodes (8): Program, Constants, Count, NodeBindings, Nodes, OpcodeList, Sources, this[]

### Community 92 - "VmSourceLocation"
Cohesion: 0.29
Nodes (6): VmSourceLocation, ByteColumn, File, HasPosition, Line, Path

### Community 93 - "Contribuer et vérifier une modification"
Cohesion: 0.33
Nodes (6): Contribuer et vérifier une modification, Régénérer les contrats et exemples, Terminer un lot documentaire ou de code, Vérifier l'adaptateur Godot, Vérifier l'Inspector, Vérifier les sources

### Community 94 - "Distribution, installation et mise à jour"
Cohesion: 0.33
Nodes (6): Construire et contrôler les paquets locaux, Distribution, installation et mise à jour, Installer dans un projet consommateur, Mettre à jour un jeu existant, Paquets et prérequis, Publier une version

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
Cohesion: 0.13
Nodes (16): VmContextSchema, ResultTypes, Variables, VmValidationResult, Diagnostics, InferredTypes, Success, Truncated (+8 more)

### Community 99 - "Maintenance de la documentation et du changelog"
Cohesion: 0.33
Nodes (6): Artefacts et preuves, Contrat à chaque commit, Documents à vérifier selon le changement, Journal des vérifications documentaires, Maintenance de la documentation et du changelog, Écrire une entrée utile au consommateur

### Community 100 - "Findings and resolution"
Cohesion: 0.18
Nodes (10): A1 — Major: standalone Before snapshots lost attached originals, A2 — Major: collection previews silently hid differing recorded values, A3 — Nit: source heading did not identify the selected side, C1 — Major: static parameter truncation and types were lost, D1 — Nit: serializing the baseline changed floating negative zero, EGM review of Before / After comparison, Executed checks, Findings and resolution (+2 more)

### Community 101 - "Findings and resolution"
Cohesion: 0.18
Nodes (10): D1 — Blocker: malformed entries could establish false resolution, D2 — Blocker: deduplication erased validation multiplicity, D3 — Major: execution-error deduplication lost the trace fallback path, D4 — Blocker: asymmetric runtime metadata duplicated one fault, EGM diagnostic comparison review, Findings and resolution, Limits, Method and scope (+2 more)

### Community 102 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, package:win, start, test

### Community 103 - "reviews/README.md"
Cohesion: 0.10
Nodes (15): docs/EVENT_INSPECTION.md, EGM implementation drift report, README.md — Préparer un événement et inspecter son calcul, Angular and desktop completion verification, Event inspection: completion and EGM validation, Executed verification, Findings and repairs, Review execution (+7 more)

### Community 104 - "Corrections de l’audit et vérification EGM"
Cohesion: 0.33
Nodes (6): Améliorations différées, Corrections, Corrections de l’audit et vérification EGM, Revue indépendante après corrections, Résultat, Validations exécutées

### Community 105 - "files.cjs"
Cohesion: 0.29
Nodes (4): ignored, path, { randomUUID, createHash }, systemFs

### Community 106 - "Event preparation and local inspection"
Cohesion: 0.29
Nodes (7): Alternatives, Angular application and desktop launch, Core contract, Event preparation and local inspection, Files and validation, Inspection document, version 1, User workflow

### Community 108 - "Non publié"
Cohesion: 0.40
Nodes (5): Changelog de Resolver, Documentation, Fonctionnalités présentes dans le socle actuel, Non publié, Repères de compatibilité pour l'adoption

### Community 109 - "value"
Cohesion: 1.00
Nodes (3): locatedSource(), string(), value()

### Community 110 - "Diagnostics, traces et provenance"
Cohesion: 0.40
Nodes (5): Diagnostics, traces et provenance, Erreurs typées, Explication et visualiseur existant, Export du programme et correspondance source, Métadonnées et provenance après fusion

### Community 111 - "VmJsonInstructionContext"
Cohesion: 0.33
Nodes (4): JsonInstruction, VmJsonInstructionObject, Operation, Path

### Community 112 - "Resolver Inspector"
Cohesion: 0.25
Nodes (8): Compare two inspections, Develop and build, Diagnostic matching and limits, First-visit guided tour, Fixtures and checks, Resolver Inspector, Run as a Windows application, Tabbed workspace and authoring

### Community 113 - "ValidationContext"
Cohesion: 0.43
Nodes (4): ValidationContext, Errors, HasErrors, ValidationError

### Community 115 - "editor.component.ts"
Cohesion: 0.20
Nodes (7): @angular/core, @angular/forms, @angular/core@22.3.0, @angular/forms@22.3.0, NativeFile, ProjectFile, Window

### Community 117 - "Revue EGM — documentation organisée et changelog consommateur"
Cohesion: 0.40
Nodes (5): Dérives corrigées pendant la préparation, Périmètre et méthode, Revue EGM — documentation organisée et changelog consommateur, Résultat, Vérifications effectuées

### Community 118 - "Q: Quelles fonctionnalités ajouter à Resolver ?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Quelles fonctionnalités ajouter à Resolver ?, Source Nodes

### Community 119 - "electron"
Cohesion: 0.50
Nodes (3): electron, { contextBridge, ipcRenderer }, electron@45.5.0

### Community 120 - "JSON accepté"
Cohesion: 0.50
Nodes (4): JSON accepté, Langage JSON et types, Opérations intégrées, Variables locales à une exécution

### Community 121 - "Documentation de Resolver"
Cohesion: 0.50
Nodes (4): Documentation de Resolver, Guides et contrats, Parcours pour un projet consommateur, État actuel et historique

### Community 122 - "IVmJsonNodeCompiler"
Cohesion: 0.50
Nodes (4): IVmJsonNodeCompiler, Definition, WhenNode, Definition

## Knowledge Gaps
- **459 isolated node(s):** `Code`, `Kind`, `Message`, `Description`, `Tag` (+454 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 950 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `EditorComponent` connect `EditorComponent` to `editor.component.ts`, `app.component.ts`, `AppComponent`?**
  _High betweenness centrality (0.247) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `VM` (e.g. with `VmEngine.Execute()` and `LocalVariableTests.Register()`) actually correct?**
  _`VM` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Code`, `Kind`, `Message` to the rest of the system?**
  _459 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `VmSourceLocationObject` be split into smaller, more focused modules?**
  _Cohesion score 0.07956989247311828 - nodes in this community are weakly interconnected._
- **Why does `Constats et résolutions` connect `IReadOnlyList` to `EditorComponent`, `Revue EGM — documentation organisée et changelog consommateur`, `Type`?**
  _High betweenness centrality (0.234) - this node is a cross-community bridge._
- **Should `OpcodeId` be split into smaller, more focused modules?**
  _Cohesion score 0.038461538461538464 - nodes in this community are weakly interconnected._
- **Why does `ExposedMethodRegistry` connect `Type` to `IReadOnlyList`, `system_text_json`, `VmExecutionResultObject`, `DynValue`?**
  _High betweenness centrality (0.164) - this node is a cross-community bridge._