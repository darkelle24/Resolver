# Graph Report - Resolver  (2026-11-29)

## Corpus Check
- 237 files · ~124,726 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 57 file(s) not represented in the graph (top: .uid 47, (none) 5, .props 2)

## Summary
- 2674 nodes · 5668 edges · 154 communities (129 shown, 25 thin omitted)
- Extraction: 87% EXTRACTED · 13% INFERRED · 0% AMBIGUOUS · INFERRED: 757 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `75eca9c4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- IOpcode
- system_collections_generic
- VM.Execute
- OpcodeId
- ValueType
- VmSourceLocation
- RuleNodeProcessor.ProcessJson
- VmJsonObject
- VM
- publish
- options
- ConversionTable
- Type
- VmEngine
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
- system_runtime_compilerservices
- editor.test.cjs
- VmValueSnapshot
- AppComponent
- EGM — dérive de la documentation et du changelog
- VmNodeCompilationContext
- main.test.cjs
- VmExplanation
- VmNodeInputDefinitionObject
- RuleNode
- Assembler
- Resolver.Core.csproj
- EditorComponent
- VmNodeKind
- DynValue
- F01 — Profil de projet et éditeur adapté au jeu
- Audit du dépôt Resolver
- ValidationTests.Register
- VmExecutionResultObject
- VmJsonObject
- F02 — Atelier de scénarios et tests de régression
- VmSourceOriginObject
- Static fragment validation
- F03 — Bibliothèque de sous-graphes paramétrés
- F04 — Profilage des événements et consommation de la VM
- files.test.cjs
- IReadOnlyList
- DynValue
- VmExecutionResult
- F06 — Contrats typés pour les fonctions hôtes
- F07 — Bibliothèque de nœuds utilitaires
- VmNodeInputDefinition
- Type
- VmCompiledScriptObject
- ConsoleLogSystem
- ScriptVector2
- compilerOptions
- VmExplanationObject
- F08 — Analyse statique des valeurs et du flux
- Resolver.Godot.Smoke.csproj
- GodotLogSystem
- VmRuntimeFault
- app.component.ts
- F09 — Plans d'actions et effets différés
- VmCompilationError
- F10 — Diagnostic de compatibilité et migration assistée des mods
- Catalogue et extensions du jeu
- build
- Resolver.csproj
- VmNodeCatalogObject
- VariadicInputAttribute
- Findings and resolution
- Langage et données
- VmNodeRegistry
- RefCounted
- system_text_json
- VmErrorObject.Wrap
- Program
- VmNodeParameterDefinition
- Contribuer et vérifier une modification
- Distribution, installation et mise à jour
- model.test.cjs
- F11 — Nœud de mémoïsation `memoize`
- VmNodeArguments
- VmCompilationMetadata
- Maintenance de la documentation et du changelog
- Findings and resolution
- Findings and resolution
- scripts
- Event inspection: completion and EGM validation
- VmValueCastException
- inspection-exchange.test.cjs
- Event preparation and local inspection
- Revue EGM — grandes fonctionnalités proposées
- VmNodeSyntax
- inspection-exchange-ui.test.cjs
- VmJsonInstructionContext
- Distribution et travail sur le dépôt
- Architecture et contribution
- VmExecutionResult
- Validation et diagnostic
- app.component.ts
- Inspector et interface
- Q: Quelles fonctionnalités ajouter à Resolver ?
- Termes des propositions
- VMRuntime.Logging
- Documentation de Resolver
- VmNodeParameterDefinitionObject
- serve.cjs
- reviews/README.md
- Grandes fonctionnalités envisagées pour Resolver
- OpcodeAttribute
- VmNodeOutputDefinition
- comparison.js
- comparison.test.cjs
- EGM local variable review
- RuleNodeMeta
- Extensions et objets du jeu
- VmError
- VMException
- ValidationContext
- Revue EGM — nœuds utilitaires, analyse, effets différés et migration
- IVmJsonNodeCompiler
- Diagnostics, traces et provenance
- Corrections de l’audit et vérification EGM
- EGM review: static fragment validation
- Frame
- VmEngineNode.RegisterNode
- value
- StaticFieldAttribute
- VmBytecodeInstructionObject
- InputFieldAttribute
- Non publié
- FileBridge
- JSON accepté
- VmCompiledScriptObject.Wrap
- DefaultExposedMethods.cs

## God Nodes (most connected - your core abstractions)
1. `DynValue` - 130 edges
2. `VM` - 92 edges
3. `VMRuntime` - 91 edges
4. `OpcodeId` - 59 edges
5. `ValueType` - 54 edges
6. `IOpcode` - 52 edges
7. `EditorComponent` - 44 edges
8. `CompiledScript` - 43 edges
9. `VmEngine` - 42 edges
10. `VMRuntime.Diagnostics` - 41 edges

## Surprising Connections (you probably didn't know these)
- `NuGet, paquet, DLL et assembly` --references--> `VmEngine`  [INFERRED]
  docs/NOMENCLATURE.md → src/central/runtime/VmEngine.cs
- `Compilation et VmJsonCompiler` --references--> `VmJsonCompiler`  [INFERRED]
  docs/NOMENCLATURE.md → src/central/compiler/VmJsonCompiler.cs
- `Tables par invocation, références et concurrence` --references--> `DynValue`  [INFERRED]
  docs/RUNTIME.md → src/central/value/DynValue.cs
- `Frontières` --references--> `VmNodeRegistry`  [INFERRED]
  docs/ARCHITECTURE.md → src/central/nodes/VmNodeRegistry.cs
- `Registre et VmNodeRegistry` --references--> `VmNodeRegistry`  [INFERRED]
  docs/NOMENCLATURE.md → src/central/nodes/VmNodeRegistry.cs

## Import Cycles
- None detected.

## Communities (154 total, 25 thin omitted)

### Community 0 - "IOpcode"
Cohesion: 0.09
Nodes (20): IOpcode, AssertBoolOpcode, AssertNodeInputOpcode, CallFunctionOpcode, EnterNodeOpcode, ExitNodeOpcode, InvokeNodeOpcode, LoadLocalOpcode (+12 more)

### Community 3 - "OpcodeId"
Cohesion: 0.04
Nodes (51): OpcodeId, Add, ArrayConcat, ArrayContains, ArrayGet, ArrayLength, ArrayPush, ArrayRemoveAt (+43 more)

### Community 4 - "ValueType"
Cohesion: 0.06
Nodes (27): EqualOperator, NotEqualOperator, GreaterOrEqualOperator, GreaterThanOperator, LessOrEqualOperator, LessThanOperator, AdditionOperator, DivisionOperator (+19 more)

### Community 5 - "VmSourceLocation"
Cohesion: 0.13
Nodes (12): VmErrorObject, Code, Kind, Message, Source, VmSourceLocationObject, ByteColumn, File (+4 more)

### Community 6 - "RuleNodeProcessor.ProcessJson"
Cohesion: 0.22
Nodes (4): RuleParseException, RuleNodeFactory, VmCompilationException, Error

### Community 7 - "VmJsonObject"
Cohesion: 0.13
Nodes (17): Diagnostic, VmError et INVALID_ARGUMENT, VmDivisionByZeroError, VmExecutionError, BytecodeInstruction, JsonInstruction, Kind, VmHostCallError, Method (+9 more)

### Community 9 - "publish"
Cohesion: 0.06
Nodes (36): ELECTRON_SKIP_BINARY_DOWNLOAD, NUGET_API_KEY, jobs, package, publish, name, on, pull_request (+28 more)

### Community 11 - "options"
Cohesion: 0.06
Nodes (34): build, serve, builder, configurations, defaultConfiguration, options, cli, analytics (+26 more)

### Community 12 - "ConversionTable"
Cohesion: 0.32
Nodes (3): Conversion, cast et promotion numérique, ConversionTable, ValueConverterFn

### Community 13 - "Type"
Cohesion: 0.14
Nodes (5): VmJson, ErrorConverter, ErrorConverterFactory, TraceConverterFactory, TraceInputConverter

### Community 14 - "VmEngine"
Cohesion: 0.14
Nodes (10): IVmLogger, NullVmLogger, Instance, TextWriterVmLogger, VmCompilationResult, Error, Script, Success (+2 more)

### Community 15 - "VmExecutionOptions"
Cohesion: 0.09
Nodes (22): Budget, plafond et VmExecutionOptions, Budgets par défaut, Cache et changement du JSON, Deux types de callbacks, Effets déjà produits en cas d'échec, Exécution, cache et limites, Sources du contrat, Tables par invocation, références et concurrence (+14 more)

### Community 16 - "VmEngineNode"
Cohesion: 0.17
Nodes (6): VmCompilationResultObject, Success, VmEngineNode, CoreEngine, GodotVmLogger, LogErrors

### Community 17 - "ExecuteInstructionGenerator"
Cohesion: 0.14
Nodes (3): ExecuteInstructionGenerator, OpcodeTypeReceiver, CandidateTypes

### Community 18 - "package.json"
Cohesion: 0.07
Nodes (34): @angular/build, @angular/cli, @angular/common, @angular/compiler, @angular/compiler-cli, @angular/platform-browser, electron, electron-builder (+26 more)

### Community 19 - "Resolver"
Cohesion: 0.25
Nodes (8): Catalogue JSON des nœuds disponibles, Commencer, Distribution NuGet, Documentation organisée, Maintenance documentaire, Modèle de confiance, Resolver, Vérification

### Community 20 - "VmTraceNode"
Cohesion: 0.14
Nodes (19): VmTraceNode et VmTraceInput, VmTraceChild, Node, VmTraceInput, VmTraceLiteral, Value, VmTraceNode, Error (+11 more)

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
Cohesion: 0.15
Nodes (18): attachSource(), errorShape(), formatSource(), isTrace(), logicalPath(), nearestLocation(), normalize(), addDiagnostic() (+10 more)

### Community 25 - "VmNodeDefinitionObject"
Cohesion: 0.13
Nodes (14): VmNodeDefinitionObject, Aliases, Category, Deprecated, Description, Evaluation, ExamplesJson, Inputs (+6 more)

### Community 26 - "workspace.js"
Cohesion: 0.05
Nodes (25): arrayEdit(), checkText(), createDraft(), child(), Draft, NodeRow, TourState, definition() (+17 more)

### Community 27 - "Compilation.Expression"
Cohesion: 0.11
Nodes (11): Validation statique et ValidateFragment, LocatedJson, File, Root, VmFragmentJson, VmJsonCompiler, ChildExpression, Compilation (+3 more)

### Community 28 - "system_runtime_compilerservices"
Cohesion: 0.05
Nodes (24): VMRuntime, ArrayConcatOpcode, ArrayLengthOpcode, ArrayPushOpcode, NewArrayOpcode, EqOpcode, GeOpcode, GtOpcode (+16 more)

### Community 29 - "editor.test.cjs"
Cohesion: 0.15
Nodes (11): assert, compiled, {createRequire}, editor(), fs, path, requireSource, source (+3 more)

### Community 30 - "VmValueSnapshot"
Cohesion: 0.20
Nodes (8): Inputs, Inputs, Literal, Output, VmValueSnapshotObject, Truncated, Type, Value

### Community 32 - "EGM — dérive de la documentation et du changelog"
Cohesion: 0.11
Nodes (18): AGENTS.md, CHANGELOG.md, docs/ARCHITECTURE.md, docs/CONTRIBUTING.md, docs/DIAGNOSTICS.md, docs/DISTRIBUTION.md, docs/EVENT_INSPECTION.md, docs/EXTENSIONS.md (+10 more)

### Community 33 - "VmNodeCompilationContext"
Cohesion: 0.24
Nodes (4): VmNodeCompilationContext, Definition, Parameters, Position

### Community 34 - "main.test.cjs"
Cohesion: 0.13
Nodes (13): { app, BrowserWindow, Menu, session, dialog, ipcMain }, files, inspections, path, root, assert, path, { pathToFileURL } (+5 more)

### Community 36 - "VmExplanation"
Cohesion: 0.13
Nodes (14): VmExplanation, FormatVersion, InspectionIdentity, IsFragment, MetadataHash, RegistryHash, RegistryVersion, RootPath (+6 more)

### Community 37 - "VmNodeInputDefinitionObject"
Cohesion: 0.15
Nodes (11): Nodes, VmNodeInputDefinitionObject, AcceptedTypes, DefaultValueJson, Description, HasDefault, MinItems, Name (+3 more)

### Community 38 - "RuleNode"
Cohesion: 0.30
Nodes (3): RuleNode, JsonPath, NodeId

### Community 39 - "Assembler"
Cohesion: 0.16
Nodes (10): Assembler, ArrayContainsOpcode, ArrayGetOpcode, ArrayRemoveAtOpcode, ArraySetOpcode, MakeArrayOpcode, JumpIfFalseOpcode, JumpIfTrueOpcode (+2 more)

### Community 40 - "Resolver.Core.csproj"
Cohesion: 0.13
Nodes (11): net10.0, Microsoft.NET.Sdk, netstandard2.0, Microsoft.NET.Sdk, Darkelle.Resolver.Core ([$(Version)]), Microsoft.CodeAnalysis.Analyzers (3.3.4), Microsoft.CodeAnalysis.CSharp (4.8.0), net10.0 (+3 more)

### Community 41 - "EditorComponent"
Cohesion: 0.06
Nodes (24): Compiler seulement onAttack depuis GDScript, Durée de vie et effets d'un événement, Démarrage C# complet, Intégrer Resolver dans un jeu, Projets et points d'entrée, Préparer un événement et inspecter son calcul, Utilisation depuis C# sans Godot, Validation statique d'un événement (+16 more)

### Community 42 - "VmNodeKind"
Cohesion: 0.12
Nodes (16): VmNodeKind, And, Array, Call, Callback, Constant, CustomCompiler, GetLocal (+8 more)

### Community 43 - "DynValue"
Cohesion: 0.10
Nodes (9): DynValue, IsArray, IsDict, IsNull, RefValue, Type, NegateOperator, UnaryOperator (+1 more)

### Community 44 - "F01 — Profil de projet et éditeur adapté au jeu"
Cohesion: 0.12
Nodes (17): Avantages, Compatibilité et impact pour les projets consommateurs, Critères d'acceptation proposés, Dépendances et étapes, Exemple 1 — Opération de dégâts du jeu, Exemple 2 — Variables selon l'événement, Exemple 3 — Inspection provenant d'une autre version, Exemples — trois au maximum (+9 more)

### Community 46 - "Audit du dépôt Resolver"
Cohesion: 0.25
Nodes (8): Audit du dépôt Resolver, Avis général, Documentation et maintenance : améliorations proportionnées, Limites de l’audit, Livraison et CI : appréciation, Méthode et périmètre, Ordre de travail recommandé, Vérifications réellement exécutées

### Community 47 - "ValidationTests.Register"
Cohesion: 0.11
Nodes (4): InspectionTests, Example, LocalVariableTests, ValidationTests

### Community 48 - "VmExecutionResultObject"
Cohesion: 0.15
Nodes (4): VmExecutionResultObject, Error, Success, Value

### Community 49 - "VmJsonObject"
Cohesion: 0.12
Nodes (14): Instantané de valeur et VmValueSnapshot, VmBytecodeInstructionContext, Inputs, InstructionIndex, Opcode, Operands, VmJsonObject, VmValueSnapshot (+6 more)

### Community 50 - "F02 — Atelier de scénarios et tests de régression"
Cohesion: 0.12
Nodes (17): Avantages, Compatibilité et impact pour les projets consommateurs, Critères d'acceptation proposés, Dépendances et étapes, Exemple 1 — Formule de dégâts, Exemple 2 — Branche et fonction simulée, Exemple 3 — Erreur attendue, Exemples — trois au maximum (+9 more)

### Community 51 - "VmSourceOriginObject"
Cohesion: 0.09
Nodes (21): SourceMap, SourceFile et Source.Path, Concordance vérifiée, Constats et corrections, Contrôles documentaires, How the existing system works, per this document, Périmètre et méthode, Reformulation du lecteur indépendant, Revue EGM — nomenclature et liens documentaires (+13 more)

### Community 52 - "Static fragment validation"
Cohesion: 0.33
Nodes (6): Alternatives and limits, Analysis and error handling, Changed files, Purpose and contract, Static fragment validation, Verification

### Community 53 - "F03 — Bibliothèque de sous-graphes paramétrés"
Cohesion: 0.12
Nodes (17): Avantages, Compatibilité et impact pour les projets consommateurs, Critères d'acceptation proposés, Dépendances et étapes, Exemple 1 — Calcul de dégâts partagé, Exemple 2 — Condition de disponibilité, Exemple 3 — Erreur dans une formule importée, Exemples — trois au maximum (+9 more)

### Community 54 - "F04 — Profilage des événements et consommation de la VM"
Cohesion: 0.12
Nodes (17): Avantages, Compatibilité et impact pour les projets consommateurs, Critères d'acceptation proposés, Dépendances et étapes, Exemple 1 — Boucle de recherche coûteuse, Exemple 2 — Régression après refonte d'une formule, Exemple 3 — Appel hôte lent, Exemples — trois au maximum (+9 more)

### Community 55 - "files.test.cjs"
Cohesion: 0.10
Nodes (15): createFileService(), atomicWrite(), openPath(), read(), scan(), ignored, path, { randomUUID, createHash } (+7 more)

### Community 56 - "IReadOnlyList"
Cohesion: 0.06
Nodes (25): A1 — P1 — Plusieurs méthodes Godot autorisées par défaut sont inutilisables, A2 — P2 — Le README étend trop la portée des limites de taille, A3 — P2 — Les capacités accordées aux objets Godot doivent être explicites, A4 — P2 avant publication publique — Licence et métadonnées à décider, A5 — P3 — La procédure de montée de version oublie le workflow, A6 — P3 — La vérification locale d’un paquet peut réutiliser une ancienne version, Constats à traiter, Constats et résolutions (+17 more)

### Community 58 - "VmExecutionResult"
Cohesion: 0.15
Nodes (13): Allocation et unité d’allocation VM, Bytecode, instruction, opcode et dispatch, Cache et invalidation, Compilation et exécution, Compilation et VmJsonCompiler, Concurrence, thread et synchronisation, Effet de bord, transaction, rollback et idempotence, Empreinte, hash et SHA-256 (+5 more)

### Community 59 - "F06 — Contrats typés pour les fonctions hôtes"
Cohesion: 0.12
Nodes (17): Avantages, Compatibilité et impact pour les projets consommateurs, Critères d'acceptation proposés, Dépendances et étapes, Exemple 1 — Nombre d'arguments incorrect, Exemple 2 — Fonction remplacée pendant le développement, Exemple 3 — Résultat de type inattendu, Exemples — trois au maximum (+9 more)

### Community 60 - "F07 — Bibliothèque de nœuds utilitaires"
Cohesion: 0.11
Nodes (18): Avantages, Compatibilité et impact pour les projets consommateurs, Critères d'acceptation proposés, Dépendances et étapes, Exemple 1 — Résistance facultative, Exemple 2 — Parcours d'une liste de cibles, Exemple 3 — Choix pondéré reproductible, Exemples — trois au maximum (+10 more)

### Community 61 - "VmNodeInputDefinition"
Cohesion: 0.15
Nodes (12): VmBuiltinNodes, LiteralTypes, VmNodeInputDefinition, AcceptedTypes, DefaultValue, Description, HasDefault, MinItems (+4 more)

### Community 63 - "VmCompiledScriptObject"
Cohesion: 0.14
Nodes (10): VmCompiledScriptObject, Id, InstructionCount, IsFragment, MetadataHash, RegistryHash, RegistryVersion, RootPath (+2 more)

### Community 65 - "ConsoleLogSystem"
Cohesion: 0.21
Nodes (4): ILogSystem, ConsoleLogSystem, LogManager, Current

### Community 66 - "ScriptVector2"
Cohesion: 0.05
Nodes (7): ValueUnion, ScriptColor, ScriptVector2, ScriptVector2I, ScriptVector3, ScriptVector3I, GodotScriptConversions

### Community 67 - "compilerOptions"
Cohesion: 0.12
Nodes (16): angularCompilerOptions, strictInjectionParameters, strictTemplates, compilerOptions, esModuleInterop, experimentalDecorators, lib, module (+8 more)

### Community 68 - "VmExplanationObject"
Cohesion: 0.13
Nodes (13): Explanation, VmExplanationObject, FormatVersion, IsFragment, MetadataHash, RegistryHash, RegistryVersion, RootPath (+5 more)

### Community 69 - "F08 — Analyse statique des valeurs et du flux"
Cohesion: 0.12
Nodes (17): Avantages, Compatibilité et impact pour les projets consommateurs, Critères d'acceptation proposés, Dépendances et étapes, Exemple 1 — Diviseur constant nul, Exemple 2 — Locale affectée dans une seule branche, Exemple 3 — Corps certainement ignoré, Exemples — trois au maximum (+9 more)

### Community 70 - "Resolver.Godot.Smoke.csproj"
Cohesion: 0.50
Nodes (3): Darkelle.Resolver.Godot ([$(Version)]), net10.0, Godot.NET.Sdk/4.7.2

### Community 74 - "VmRuntimeFault"
Cohesion: 0.20
Nodes (3): VmRuntimeFault, Code, Detail

### Community 75 - "app.component.ts"
Cohesion: 0.13
Nodes (12): Comparison, ComparisonRow, DiagnosticComparison, DiagnosticComparisonRow, DiagnosticError, Inspection, Selection, SourceIndex (+4 more)

### Community 76 - "F09 — Plans d'actions et effets différés"
Cohesion: 0.12
Nodes (17): Avantages, Compatibilité et impact pour les projets consommateurs, Critères d'acceptation proposés, Dépendances et étapes, Exemple 1 — Prévisualiser une action de combat, Exemple 2 — Cible devenue invalide, Exemple 3 — Application partiellement échouée, Exemples — trois au maximum (+9 more)

### Community 77 - "VmCompilationError"
Cohesion: 0.18
Nodes (9): VmFragmentValidator, DiagnosticLimit, VmCompilationError, Kind, VmCompileFault, Error, VmJsonSyntaxError, VmMissingFieldError (+1 more)

### Community 78 - "F10 — Diagnostic de compatibilité et migration assistée des mods"
Cohesion: 0.12
Nodes (17): Avantages, Compatibilité et impact pour les projets consommateurs, Critères d'acceptation proposés, Dépendances et étapes, Exemple 1 — Paramètre renommé, Exemple 2 — Variable supprimée sans remplacement évident, Exemple 3 — Fichier modifié après le diagnostic, Exemples — trois au maximum (+9 more)

### Community 79 - "Catalogue et extensions du jeu"
Cohesion: 0.25
Nodes (8): Ajouter un nœud de contrôle de flux en C#, Ajouter un nœud depuis GDScript, Ajouter un nœud en C#, Catalogue et extensions du jeu, Catalogue JSON des nœuds disponibles, Contrat du catalogue, format_version = 1, Objets Godot et fonctions C#/Lua, Registre, cache et explication

### Community 80 - "build"
Cohesion: 0.14
Nodes (14): build, appId, asar, directories, electronDist, files, portable, productName (+6 more)

### Community 82 - "VmNodeCatalogObject"
Cohesion: 0.22
Nodes (6): VmNodeCatalogObject, FormatVersion, LiteralTypes, RegistryHash, RegistryVersion, ValueTypes

### Community 83 - "VariadicInputAttribute"
Cohesion: 0.12
Nodes (12): VM.RuleNodeSystem, ExposedToVM, RuleNodeTypeAttribute, Description, Example, TypeName, VariadicInputAttribute, AcceptedTypes (+4 more)

### Community 84 - "Findings and resolution"
Cohesion: 0.12
Nodes (15): desktop-1-1: Save as could create files that the editor could not reopen, editor-1-1: Rejected JSON input could remain visible while Save wrote old text, editor-3-1: Duplicate keys could redirect a visual edit into shadowed JSON, editor-4-1: Variadic inputs bypassed the bounded node outline, EGM review: tabbed workspace, node editor and native files, Existing work and archives, Findings and resolution, Review rounds (+7 more)

### Community 86 - "Langage et données"
Cohesion: 0.11
Nodes (18): Alias et nom canonique, C# et Lua, Collection, tableau, dictionnaire et scalaire, Constante et littéral, eager, court-circuit et contrôle de flux, Entrées, paramètres et sortie, Fragment, événement et expression, Godot, GDScript et res:// (+10 more)

### Community 87 - "VmNodeRegistry"
Cohesion: 0.24
Nodes (3): VmNodeRegistration, VmNodeRegistry, VmNodeRegistrySnapshot

### Community 88 - "RefCounted"
Cohesion: 0.11
Nodes (16): VmCompilationMetadataObject, RootPath, ScriptId, SourceFile, SourceMap, Tags, VmContextSchemaObject, ResultTypes (+8 more)

### Community 90 - "VmErrorObject.Wrap"
Cohesion: 0.12
Nodes (20): VmCompilationErrorObject, Error, VmDivisionByZeroErrorObject, VmExecutionErrorObject, VmHostCallErrorObject, Method, VmJsonSyntaxErrorObject, VmMissingFieldErrorObject (+12 more)

### Community 91 - "Program"
Cohesion: 0.08
Nodes (20): VmNodeCallBinding, Program, Constants, Count, NodeBindings, Nodes, OpcodeList, Sources (+12 more)

### Community 92 - "VmNodeParameterDefinition"
Cohesion: 0.11
Nodes (17): VmLiteralTypeDefinition, Components, Description, Tag, VmNodeParameterDefinition, AcceptedTypes, DefaultValue, Description (+9 more)

### Community 93 - "Contribuer et vérifier une modification"
Cohesion: 0.33
Nodes (6): Contribuer et vérifier une modification, Régénérer les contrats et exemples, Terminer un lot documentaire ou de code, Vérifier l'adaptateur Godot, Vérifier l'Inspector, Vérifier les sources

### Community 94 - "Distribution, installation et mise à jour"
Cohesion: 0.33
Nodes (6): Construire et contrôler les paquets locaux, Distribution, installation et mise à jour, Installer dans un projet consommateur, Mettre à jour un jeu existant, Paquets et prérequis, Publier une version

### Community 95 - "model.test.cjs"
Cohesion: 0.12
Nodes (11): assert, fs, html, path, root, test, assert, examples (+3 more)

### Community 96 - "F11 — Nœud de mémoïsation `memoize`"
Cohesion: 0.11
Nodes (18): Branche facultative, Compatibilité et impact pour les projets consommateurs, Conserver les combinaisons les plus fréquentes, Critères d’acceptation proposés, Dépendances et étapes, Entrée fréquente au milieu de valeurs uniques, Exemples, F11 — Nœud de mémoïsation `memoize` (+10 more)

### Community 97 - "VmNodeArguments"
Cohesion: 0.18
Nodes (8): RegisterNode, IVmJsonNode et VmNodeArguments, IVmJsonNode, Definition, VmNodeArguments, Inputs, Parameters, AddPercentNode, Definition

### Community 98 - "VmCompilationMetadata"
Cohesion: 0.09
Nodes (24): Préparation et VmPreparationResult, VmCompilationMetadata, EffectiveId, RootPath, ScriptId, SourceFile, SourceMap, Tags (+16 more)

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

### Community 103 - "Event inspection: completion and EGM validation"
Cohesion: 0.18
Nodes (9): docs/EVENT_INSPECTION.md, EGM implementation drift report, README.md — Préparer un événement et inspecter son calcul, Angular and desktop completion verification, Event inspection: completion and EGM validation, Executed verification, Findings and repairs, Review execution (+1 more)

### Community 104 - "VmValueCastException"
Cohesion: 0.29
Nodes (3): VmValueCastException, ActualType, ExpectedType

### Community 105 - "inspection-exchange.test.cjs"
Cohesion: 0.14
Nodes (14): createInspectionExchange(), receive(), fs, path, readCapture(), sameEntry(), { setTimeout: delay }, statsOptions (+6 more)

### Community 106 - "Event preparation and local inspection"
Cohesion: 0.25
Nodes (8): Alternatives, Angular application and desktop launch, Core contract, Event preparation and local inspection, Files and validation, Inspection document, version 1, Receive an inspection from the game, User workflow

### Community 108 - "Revue EGM — grandes fonctionnalités proposées"
Cohesion: 0.29
Nodes (7): Constats et corrections, Contrôles mécaniques et limites, Méthode et état des relectures, Périmètre, Revue EGM — grandes fonctionnalités proposées, Résultat, Vérification de l'existant

### Community 109 - "VmNodeSyntax"
Cohesion: 0.15
Nodes (13): VmNodeSyntax, AllowDirectInputs, AllowParametersInInputContainer, AllowUnknownFields, CanonicalParameterPlacement, FieldNamesCaseSensitive, InputContainer, InputOrder (+5 more)

### Community 110 - "inspection-exchange-ui.test.cjs"
Cohesion: 0.14
Nodes (12): assert, bridge, component(), { createRequire }, fs, loadApp, loadEditor, loadPresenter (+4 more)

### Community 111 - "VmJsonInstructionContext"
Cohesion: 0.33
Nodes (4): JsonInstruction, VmJsonInstructionObject, Operation, Path

### Community 112 - "Distribution et travail sur le dépôt"
Cohesion: 0.14
Nodes (14): API et contrat, Artefact généré, export et catalogue intégré, Build, restauration, MSBuild et packaging, CI, régression, smoke et headless, Distribution et travail sur le dépôt, Drift, dérive documentaire et findings, EGM, Elephant et Goldfish, graphify, AST et graphe de connaissances (+6 more)

### Community 113 - "Architecture et contribution"
Cohesion: 0.25
Nodes (8): Architecture et contribution, Frontières, Où intervenir, Valider une modification, Événement et outillage, Legacy et RuleNodeProcessor, Architecture : ce qui fonctionne bien, RuleNodeProcessor

### Community 114 - "VmExecutionResult"
Cohesion: 0.22
Nodes (7): Invocation, Execute et VmExecutionResult, VmExecutionResult, Error, Explanation, Success, Value, ValueSnapshot

### Community 115 - "Validation et diagnostic"
Cohesion: 0.18
Nodes (11): Explain, explication et trace, Inférence, union de types et analyse conservatrice, JSON Pointer, RootPath et chemin logique, Métadonnées / metadata, Occurrence, node_id et execution_id, Provenance, métadonnées et VmCompilationMetadata, Schéma de contexte et VmContextSchema, source_hash, metadata_hash et identité d’inspection (+3 more)

### Community 116 - "app.component.ts"
Cohesion: 0.11
Nodes (10): @angular/core, @angular/forms, @angular/core@22.3.0, @angular/forms@22.3.0, ExchangeResult, ExchangeState, InspectionExchange, NativeFile (+2 more)

### Community 117 - "Inspector et interface"
Cohesion: 0.18
Nodes (11): Angular, Electron, renderer et preload bridge, Before / After, baseline et Unknown, DOM, CSP et loopback, format_version, Inspection, bundle et ExportInspectionJson, Inspector et interface, Nomenclature de Resolver, Repères de lecture (+3 more)

### Community 118 - "Q: Quelles fonctionnalités ajouter à Resolver ?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Quelles fonctionnalités ajouter à Resolver ?, Source Nodes

### Community 119 - "Termes des propositions"
Cohesion: 0.18
Nodes (11): Compatibilité, migration et dry-run, Effets différés, intention et plan d’actions, Liaison locale, appariement et rechargement assisté, Lint, analyse de flux et interprétation abstraite, Nœuds utilitaires et déterminisme, Profil de projet, Profilage, instrumentation et coût inclusif, Runner, scénario, fixture et mock (+3 more)

### Community 120 - "VMRuntime.Logging"
Cohesion: 0.16
Nodes (6): VMRuntime.Logging, Initializer, GodotPrintSystem, IPrintSystem, PrintManager, Current

### Community 121 - "Documentation de Resolver"
Cohesion: 0.40
Nodes (5): Documentation de Resolver, Fonctionnalités envisagées, Guides et contrats, Parcours pour un projet consommateur, État actuel et historique

### Community 122 - "VmNodeParameterDefinitionObject"
Cohesion: 0.15
Nodes (10): NodeDefinitionJson, VmNodeParameterDefinitionObject, AcceptedTypes, DefaultValueJson, Description, EnumValues, HasDefault, MinLength (+2 more)

### Community 123 - "serve.cjs"
Cohesion: 0.20
Nodes (8): files, fs, http, path, port, root, server, types

### Community 124 - "reviews/README.md"
Cohesion: 0.16
Nodes (8): Documentation and consumer changelog — required for every commit, graphify, Review reports, Relectures indépendantes, Revue EGM — F05, réception locale d'une inspection, Résolution des constats, Vérifications effectuées, Résultats des revues

### Community 125 - "Grandes fonctionnalités envisagées pour Resolver"
Cohesion: 0.50
Nodes (4): Fiches, Grandes fonctionnalités envisagées pour Resolver, Lire et faire évoluer une fiche, Ordre de travail proposé et dépendances

### Community 127 - "VmNodeOutputDefinition"
Cohesion: 0.20
Nodes (8): VmNodeOutputDefinition, Description, Inference, Types, VmNodeOutputDefinitionObject, Description, Inference, Types

### Community 128 - "comparison.js"
Cohesion: 0.31
Nodes (6): compare(), coverage(), diagnosticChanges(), equal(), index(), parameters()

### Community 129 - "comparison.test.cjs"
Cohesion: 0.31
Nodes (8): assert, attack(), example(), issue(), preparedDocument(), runtimeFailure(), test, validationDocument()

### Community 130 - "EGM local variable review"
Cohesion: 0.25
Nodes (7): EGM local variable review, Findings and resolution, JSON and validation check, Limits, Method and target, Runtime check, Verification

### Community 131 - "RuleNodeMeta"
Cohesion: 0.13
Nodes (15): FieldMeta, AcceptedTypes, AllowedValues, DefaultValue, Description, Name, Required, SkipAutoValidation (+7 more)

### Community 132 - "Extensions et objets du jeu"
Cohesion: 0.11
Nodes (18): Callback, Callable et délégué, Capacité, liste d’autorisation et confinement, Catalogue, VmNodeCatalog et VmNodeDefinition, ExposedMethodRegistry, Extensions et objets du jeu, Façade, adaptateur et wrapper, Hôte, objet hôte et IVmHostObjects, RegisterFunction et fonction hôte nommée (+10 more)

### Community 133 - "VmError"
Cohesion: 0.25
Nodes (7): VmError, Code, Kind, Message, Source, CollectingLogger, Errors

### Community 135 - "ValidationContext"
Cohesion: 0.43
Nodes (4): ValidationContext, Errors, HasErrors, ValidationError

### Community 136 - "Revue EGM — nœuds utilitaires, analyse, effets différés et migration"
Cohesion: 0.33
Nodes (6): Constat et résolution, Contrôles effectués par l'agent principal, Méthode et lectures effectives, Périmètre, Revue EGM — nœuds utilitaires, analyse, effets différés et migration, Résultat

### Community 137 - "IVmJsonNodeCompiler"
Cohesion: 0.29
Nodes (5): RegisterCompilerNode et IVmJsonNodeCompiler, IVmJsonNodeCompiler, Definition, WhenNode, Definition

### Community 138 - "Diagnostics, traces et provenance"
Cohesion: 0.40
Nodes (5): Diagnostics, traces et provenance, Erreurs typées, Explication et visualiseur existant, Export du programme et correspondance source, Métadonnées et provenance après fusion

### Community 139 - "Corrections de l’audit et vérification EGM"
Cohesion: 0.33
Nodes (6): Améliorations différées, Corrections, Corrections de l’audit et vérification EGM, Revue indépendante après corrections, Résultat, Validations exécutées

### Community 140 - "EGM review: static fragment validation"
Cohesion: 0.33
Nodes (5): EGM review: static fragment validation, Executed verification, Findings and resolution, Remaining limits, Round status

### Community 141 - "Frame"
Cohesion: 0.33
Nodes (5): Frame, Info, StackBase, Trace, Values

### Community 143 - "value"
Cohesion: 1.00
Nodes (3): locatedSource(), string(), value()

### Community 144 - "StaticFieldAttribute"
Cohesion: 0.25
Nodes (7): StaticFieldAttribute, AllowedValues, DefaultValue, Description, Name, Required, SkipAutoValidation

### Community 145 - "VmBytecodeInstructionObject"
Cohesion: 0.29
Nodes (5): VmBytecodeInstructionObject, InstructionIndex, Opcode, Operands, BytecodeInstruction

### Community 146 - "InputFieldAttribute"
Cohesion: 0.29
Nodes (6): InputFieldAttribute, AcceptedTypes, Description, Name, Required, SkipAutoValidation

### Community 147 - "Non publié"
Cohesion: 0.33
Nodes (6): Ajouts, Changelog de Resolver, Documentation, Fonctionnalités présentes dans le socle actuel, Non publié, Repères de compatibilité pour l'adoption

### Community 149 - "JSON accepté"
Cohesion: 0.50
Nodes (4): JSON accepté, Langage JSON et types, Opérations intégrées, Variables locales à une exécution

## Knowledge Gaps
- **459 isolated node(s):** `ActualType`, `ExpectedType`, `AllowDirectInputs`, `AllowParametersInInputContainer`, `AllowUnknownFields` (+454 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1222 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **25 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `VMRuntime` connect `system_runtime_compilerservices` to `IOpcode`, `system_collections_generic`, `VmNodeCompilationContext`, `OpcodeId`, `DefaultExposedMethods.cs`, `ValueType`, `ScriptVector2`, `docs/README.md`, `Assembler`, `DynValue`, `ConversionTable`, `ValidationTests.Register`, `Type`, `VmNodeArguments.cs`, `ExecuteInstructionGenerator.cs`, `VMRuntime.Logging`, `system_text_json`, `OpcodeAttribute`?**
  _High betweenness centrality (0.135) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `DynValue` (e.g. with `DynValue et types VM` and `Points recoupés avec l'existant`) actually correct?**
  _`DynValue` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `ActualType`, `ExpectedType`, `AllowDirectInputs` to the rest of the system?**
  _459 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `IOpcode` be split into smaller, more focused modules?**
  _Cohesion score 0.09359605911330049 - nodes in this community are weakly interconnected._
- **Why does `VM` connect `VM` to `VM.Execute`, `RuleNodeProcessor.ProcessJson`, `VmJsonObject`, `Frame`, `VmEngineNode.RegisterNode`, `VmExecutionOptions`, `CompiledScript`, `VmExplanation`, `Assembler`, `DynValue`, `ValidationTests.Register`, `VmExecutionResultObject`, `VmJsonObject`, `IReadOnlyList`, `DynValue`, `docs/README.md`, `VmRuntimeFault`, `Program`, `VmValueCastException`?**
  _High betweenness centrality (0.125) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `VM` (e.g. with `Points recoupés avec l'existant` and `VmEngine.Execute()`) actually correct?**
  _`VM` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `OpcodeId` be split into smaller, more focused modules?**
  _Cohesion score 0.038461538461538464 - nodes in this community are weakly interconnected._