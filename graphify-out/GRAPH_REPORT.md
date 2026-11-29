# Graph Report - Resolver  (2026-11-29)

## Corpus Check
- 245 files · ~130,102 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 57 file(s) not represented in the graph (top: .uid 47, (none) 5, .props 2)

## Summary
- 2749 nodes · 5799 edges · 152 communities (133 shown, 19 thin omitted)
- Extraction: 87% EXTRACTED · 13% INFERRED · 0% AMBIGUOUS · INFERRED: 763 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2d7ca3da`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- IOpcode
- system_collections_generic
- VM
- OpcodeId
- ValueType
- VmSourceLocation
- RuleNodeProcessor.ProcessJson
- VmJsonObject
- publish
- ConversionTable.ConversionTable
- options
- Type
- VmCompilationResult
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
- workspace.d.ts
- VmFragmentJson.Serialize
- system_runtime_compilerservices
- editor.test.cjs
- VmValueSnapshot
- AppComponent
- EGM — dérive de la documentation et du changelog
- VmNodeCompilationContext
- main.test.cjs
- workspace.js
- VmExplanation
- RuleNode
- Assembler
- Resolver.Core.csproj
- EditorComponent
- VmNodeKind
- Func
- F01 — Profil de projet et éditeur adapté au jeu
- DefaultExposedMethods.RegisterDefaults
- Audit du dépôt Resolver
- ValidationTests.Register
- VmExecutionResultObject
- Selection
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
- IReadOnlyList
- Type
- VmCompiledScriptObject
- VmCompilationMetadataObject
- EGM review: static fragment validation
- ScriptVector2
- compilerOptions
- VmExplanationObject
- F08 — Analyse statique des valeurs et du flux
- Resolver.Godot.Smoke.csproj
- Frame
- VM.InvokeHost
- app.component.ts
- F09 — Plans d'actions et effets différés
- VmCompilationError
- F10 — Diagnostic de compatibilité et migration assistée des mods
- Catalogue et extensions du jeu
- build
- Resolver.csproj
- VmNodeCatalogObject
- StaticFieldAttribute
- Findings and resolution
- Langage et données
- Revue EGM — documentation organisée et changelog consommateur
- RefCounted
- system_text_json
- VmErrorObject.Wrap
- Program
- ObjectGetOpcode.Execute
- Contribuer et vérifier une modification
- ObjectSetOpcode.Execute
- model.test.cjs
- F11 — Nœud de mémoïsation `memoize`
- value
- VmCompilationMetadata
- Maintenance de la documentation et du changelog
- Findings and resolution
- Findings and resolution
- scripts
- reviews/README.md
- engines
- inspection-exchange.test.cjs
- Event preparation and local inspection
- Revue EGM — grandes fonctionnalités proposées
- VmNodeSyntax
- inspection-exchange-ui.test.cjs
- VmJsonInstructionContext
- Distribution et travail sur le dépôt
- dependencies
- Validation et diagnostic
- editor.component.ts
- Inspector et interface
- Q: Quelles fonctionnalités ajouter à Resolver ?
- Termes des propositions
- Documentation de Resolver
- RefCounted
- serve.cjs
- README.md
- Grandes fonctionnalités envisagées pour Resolver
- OpcodeAttribute
- comparison.js
- comparison.test.cjs
- EGM local variable review
- RuleNodeMeta
- VmError
- ValidationContext
- Revue EGM — nœuds utilitaires, analyse, effets différés et migration
- Diagnostics, traces et provenance
- Exécution, cache et limites
- VariadicInputAttribute
- F12 — Interface de l'Atelier Resolver
- F13 — Ouverture et lecture des documents
- F14 — Création guidée de documents
- InputFieldAttribute
- F15 — Modification et conservation des brouillons
- FileBridge
- JSON accepté
- F16 — Catalogue et accès contextuel aux outils
- Accueil par actions
- Document au centre
- Explorateur de projet
- get
- visit
- electron
- visit

## God Nodes (most connected - your core abstractions)
1. `DynValue` - 130 edges
2. `VM` - 92 edges
3. `VMRuntime` - 91 edges
4. `EditorComponent` - 60 edges
5. `OpcodeId` - 59 edges
6. `ValueType` - 54 edges
7. `IOpcode` - 52 edges
8. `AppComponent` - 45 edges
9. `CompiledScript` - 43 edges
10. `VmEngine` - 42 edges

## Surprising Connections (you probably didn't know these)
- `Métadonnées / metadata` --references--> `VmCompilationMetadata`  [INFERRED]
  docs/NOMENCLATURE.md → src/central/compiler/VmCompilationMetadata.cs
- `Provenance, métadonnées et VmCompilationMetadata` --references--> `VmCompilationMetadata`  [INFERRED]
  docs/NOMENCLATURE.md → src/central/compiler/VmCompilationMetadata.cs
- `Compilation et VmJsonCompiler` --references--> `VmJsonCompiler`  [INFERRED]
  docs/NOMENCLATURE.md → src/central/compiler/VmJsonCompiler.cs
- `Budgets par défaut` --references--> `VmExecutionOptions`  [INFERRED]
  docs/RUNTIME.md → src/central/runtime/VmContracts.cs
- `NuGet, paquet, DLL et assembly` --references--> `VmEngine`  [INFERRED]
  docs/NOMENCLATURE.md → src/central/runtime/VmEngine.cs

## Import Cycles
- None detected.

## Communities (152 total, 19 thin omitted)

### Community 0 - "IOpcode"
Cohesion: 0.10
Nodes (17): IOpcode, AssertBoolOpcode, AssertNodeInputOpcode, CallFunctionOpcode, EnterNodeOpcode, ExitNodeOpcode, InvokeNodeOpcode, LoadLocalOpcode (+9 more)

### Community 2 - "VM"
Cohesion: 0.13
Nodes (6): Stack, VM, Host, VmValueCastException, ActualType, ExpectedType

### Community 3 - "OpcodeId"
Cohesion: 0.04
Nodes (51): OpcodeId, Add, ArrayConcat, ArrayContains, ArrayGet, ArrayLength, ArrayPush, ArrayRemoveAt (+43 more)

### Community 4 - "ValueType"
Cohesion: 0.06
Nodes (27): EqualOperator, NotEqualOperator, GreaterOrEqualOperator, GreaterThanOperator, LessOrEqualOperator, LessThanOperator, AdditionOperator, ModuloOperator (+19 more)

### Community 5 - "VmSourceLocation"
Cohesion: 0.13
Nodes (12): VmErrorObject, Code, Kind, Message, Source, VmSourceLocationObject, ByteColumn, File (+4 more)

### Community 6 - "RuleNodeProcessor.ProcessJson"
Cohesion: 0.24
Nodes (7): Où intervenir, Legacy et RuleNodeProcessor, Architecture : ce qui fonctionne bien, RuleParseException, RuleNodeProcessor, VmCompilationException, Error

### Community 7 - "VmJsonObject"
Cohesion: 0.09
Nodes (25): Diagnostic, VmError et INVALID_ARGUMENT, Invocation, Execute et VmExecutionResult, VmBytecodeInstructionContext, Inputs, InstructionIndex, Opcode, Operands, VmDivisionByZeroError (+17 more)

### Community 9 - "publish"
Cohesion: 0.06
Nodes (36): ELECTRON_SKIP_BINARY_DOWNLOAD, NUGET_API_KEY, jobs, package, publish, name, on, pull_request (+28 more)

### Community 10 - "ConversionTable.ConversionTable"
Cohesion: 0.11
Nodes (7): Conversion, cast et promotion numérique, ConversionTable, ValueConverterFn, DivisionOperator, MultiplicationOperator, SubtractionOperator, ScriptColor

### Community 11 - "options"
Cohesion: 0.06
Nodes (34): build, serve, builder, configurations, defaultConfiguration, options, cli, analytics (+26 more)

### Community 13 - "Type"
Cohesion: 0.20
Nodes (5): VmJson, ErrorConverter, ErrorConverterFactory, TraceConverterFactory, TraceInputConverter

### Community 14 - "VmCompilationResult"
Cohesion: 0.11
Nodes (6): VmJsonCompiler, ChildExpression, VmCompilationResult, Error, Script, Success

### Community 15 - "VmExecutionOptions"
Cohesion: 0.25
Nodes (8): Budget, plafond et VmExecutionOptions, VmExecutionOptions, Explain, MaxAllocatedValues, MaxCollectionItems, MaxInstructions, MaxStringLength, MaxTraceSteps

### Community 16 - "VmEngineNode"
Cohesion: 0.25
Nodes (3): VmCompilationResultObject, Success, GodotVmLogger

### Community 17 - "ExecuteInstructionGenerator"
Cohesion: 0.14
Nodes (3): ExecuteInstructionGenerator, OpcodeTypeReceiver, CandidateTypes

### Community 18 - "package.json"
Cohesion: 0.13
Nodes (18): @angular/build, @angular/cli, @angular/compiler-cli, electron-builder, typescript, author, description, devDependencies (+10 more)

### Community 19 - "Resolver"
Cohesion: 0.25
Nodes (8): Catalogue JSON des nœuds disponibles, Commencer, Distribution NuGet, Documentation organisée, Maintenance documentaire, Modèle de confiance, Resolver, Vérification

### Community 20 - "VmTraceNode"
Cohesion: 0.14
Nodes (19): VmTraceNode et VmTraceInput, VmTraceChild, Node, VmTraceInput, VmTraceLiteral, Value, VmTraceNode, Error (+11 more)

### Community 21 - "VmNodeDefinition"
Cohesion: 0.06
Nodes (37): Callback, Callable et délégué, Capacité, liste d’autorisation et confinement, Catalogue, VmNodeCatalog et VmNodeDefinition, ExposedMethodRegistry, Extensions et objets du jeu, Façade, adaptateur et wrapper, Hôte, objet hôte et IVmHostObjects, RegisterCompilerNode et IVmJsonNodeCompiler (+29 more)

### Community 22 - "VmTraceNodeObject"
Cohesion: 0.13
Nodes (13): Tree, VmTraceInputObject, Kind, Node, Occurrences, VmTraceNodeObject, ExecutionId, Inputs (+5 more)

### Community 23 - "CompiledScript"
Cohesion: 0.07
Nodes (28): Ajouts, Changelog de Resolver, Documentation, Fonctionnalités présentes dans le socle actuel, Non publié, Repères de compatibilité pour l'adoption, Architecture et contribution, Frontières (+20 more)

### Community 24 - "model.js"
Cohesion: 0.15
Nodes (18): attachSource(), errorShape(), formatSource(), isTrace(), logicalPath(), nearestLocation(), normalize(), addDiagnostic() (+10 more)

### Community 25 - "VmNodeDefinitionObject"
Cohesion: 0.08
Nodes (20): VmNodeRegistrationResult, Error, Success, VmNodeDefinitionObject, Aliases, Category, Deprecated, Description (+12 more)

### Community 26 - "workspace.d.ts"
Cohesion: 0.07
Nodes (3): Draft, NodeRow, TourState

### Community 28 - "system_runtime_compilerservices"
Cohesion: 0.04
Nodes (23): ArrayConcatOpcode, ArrayLengthOpcode, ArrayPushOpcode, NewArrayOpcode, EqOpcode, GeOpcode, GtOpcode, InRangeOpcode (+15 more)

### Community 29 - "editor.test.cjs"
Cohesion: 0.14
Nodes (11): assert, compiled, {createRequire}, editor(), fs, path, requireSource, source (+3 more)

### Community 30 - "VmValueSnapshot"
Cohesion: 0.13
Nodes (13): Instantané de valeur et VmValueSnapshot, VmValueSnapshot, Truncated, Type, Value, Inputs, Inputs, Literal (+5 more)

### Community 32 - "EGM — dérive de la documentation et du changelog"
Cohesion: 0.11
Nodes (18): AGENTS.md, CHANGELOG.md, docs/ARCHITECTURE.md, docs/CONTRIBUTING.md, docs/DIAGNOSTICS.md, docs/DISTRIBUTION.md, docs/EVENT_INSPECTION.md, docs/EXTENSIONS.md (+10 more)

### Community 33 - "VmNodeCompilationContext"
Cohesion: 0.23
Nodes (4): VmNodeCompilationContext, Definition, Parameters, Position

### Community 34 - "main.test.cjs"
Cohesion: 0.13
Nodes (13): { app, BrowserWindow, Menu, session, dialog, ipcMain }, files, inspections, path, root, assert, path, { pathToFileURL } (+5 more)

### Community 35 - "workspace.js"
Cohesion: 0.17
Nodes (8): checkText(), createDraft(), edit(), fileName(), history(), parse(), redo(), undo()

### Community 36 - "VmExplanation"
Cohesion: 0.13
Nodes (14): VmExplanation, FormatVersion, InspectionIdentity, IsFragment, MetadataHash, RegistryHash, RegistryVersion, RootPath (+6 more)

### Community 38 - "RuleNode"
Cohesion: 0.31
Nodes (3): RuleNode, JsonPath, NodeId

### Community 39 - "Assembler"
Cohesion: 0.15
Nodes (10): Assembler, ArrayContainsOpcode, ArrayGetOpcode, ArrayRemoveAtOpcode, ArraySetOpcode, MakeArrayOpcode, JumpIfFalseOpcode, JumpIfTrueOpcode (+2 more)

### Community 40 - "Resolver.Core.csproj"
Cohesion: 0.13
Nodes (11): net10.0, Microsoft.NET.Sdk, netstandard2.0, Microsoft.NET.Sdk, Darkelle.Resolver.Core ([$(Version)]), Microsoft.CodeAnalysis.Analyzers (3.3.4), Microsoft.CodeAnalysis.CSharp (4.8.0), net10.0 (+3 more)

### Community 41 - "EditorComponent"
Cohesion: 0.05
Nodes (24): Compiler seulement onAttack depuis GDScript, Durée de vie et effets d'un événement, Démarrage C# complet, Intégrer Resolver dans un jeu, Projets et points d'entrée, Préparer un événement et inspecter son calcul, Utilisation depuis C# sans Godot, Validation statique d'un événement (+16 more)

### Community 42 - "VmNodeKind"
Cohesion: 0.12
Nodes (16): VmNodeKind, And, Array, Call, Callback, Constant, CustomCompiler, GetLocal (+8 more)

### Community 43 - "Func"
Cohesion: 0.20
Nodes (5): RuleNodeFactory, RuleNodeTypeAttribute, Description, Example, TypeName

### Community 44 - "F01 — Profil de projet et éditeur adapté au jeu"
Cohesion: 0.12
Nodes (17): Avantages, Compatibilité et impact pour les projets consommateurs, Critères d'acceptation proposés, Dépendances et étapes, Exemple 1 — Opération de dégâts du jeu, Exemple 2 — Variables selon l'événement, Exemple 3 — Inspection provenant d'une autre version, Exemples — trois au maximum (+9 more)

### Community 46 - "Audit du dépôt Resolver"
Cohesion: 0.13
Nodes (15): A1 — P1 — Plusieurs méthodes Godot autorisées par défaut sont inutilisables, A2 — P2 — Le README étend trop la portée des limites de taille, A3 — P2 — Les capacités accordées aux objets Godot doivent être explicites, A4 — P2 avant publication publique — Licence et métadonnées à décider, A5 — P3 — La procédure de montée de version oublie le workflow, A6 — P3 — La vérification locale d’un paquet peut réutiliser une ancienne version, Audit du dépôt Resolver, Avis général (+7 more)

### Community 47 - "ValidationTests.Register"
Cohesion: 0.14
Nodes (6): VmEngine, Nodes, InspectionTests, Example, LocalVariableTests, ValidationTests

### Community 48 - "VmExecutionResultObject"
Cohesion: 0.11
Nodes (10): VmExecutionOptionsObject, Explain, MaxAllocatedValues, MaxCollectionItems, MaxInstructions, MaxStringLength, MaxTraceSteps, VmExecutionResultObject (+2 more)

### Community 49 - "Selection"
Cohesion: 0.24
Nodes (5): Comparison, ComparisonRow, DiagnosticComparison, DiagnosticComparisonRow, Selection

### Community 50 - "F02 — Atelier de scénarios et tests de régression"
Cohesion: 0.12
Nodes (17): Avantages, Compatibilité et impact pour les projets consommateurs, Critères d'acceptation proposés, Dépendances et étapes, Exemple 1 — Formule de dégâts, Exemple 2 — Branche et fonction simulée, Exemple 3 — Erreur attendue, Exemples — trois au maximum (+9 more)

### Community 51 - "VmSourceOriginObject"
Cohesion: 0.11
Nodes (15): SourceMap, SourceFile et Source.Path, Concordance vérifiée, Constats et corrections, Contrôles documentaires, How the existing system works, per this document, Périmètre et méthode, Reformulation du lecteur indépendant, Revue EGM — nomenclature et liens documentaires (+7 more)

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
Cohesion: 0.09
Nodes (14): createFileService(), atomicWrite(), openPath(), read(), scan(), path, { randomUUID, createHash }, systemFs (+6 more)

### Community 56 - "IReadOnlyList"
Cohesion: 0.09
Nodes (12): Constats et résolutions, Points recoupés avec l'existant, Contrat du cœur et adaptateur choisi par le jeu, Dossier d'échange de l'Inspector, Limites et code de confiance, Règle pour le projet consommateur, Sécurité et pouvoirs des scripts, IVmHostObjects (+4 more)

### Community 57 - "DynValue"
Cohesion: 0.10
Nodes (10): DynValue et types VM, VmNodeArguments, Inputs, Parameters, DynValue, IsArray, IsDict, IsNull (+2 more)

### Community 58 - "VmExecutionResult"
Cohesion: 0.15
Nodes (13): Allocation et unité d’allocation VM, Bytecode, instruction, opcode et dispatch, Cache et invalidation, Compilation et exécution, Compilation et VmJsonCompiler, Concurrence, thread et synchronisation, Effet de bord, transaction, rollback et idempotence, Empreinte, hash et SHA-256 (+5 more)

### Community 59 - "F06 — Contrats typés pour les fonctions hôtes"
Cohesion: 0.12
Nodes (17): Avantages, Compatibilité et impact pour les projets consommateurs, Critères d'acceptation proposés, Dépendances et étapes, Exemple 1 — Nombre d'arguments incorrect, Exemple 2 — Fonction remplacée pendant le développement, Exemple 3 — Résultat de type inattendu, Exemples — trois au maximum (+9 more)

### Community 60 - "F07 — Bibliothèque de nœuds utilitaires"
Cohesion: 0.11
Nodes (18): Avantages, Compatibilité et impact pour les projets consommateurs, Critères d'acceptation proposés, Dépendances et étapes, Exemple 1 — Résistance facultative, Exemple 2 — Parcours d'une liste de cibles, Exemple 3 — Choix pondéré reproductible, Exemples — trois au maximum (+10 more)

### Community 61 - "IReadOnlyList"
Cohesion: 0.05
Nodes (35): VmBuiltinNodes, LiteralTypes, VmLiteralTypeDefinition, Components, Description, Tag, VmNodeInputDefinition, AcceptedTypes (+27 more)

### Community 62 - "Type"
Cohesion: 0.19
Nodes (3): ExposedMethodRegistry, PackageProbe, EngineType

### Community 63 - "VmCompiledScriptObject"
Cohesion: 0.11
Nodes (12): Script, VmCompiledScriptObject, Id, InstructionCount, IsFragment, MetadataHash, RegistryHash, RegistryVersion (+4 more)

### Community 64 - "VmCompilationMetadataObject"
Cohesion: 0.29
Nodes (6): VmCompilationMetadataObject, RootPath, ScriptId, SourceFile, SourceMap, Tags

### Community 65 - "EGM review: static fragment validation"
Cohesion: 0.33
Nodes (5): EGM review: static fragment validation, Executed verification, Findings and resolution, Remaining limits, Round status

### Community 66 - "ScriptVector2"
Cohesion: 0.05
Nodes (6): ValueUnion, ScriptVector2, ScriptVector2I, ScriptVector3, ScriptVector3I, GodotScriptConversions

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

### Community 73 - "Frame"
Cohesion: 0.33
Nodes (5): Frame, Info, StackBase, Trace, Values

### Community 74 - "VM.InvokeHost"
Cohesion: 0.14
Nodes (4): VmRuntimeFault, Code, Detail, ObjectHasPropertyOpcode

### Community 75 - "app.component.ts"
Cohesion: 0.12
Nodes (10): ExchangeResult, ExchangeState, InspectionExchange, DiagnosticError, Inspection, SourceIndex, SourceLocation, ValueSnapshot (+2 more)

### Community 76 - "F09 — Plans d'actions et effets différés"
Cohesion: 0.12
Nodes (17): Avantages, Compatibilité et impact pour les projets consommateurs, Critères d'acceptation proposés, Dépendances et étapes, Exemple 1 — Prévisualiser une action de combat, Exemple 2 — Cible devenue invalide, Exemple 3 — Application partiellement échouée, Exemples — trois au maximum (+9 more)

### Community 77 - "VmCompilationError"
Cohesion: 0.10
Nodes (21): LocatedJson, File, Root, VmFragmentValidator, DiagnosticLimit, Compilation, Program, VmJsonSyntax (+13 more)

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
Cohesion: 0.12
Nodes (10): JsonInstruction, VmJsonInstructionObject, Operation, Path, VmNodeCatalogObject, FormatVersion, LiteralTypes, RegistryHash (+2 more)

### Community 83 - "StaticFieldAttribute"
Cohesion: 0.25
Nodes (7): StaticFieldAttribute, AllowedValues, DefaultValue, Description, Name, Required, SkipAutoValidation

### Community 84 - "Findings and resolution"
Cohesion: 0.12
Nodes (15): desktop-1-1: Save as could create files that the editor could not reopen, editor-1-1: Rejected JSON input could remain visible while Save wrote old text, editor-3-1: Duplicate keys could redirect a visual edit into shadowed JSON, editor-4-1: Variadic inputs bypassed the bounded node outline, EGM review: tabbed workspace, node editor and native files, Existing work and archives, Findings and resolution, Review rounds (+7 more)

### Community 86 - "Langage et données"
Cohesion: 0.11
Nodes (18): Alias et nom canonique, C# et Lua, Collection, tableau, dictionnaire et scalaire, Constante et littéral, eager, court-circuit et contrôle de flux, Entrées, paramètres et sortie, Fragment, événement et expression, Godot, GDScript et res:// (+10 more)

### Community 87 - "Revue EGM — documentation organisée et changelog consommateur"
Cohesion: 0.40
Nodes (5): Dérives corrigées pendant la préparation, Périmètre et méthode, Revue EGM — documentation organisée et changelog consommateur, Résultat, Vérifications effectuées

### Community 88 - "RefCounted"
Cohesion: 0.11
Nodes (14): GodotJsonFragment, VmContextSchemaObject, ResultTypes, Variables, VmEngineNode, CoreEngine, LogErrors, VmPreparationResultObject (+6 more)

### Community 89 - "system_text_json"
Cohesion: 0.17
Nodes (3): VMRuntime, VMRuntime.Diagnostics, LegacySmokeNode

### Community 90 - "VmErrorObject.Wrap"
Cohesion: 0.10
Nodes (23): VmBytecodeInstructionObject, InstructionIndex, Opcode, Operands, VmCompilationErrorObject, Error, VmDivisionByZeroErrorObject, VmExecutionErrorObject (+15 more)

### Community 91 - "Program"
Cohesion: 0.07
Nodes (21): VmBoundNodeInput, VmNodeCallBinding, Program, Constants, Count, NodeBindings, Nodes, OpcodeList (+13 more)

### Community 93 - "Contribuer et vérifier une modification"
Cohesion: 0.33
Nodes (6): Contribuer et vérifier une modification, Régénérer les contrats et exemples, Terminer un lot documentaire ou de code, Vérifier l'adaptateur Godot, Vérifier l'Inspector, Vérifier les sources

### Community 95 - "model.test.cjs"
Cohesion: 0.12
Nodes (11): assert, fs, html, path, root, test, assert, examples (+3 more)

### Community 96 - "F11 — Nœud de mémoïsation `memoize`"
Cohesion: 0.11
Nodes (18): Branche facultative, Compatibilité et impact pour les projets consommateurs, Conserver les combinaisons les plus fréquentes, Critères d’acceptation proposés, Dépendances et étapes, Entrée fréquente au milieu de valeurs uniques, Exemples, F11 — Nœud de mémoïsation `memoize` (+10 more)

### Community 97 - "value"
Cohesion: 1.00
Nodes (3): locatedSource(), string(), value()

### Community 98 - "VmCompilationMetadata"
Cohesion: 0.09
Nodes (26): Préparation et VmPreparationResult, Validation statique et ValidateFragment, VmCompilationMetadata, EffectiveId, RootPath, ScriptId, SourceFile, SourceMap (+18 more)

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
Cohesion: 0.08
Nodes (20): Améliorations différées, Corrections, Corrections de l’audit et vérification EGM, Revue indépendante après corrections, Résultat, Validations exécutées, docs/EVENT_INSPECTION.md, EGM implementation drift report (+12 more)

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
Cohesion: 0.09
Nodes (21): VmNodeCatalog, FormatVersion, LiteralTypes, Nodes, RegistryHash, RegistryVersion, Syntax, ValueTypes (+13 more)

### Community 110 - "inspection-exchange-ui.test.cjs"
Cohesion: 0.15
Nodes (12): assert, bridge, component(), { createRequire }, fs, loadApp, loadEditor, loadPresenter (+4 more)

### Community 111 - "VmJsonInstructionContext"
Cohesion: 0.40
Nodes (4): VmJsonInstructionContext, Inputs, Operation, Path

### Community 112 - "Distribution et travail sur le dépôt"
Cohesion: 0.14
Nodes (14): API et contrat, Artefact généré, export et catalogue intégré, Build, restauration, MSBuild et packaging, CI, régression, smoke et headless, Distribution et travail sur le dépôt, Drift, dérive documentaire et findings, EGM, Elephant et Goldfish, graphify, AST et graphe de connaissances (+6 more)

### Community 113 - "dependencies"
Cohesion: 0.17
Nodes (11): @angular/common, @angular/compiler, @angular/platform-browser, rxjs, tslib, dependencies, @angular/common@22.3.0, @angular/compiler@22.3.0 (+3 more)

### Community 115 - "Validation et diagnostic"
Cohesion: 0.18
Nodes (11): Explain, explication et trace, Inférence, union de types et analyse conservatrice, JSON Pointer, RootPath et chemin logique, Métadonnées / metadata, Occurrence, node_id et execution_id, Provenance, métadonnées et VmCompilationMetadata, Schéma de contexte et VmContextSchema, source_hash, metadata_hash et identité d’inspection (+3 more)

### Community 116 - "editor.component.ts"
Cohesion: 0.18
Nodes (9): @angular/core, @angular/forms, @angular/core@22.3.0, @angular/forms@22.3.0, DocumentView, NativeFile, Preview, ProjectFile (+1 more)

### Community 117 - "Inspector et interface"
Cohesion: 0.18
Nodes (11): Angular, Electron, renderer et preload bridge, Before / After, baseline et Unknown, DOM, CSP et loopback, format_version, Inspection, bundle et ExportInspectionJson, Inspector et interface, Nomenclature de Resolver, Repères de lecture (+3 more)

### Community 118 - "Q: Quelles fonctionnalités ajouter à Resolver ?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Quelles fonctionnalités ajouter à Resolver ?, Source Nodes

### Community 119 - "Termes des propositions"
Cohesion: 0.18
Nodes (11): Compatibilité, migration et dry-run, Effets différés, intention et plan d’actions, Liaison locale, appariement et rechargement assisté, Lint, analyse de flux et interprétation abstraite, Nœuds utilitaires et déterminisme, Profil de projet, Profilage, instrumentation et coût inclusif, Runner, scénario, fixture et mock (+3 more)

### Community 121 - "Documentation de Resolver"
Cohesion: 0.40
Nodes (5): Documentation de Resolver, Fonctionnalités envisagées, Guides et contrats, Parcours pour un projet consommateur, État actuel et historique

### Community 122 - "RefCounted"
Cohesion: 0.08
Nodes (24): NodeDefinitionJson, VmNodeInputDefinitionObject, AcceptedTypes, DefaultValueJson, Description, HasDefault, MinItems, Name (+16 more)

### Community 123 - "serve.cjs"
Cohesion: 0.20
Nodes (8): files, fs, http, path, port, root, server, types

### Community 124 - "README.md"
Cohesion: 0.19
Nodes (9): Documentation and consumer changelog — required for every commit, graphify, Review reports, Construire et contrôler les paquets locaux, Distribution, installation et mise à jour, Installer dans un projet consommateur, Mettre à jour un jeu existant, Paquets et prérequis (+1 more)

### Community 125 - "Grandes fonctionnalités envisagées pour Resolver"
Cohesion: 0.50
Nodes (4): Fiches, Grandes fonctionnalités envisagées pour Resolver, Lire et faire évoluer une fiche, Ordre de travail proposé et dépendances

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
Cohesion: 0.12
Nodes (16): VM.RuleNodeSystem, FieldMeta, AcceptedTypes, AllowedValues, DefaultValue, Description, Name, Required (+8 more)

### Community 133 - "VmError"
Cohesion: 0.05
Nodes (24): VMRuntime.Logging, VMRuntime.Errors, VmError, Code, Kind, Message, Source, VMException (+16 more)

### Community 135 - "ValidationContext"
Cohesion: 0.43
Nodes (4): ValidationContext, Errors, HasErrors, ValidationError

### Community 136 - "Revue EGM — nœuds utilitaires, analyse, effets différés et migration"
Cohesion: 0.33
Nodes (6): Constat et résolution, Contrôles effectués par l'agent principal, Méthode et lectures effectives, Périmètre, Revue EGM — nœuds utilitaires, analyse, effets différés et migration, Résultat

### Community 138 - "Diagnostics, traces et provenance"
Cohesion: 0.40
Nodes (5): Diagnostics, traces et provenance, Erreurs typées, Explication et visualiseur existant, Export du programme et correspondance source, Métadonnées et provenance après fusion

### Community 139 - "Exécution, cache et limites"
Cohesion: 0.29
Nodes (7): Budgets par défaut, Cache et changement du JSON, Deux types de callbacks, Effets déjà produits en cas d'échec, Exécution, cache et limites, Sources du contrat, Tables par invocation, références et concurrence

### Community 140 - "VariadicInputAttribute"
Cohesion: 0.29
Nodes (6): VariadicInputAttribute, AcceptedTypes, Description, Name, Required, SkipAutoValidation

### Community 143 - "F12 — Interface de l'Atelier Resolver"
Cohesion: 0.33
Nodes (6): Besoin, F12 — Interface de l'Atelier Resolver, Parcours de référence, Première livraison proposée, Règles communes, Trois propositions illustrées

### Community 144 - "F13 — Ouverture et lecture des documents"
Cohesion: 0.40
Nodes (5): Besoin et situation actuelle, Exemples et vérification, F13 — Ouverture et lecture des documents, Options et compromis, Première version proposée

### Community 145 - "F14 — Création guidée de documents"
Cohesion: 0.40
Nodes (5): Besoin et situation actuelle, Exemples et vérification, F14 — Création guidée de documents, Options et compromis, Première version proposée

### Community 146 - "InputFieldAttribute"
Cohesion: 0.20
Nodes (7): ExposedToVM, InputFieldAttribute, AcceptedTypes, Description, Name, Required, SkipAutoValidation

### Community 147 - "F15 — Modification et conservation des brouillons"
Cohesion: 0.40
Nodes (5): Besoin et situation actuelle, Exemples et vérification, F15 — Modification et conservation des brouillons, Options et compromis, Première version proposée

### Community 149 - "JSON accepté"
Cohesion: 0.50
Nodes (4): JSON accepté, Langage JSON et types, Opérations intégrées, Variables locales à une exécution

### Community 150 - "F16 — Catalogue et accès contextuel aux outils"
Cohesion: 0.40
Nodes (5): Besoin et situation actuelle, Exemples et vérification, F16 — Catalogue et accès contextuel aux outils, Options et compromis, Première version proposée

### Community 152 - "Accueil par actions"
Cohesion: 0.40
Nodes (4): Accueil par actions, Exemple, Parcours, À vérifier

### Community 153 - "Document au centre"
Cohesion: 0.40
Nodes (4): Document au centre, Exemple, Parcours, À vérifier

### Community 154 - "Explorateur de projet"
Cohesion: 0.40
Nodes (4): Exemple, Explorateur de projet, Parcours, À vérifier

### Community 155 - "get"
Cohesion: 0.70
Nodes (5): arrayEdit(), get(), keys(), patch(), put()

### Community 156 - "visit"
Cohesion: 0.50
Nodes (5): child(), field(), fieldPath(), outline(), visit()

### Community 157 - "electron"
Cohesion: 0.50
Nodes (3): electron, { contextBridge, ipcRenderer }, electron@45.5.0

### Community 158 - "visit"
Cohesion: 0.50
Nodes (4): definition(), discoverTargets(), visit(), targets()

## Knowledge Gaps
- **459 isolated node(s):** `AllowDirectInputs`, `AllowParametersInInputContainer`, `AllowUnknownFields`, `CanonicalParameterPlacement`, `FieldNamesCaseSensitive` (+454 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1264 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **19 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `DynValue` connect `DynValue` to `VmNodeCompilationContext`, `VM`, `ScriptVector2`, `ValueType`, `VmJsonObject`, `VM`, `VM.InvokeHost`, `Exécution, cache et limites`, `ConversionTable.ConversionTable`, `VmCompilationError`, `ValidationTests.Register`, `VmSourceOriginObject`, `VmNodeDefinition`, `IReadOnlyList`, `Program`, `IReadOnlyList`?**
  _High betweenness centrality (0.133) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `DynValue` (e.g. with `DynValue et types VM` and `Points recoupés avec l'existant`) actually correct?**
  _`DynValue` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `AllowDirectInputs`, `AllowParametersInInputContainer`, `AllowUnknownFields` to the rest of the system?**
  _459 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `IOpcode` be split into smaller, more focused modules?**
  _Cohesion score 0.09788359788359788 - nodes in this community are weakly interconnected._
- **Why does `VMRuntime` connect `system_text_json` to `IOpcode`, `system_collections_generic`, `OpcodeId`, `ValueType`, `VmError`, `ConversionTable.ConversionTable`, `ExecuteInstructionGenerator.cs`, `system_runtime_compilerservices`, `VmNodeCompilationContext`, `Assembler`, `DefaultExposedMethods.RegisterDefaults`, `ValidationTests.Register`, `Type`, `ScriptVector2`, `docs/README.md`, `VM.InvokeHost`, `ObjectGetOpcode.Execute`, `ObjectSetOpcode.Execute`, `OpcodeAttribute`?**
  _High betweenness centrality (0.099) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `VM` (e.g. with `Points recoupés avec l'existant` and `VmEngine.Execute()`) actually correct?**
  _`VM` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `VM` be split into smaller, more focused modules?**
  _Cohesion score 0.1310344827586207 - nodes in this community are weakly interconnected._