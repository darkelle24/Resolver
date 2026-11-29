# Graph Report - Resolver  (2026-11-29)

## Corpus Check
- 229 files · ~112,974 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 58 file(s) not represented in the graph (top: .uid 47, (none) 5, .props 2)
- WARNING: 58 of 290 files seen (20%) have no supported extractor and are missing from this graph entirely. It may look complete while representing only part of the codebase.

## Summary
- 2505 nodes · 5374 edges · 143 communities (119 shown, 24 thin omitted)
- Extraction: 87% EXTRACTED · 13% INFERRED · 0% AMBIGUOUS · INFERRED: 703 edges (avg confidence: 0.83)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `172dbb2d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- IOpcode
- system_collections_generic
- VmValueCastException
- OpcodeId
- Operators
- RefCounted
- RuleNodeProcessor.ProcessJson
- VmJsonObject
- VM
- publish
- ConversionTable.ConversionTable
- options
- ValueType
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
- F05 — Liaison locale de diagnostic et rechargement assisté
- Resolver.Core.csproj
- EditorComponent
- VmNodeKind
- VmNodeCatalog
- F01 — Profil de projet et éditeur adapté au jeu
- DefaultExposedMethods.RegisterDefaults
- Audit du dépôt Resolver
- VmEngine
- VmExecutionResultObject
- VmError
- F02 — Atelier de scénarios et tests de régression
- RefCounted
- Static fragment validation
- F03 — Bibliothèque de sous-graphes paramétrés
- F04 — Profilage des événements et consommation de la VM
- files.test.cjs
- IReadOnlyList
- DynValue
- VmEngineNode.RegisterNode
- F06 — Contrats typés pour les fonctions hôtes
- F07 — Bibliothèque de nœuds utilitaires
- VmNodeInputDefinition
- Type
- VmCompiledScriptObject
- Initializer.Initialize
- ConsoleLogSystem
- ScriptVector2
- compilerOptions
- VmExplanationObject
- F08 — Analyse statique des valeurs et du flux
- Resolver.Godot.Smoke.csproj
- GodotLogSystem
- VmNodeInfo
- app.component.ts
- F09 — Plans d'actions et effets différés
- VmCompilationError
- F10 — Diagnostic de compatibilité et migration assistée des mods
- Catalogue et extensions du jeu
- build
- Resolver.csproj
- VmNodeCatalogObject
- InputFieldAttribute
- Findings and resolution
- Selection
- VmNodeRegistry
- VmPreparationResultObject
- VmValidationResultObject
- Program
- VmNodeParameterDefinition
- Contribuer et vérifier une modification
- Distribution, installation et mise à jour
- model.test.cjs
- VmBytecodeInstructionContext
- VmCompilationMetadataObject
- VmCompilationMetadata
- Maintenance de la documentation et du changelog
- Findings and resolution
- Findings and resolution
- scripts
- reviews/README.md
- IVmHostObjects
- files.cjs
- Event preparation and local inspection
- Revue EGM — grandes fonctionnalités proposées
- VmNodeSyntax
- VmErrorObject.Wrap
- VmJsonInstructionContext
- Resolver Inspector
- ValidationContext
- GodotHostObjects
- VmFragmentJson.Serialize
- FileBridge
- Revue EGM — documentation organisée et changelog consommateur
- Q: Quelles fonctionnalités ajouter à Resolver ?
- electron
- VMRuntime.Logging
- Documentation de Resolver
- serve.cjs
- AGENTS.md
- Grandes fonctionnalités envisagées pour Resolver
- OpcodeAttribute
- VmNodeOutputDefinition
- comparison.js
- comparison.test.cjs
- EGM local variable review
- FieldMeta
- StaticFieldAttribute
- Constats à traiter
- DynValueConverter.FromVariant
- UnavailableHostObjects
- Revue EGM — nœuds utilitaires, analyse, effets différés et migration
- Non publié
- Diagnostics, traces et provenance
- VmCompilationErrorObject
- VmCompiledScriptObject.Wrap
- bounded

## God Nodes (most connected - your core abstractions)
1. `DynValue` - 128 edges
2. `VM` - 92 edges
3. `VMRuntime` - 91 edges
4. `OpcodeId` - 59 edges
5. `ValueType` - 54 edges
6. `IOpcode` - 52 edges
7. `EditorComponent` - 44 edges
8. `CompiledScript` - 42 edges
9. `VMRuntime.Diagnostics` - 41 edges
10. `VmEngine` - 40 edges

## Surprising Connections (you probably didn't know these)
- `Frontières` --references--> `VmNodeRegistry`  [INFERRED]
  docs/ARCHITECTURE.md → src/central/nodes/VmNodeRegistry.cs
- `Tables par invocation, références et concurrence` --references--> `DynValue`  [INFERRED]
  docs/RUNTIME.md → src/central/value/DynValue.cs
- `Fonctionnalités présentes dans le socle actuel` --references--> `VmContextSchema`  [INFERRED]
  CHANGELOG.md → src/central/compiler/VmContextSchema.cs
- `Fonctionnalités présentes dans le socle actuel` --references--> `CompiledScript`  [INFERRED]
  CHANGELOG.md → src/central/runtime/Program.cs
- `Points recoupés avec l'existant` --references--> `VmNodeRegistry`  [INFERRED]
  docs/reviews/2026-11-29_NODES_LINT_EFFECTS_MIGRATION_REVIEW.md → src/central/nodes/VmNodeRegistry.cs

## Import Cycles
- None detected.

## Communities (143 total, 24 thin omitted)

### Community 0 - "IOpcode"
Cohesion: 0.05
Nodes (43): IOpcode, ArrayConcatOpcode, ArrayLengthOpcode, ArrayPushOpcode, NewArrayOpcode, EqOpcode, GeOpcode, GtOpcode (+35 more)

### Community 2 - "VmValueCastException"
Cohesion: 0.18
Nodes (5): VmValueCastException, ActualType, ExpectedType, NegateOperator, UnaryOperator

### Community 3 - "OpcodeId"
Cohesion: 0.04
Nodes (51): OpcodeId, Add, ArrayConcat, ArrayContains, ArrayGet, ArrayLength, ArrayPush, ArrayRemoveAt (+43 more)

### Community 4 - "Operators"
Cohesion: 0.11
Nodes (8): EqualOperator, NotEqualOperator, GreaterOrEqualOperator, GreaterThanOperator, LessOrEqualOperator, LessThanOperator, OperatorBase, Operators

### Community 5 - "RefCounted"
Cohesion: 0.11
Nodes (14): VmErrorObject, Code, Kind, Message, Source, VmSourceLocationObject, ByteColumn, File (+6 more)

### Community 6 - "RuleNodeProcessor.ProcessJson"
Cohesion: 0.24
Nodes (4): RuleParseException, RuleNodeFactory, VmCompilationException, Error

### Community 7 - "VmJsonObject"
Cohesion: 0.18
Nodes (12): VmDivisionByZeroError, VmExecutionError, BytecodeInstruction, JsonInstruction, Kind, VmHostCallError, Method, VmTypeMismatchError (+4 more)

### Community 8 - "VM"
Cohesion: 0.06
Nodes (16): VmRuntimeFault, Code, Detail, Assembler, ArrayContainsOpcode, ArrayGetOpcode, ArrayRemoveAtOpcode, ArraySetOpcode (+8 more)

### Community 9 - "publish"
Cohesion: 0.06
Nodes (36): ELECTRON_SKIP_BINARY_DOWNLOAD, NUGET_API_KEY, jobs, package, publish, name, on, pull_request (+28 more)

### Community 10 - "ConversionTable.ConversionTable"
Cohesion: 0.12
Nodes (6): DivisionOperator, ModuloOperator, MultiplicationOperator, SubtractionOperator, ScriptColor, ScriptVector3

### Community 11 - "options"
Cohesion: 0.06
Nodes (34): build, serve, builder, configurations, defaultConfiguration, options, cli, analytics (+26 more)

### Community 12 - "ValueType"
Cohesion: 0.09
Nodes (18): ConversionTable, ValueConverterFn, AdditionOperator, NotOperator, ValueType, Array, Bool, Color (+10 more)

### Community 13 - "Type"
Cohesion: 0.17
Nodes (5): VmJson, ErrorConverter, ErrorConverterFactory, TraceConverterFactory, TraceInputConverter

### Community 14 - "VmCompilationMetadata"
Cohesion: 0.12
Nodes (13): VmCompilationMetadata, EffectiveId, RootPath, ScriptId, SourceFile, SourceMap, Tags, VmCompilationResult (+5 more)

### Community 15 - "VmExecutionOptions"
Cohesion: 0.14
Nodes (14): Budgets par défaut, Cache et changement du JSON, Deux types de callbacks, Effets déjà produits en cas d'échec, Exécution, cache et limites, Sources du contrat, Tables par invocation, références et concurrence, VmExecutionOptions (+6 more)

### Community 16 - "VmEngineNode"
Cohesion: 0.17
Nodes (6): VmCompilationResultObject, Success, VmEngineNode, CoreEngine, GodotVmLogger, LogErrors

### Community 17 - "ExecuteInstructionGenerator"
Cohesion: 0.14
Nodes (3): ExecuteInstructionGenerator, OpcodeTypeReceiver, CandidateTypes

### Community 18 - "package.json"
Cohesion: 0.07
Nodes (35): @angular/build, @angular/cli, @angular/common, @angular/compiler, @angular/compiler-cli, @angular/core, @angular/forms, @angular/platform-browser (+27 more)

### Community 19 - "Resolver"
Cohesion: 0.25
Nodes (8): Catalogue JSON des nœuds disponibles, Commencer, Distribution NuGet, Documentation organisée, Maintenance documentaire, Modèle de confiance, Resolver, Vérification

### Community 20 - "VmTraceNode"
Cohesion: 0.12
Nodes (18): VmTraceChild, Node, VmTraceInput, VmTraceLiteral, Value, VmTraceNode, Error, ExecutionId (+10 more)

### Community 21 - "VmNodeDefinition"
Cohesion: 0.09
Nodes (20): IVmJsonNode, Definition, VmBoundNodeInput, VmNodeCallBinding, VmNodeDefinition, Aliases, Category, Deprecated (+12 more)

### Community 22 - "VmTraceNodeObject"
Cohesion: 0.13
Nodes (14): Tree, VmTraceInputObject, Kind, Node, Occurrences, VmTraceNodeObject, Error, ExecutionId (+6 more)

### Community 23 - "CompiledScript"
Cohesion: 0.11
Nodes (18): CompiledScript, Bytecode, CompilerVersion, FormatVersion, Id, InspectionIdentity, InstructionCount, IsFragment (+10 more)

### Community 24 - "model.js"
Cohesion: 0.17
Nodes (16): attachSource(), errorShape(), formatSource(), isTrace(), logicalPath(), nearestLocation(), normalize(), addDiagnostic() (+8 more)

### Community 25 - "VmNodeDefinitionObject"
Cohesion: 0.10
Nodes (18): VmNodeDefinitionObject, Aliases, Category, Deprecated, Description, Evaluation, ExamplesJson, Inputs (+10 more)

### Community 26 - "workspace.js"
Cohesion: 0.05
Nodes (25): arrayEdit(), checkText(), createDraft(), child(), Draft, NodeRow, TourState, definition() (+17 more)

### Community 27 - "Compilation.Expression"
Cohesion: 0.14
Nodes (9): LocatedJson, File, Root, VmJsonCompiler, ChildExpression, Compilation, Program, VmNodeRegistrySnapshot (+1 more)

### Community 29 - "editor.test.cjs"
Cohesion: 0.14
Nodes (11): assert, compiled, {createRequire}, editor(), fs, path, requireSource, source (+3 more)

### Community 30 - "VmValueSnapshot"
Cohesion: 0.09
Nodes (17): VmValueSnapshot, Truncated, Type, Value, Frame, Info, StackBase, Trace (+9 more)

### Community 32 - "EGM — dérive de la documentation et du changelog"
Cohesion: 0.11
Nodes (18): AGENTS.md, CHANGELOG.md, docs/ARCHITECTURE.md, docs/CONTRIBUTING.md, docs/DIAGNOSTICS.md, docs/DISTRIBUTION.md, docs/EVENT_INSPECTION.md, docs/EXTENSIONS.md (+10 more)

### Community 33 - "VmNodeCompilationContext"
Cohesion: 0.15
Nodes (8): IVmJsonNodeCompiler, Definition, VmNodeCompilationContext, Definition, Parameters, Position, WhenNode, Definition

### Community 34 - "main.test.cjs"
Cohesion: 0.14
Nodes (12): { app, BrowserWindow, Menu, session, dialog, ipcMain }, files, path, root, assert, path, { pathToFileURL }, root (+4 more)

### Community 36 - "VmExplanation"
Cohesion: 0.13
Nodes (14): VmExplanation, FormatVersion, InspectionIdentity, IsFragment, MetadataHash, RegistryHash, RegistryVersion, RootPath (+6 more)

### Community 37 - "VmNodeInputDefinitionObject"
Cohesion: 0.09
Nodes (20): NodeDefinitionJson, VmNodeInputDefinitionObject, AcceptedTypes, DefaultValueJson, Description, HasDefault, MinItems, Name (+12 more)

### Community 38 - "RuleNode"
Cohesion: 0.16
Nodes (10): RuleNode, JsonPath, NodeId, RuleNodeMeta, Description, Example, InputFields, StaticFields (+2 more)

### Community 39 - "F05 — Liaison locale de diagnostic et rechargement assisté"
Cohesion: 0.10
Nodes (20): Avantages, Compatibilité et impact pour les projets consommateurs, Conditions supplémentaires avant une étape de commande, Critères d'acceptation proposés, Dépendances et étapes, Exemple 1 — Capturer une attaque réelle, Exemple 2 — Recharger une règle devenue invalide, étape ultérieure, Exemple 3 — Éditeur devenu périmé, étape ultérieure (+12 more)

### Community 40 - "Resolver.Core.csproj"
Cohesion: 0.13
Nodes (11): net10.0, Microsoft.NET.Sdk, netstandard2.0, Microsoft.NET.Sdk, Darkelle.Resolver.Core ([$(Version)]), Microsoft.CodeAnalysis.Analyzers (3.3.4), Microsoft.CodeAnalysis.CSharp (4.8.0), net10.0 (+3 more)

### Community 41 - "EditorComponent"
Cohesion: 0.09
Nodes (9): Compiler seulement onAttack depuis GDScript, Durée de vie et effets d'un événement, Démarrage C# complet, Intégrer Resolver dans un jeu, Projets et points d'entrée, Préparer un événement et inspecter son calcul, Utilisation depuis C# sans Godot, Validation statique d'un événement (+1 more)

### Community 42 - "VmNodeKind"
Cohesion: 0.12
Nodes (16): VmNodeKind, And, Array, Call, Callback, Constant, CustomCompiler, GetLocal (+8 more)

### Community 43 - "VmNodeCatalog"
Cohesion: 0.14
Nodes (12): VmLiteralTypeDefinition, Components, Description, Tag, VmNodeCatalog, FormatVersion, LiteralTypes, Nodes (+4 more)

### Community 44 - "F01 — Profil de projet et éditeur adapté au jeu"
Cohesion: 0.12
Nodes (17): Avantages, Compatibilité et impact pour les projets consommateurs, Critères d'acceptation proposés, Dépendances et étapes, Exemple 1 — Opération de dégâts du jeu, Exemple 2 — Variables selon l'événement, Exemple 3 — Inspection provenant d'une autre version, Exemples — trois au maximum (+9 more)

### Community 46 - "Audit du dépôt Resolver"
Cohesion: 0.13
Nodes (15): Architecture et contribution, Frontières, Où intervenir, Valider une modification, Événement et outillage, Architecture : ce qui fonctionne bien, Audit du dépôt Resolver, Avis général (+7 more)

### Community 47 - "VmEngine"
Cohesion: 0.13
Nodes (4): InspectionTests, Example, LocalVariableTests, ValidationTests

### Community 48 - "VmExecutionResultObject"
Cohesion: 0.07
Nodes (17): VmExecutionResult, Error, Explanation, Success, Value, ValueSnapshot, VmExecutionOptionsObject, Explain (+9 more)

### Community 49 - "VmError"
Cohesion: 0.08
Nodes (21): VmError, Code, Kind, Message, Source, VmSourceLocation, ByteColumn, File (+13 more)

### Community 50 - "F02 — Atelier de scénarios et tests de régression"
Cohesion: 0.12
Nodes (17): Avantages, Compatibilité et impact pour les projets consommateurs, Critères d'acceptation proposés, Dépendances et étapes, Exemple 1 — Formule de dégâts, Exemple 2 — Branche et fonction simulée, Exemple 3 — Erreur attendue, Exemples — trois au maximum (+9 more)

### Community 51 - "RefCounted"
Cohesion: 0.22
Nodes (6): Metadata, VmSourceOriginObject, ByteColumn, File, Line, Path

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
Cohesion: 0.13
Nodes (11): createFileService(), atomicWrite(), openPath(), read(), scan(), assert, fixture(), fs (+3 more)

### Community 57 - "DynValue"
Cohesion: 0.11
Nodes (9): VmNodeArguments, Inputs, Parameters, DynValue, IsArray, IsDict, IsNull, RefValue (+1 more)

### Community 58 - "VmEngineNode.RegisterNode"
Cohesion: 0.31
Nodes (3): VmNodeRegistrationResultObject, Error, Success

### Community 59 - "F06 — Contrats typés pour les fonctions hôtes"
Cohesion: 0.12
Nodes (17): Avantages, Compatibilité et impact pour les projets consommateurs, Critères d'acceptation proposés, Dépendances et étapes, Exemple 1 — Nombre d'arguments incorrect, Exemple 2 — Fonction remplacée pendant le développement, Exemple 3 — Résultat de type inattendu, Exemples — trois au maximum (+9 more)

### Community 60 - "F07 — Bibliothèque de nœuds utilitaires"
Cohesion: 0.11
Nodes (18): Avantages, Compatibilité et impact pour les projets consommateurs, Critères d'acceptation proposés, Dépendances et étapes, Exemple 1 — Résistance facultative, Exemple 2 — Parcours d'une liste de cibles, Exemple 3 — Choix pondéré reproductible, Exemples — trois au maximum (+10 more)

### Community 61 - "VmNodeInputDefinition"
Cohesion: 0.14
Nodes (12): VmBuiltinNodes, LiteralTypes, VmNodeInputDefinition, AcceptedTypes, DefaultValue, Description, HasDefault, MinItems (+4 more)

### Community 63 - "VmCompiledScriptObject"
Cohesion: 0.12
Nodes (10): VmCompiledScriptObject, Id, InstructionCount, IsFragment, MetadataHash, RegistryHash, RegistryVersion, RootPath (+2 more)

### Community 64 - "Initializer.Initialize"
Cohesion: 0.19
Nodes (5): Initializer, GodotPrintSystem, IPrintSystem, PrintManager, Current

### Community 65 - "ConsoleLogSystem"
Cohesion: 0.27
Nodes (4): ILogSystem, ConsoleLogSystem, LogManager, Current

### Community 66 - "ScriptVector2"
Cohesion: 0.06
Nodes (5): ValueUnion, ScriptVector2, ScriptVector2I, ScriptVector3I, GodotScriptConversions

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

### Community 74 - "VmNodeInfo"
Cohesion: 0.17
Nodes (11): VmNodeInfo, Id, InputNames, InputTypes, Operation, OutputTypes, Parameters, ParentInput (+3 more)

### Community 75 - "app.component.ts"
Cohesion: 0.17
Nodes (7): DiagnosticError, Inspection, SourceIndex, SourceLocation, ValueSnapshot, SourcePresenter, SourceView

### Community 76 - "F09 — Plans d'actions et effets différés"
Cohesion: 0.12
Nodes (17): Avantages, Compatibilité et impact pour les projets consommateurs, Critères d'acceptation proposés, Dépendances et étapes, Exemple 1 — Prévisualiser une action de combat, Exemple 2 — Cible devenue invalide, Exemple 3 — Application partiellement échouée, Exemples — trois au maximum (+9 more)

### Community 77 - "VmCompilationError"
Cohesion: 0.16
Nodes (10): VmFragmentValidator, DiagnosticLimit, VmJsonSyntax, VmCompilationError, Kind, VmCompileFault, Error, VmJsonSyntaxError (+2 more)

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
Nodes (9): VmLiteralTypeDefinitionObject, Description, Tag, VmNodeCatalogObject, FormatVersion, LiteralTypes, RegistryHash, RegistryVersion (+1 more)

### Community 83 - "InputFieldAttribute"
Cohesion: 0.12
Nodes (12): VM.RuleNodeSystem, ExposedToVM, InputFieldAttribute, AcceptedTypes, Description, Name, Required, SkipAutoValidation (+4 more)

### Community 84 - "Findings and resolution"
Cohesion: 0.12
Nodes (15): desktop-1-1: Save as could create files that the editor could not reopen, editor-1-1: Rejected JSON input could remain visible while Save wrote old text, editor-3-1: Duplicate keys could redirect a visual edit into shadowed JSON, editor-4-1: Variadic inputs bypassed the bounded node outline, EGM review: tabbed workspace, node editor and native files, Existing work and archives, Findings and resolution, Review rounds (+7 more)

### Community 86 - "Selection"
Cohesion: 0.24
Nodes (5): Comparison, ComparisonRow, DiagnosticComparison, DiagnosticComparisonRow, Selection

### Community 88 - "VmPreparationResultObject"
Cohesion: 0.23
Nodes (6): VmContextSchemaObject, ResultTypes, Variables, VmPreparationResultObject, Success, Validation

### Community 90 - "VmValidationResultObject"
Cohesion: 0.23
Nodes (5): GodotJsonFragment, VmValidationResultObject, InferredTypes, Success, Truncated

### Community 91 - "Program"
Cohesion: 0.18
Nodes (8): Program, Constants, Count, NodeBindings, Nodes, OpcodeList, Sources, this[]

### Community 92 - "VmNodeParameterDefinition"
Cohesion: 0.13
Nodes (11): VmNodeParameterDefinition, AcceptedTypes, DefaultValue, Description, EnumValues, HasDefault, MinLength, Name (+3 more)

### Community 93 - "Contribuer et vérifier une modification"
Cohesion: 0.33
Nodes (6): Contribuer et vérifier une modification, Régénérer les contrats et exemples, Terminer un lot documentaire ou de code, Vérifier l'adaptateur Godot, Vérifier l'Inspector, Vérifier les sources

### Community 94 - "Distribution, installation et mise à jour"
Cohesion: 0.33
Nodes (6): Construire et contrôler les paquets locaux, Distribution, installation et mise à jour, Installer dans un projet consommateur, Mettre à jour un jeu existant, Paquets et prérequis, Publier une version

### Community 95 - "model.test.cjs"
Cohesion: 0.16
Nodes (8): locatedSource(), string(), value(), assert, examples, test, assert, test

### Community 96 - "VmBytecodeInstructionContext"
Cohesion: 0.16
Nodes (10): VmBytecodeInstructionContext, Inputs, InstructionIndex, Opcode, Operands, VmBytecodeInstructionObject, InstructionIndex, Opcode (+2 more)

### Community 97 - "VmCompilationMetadataObject"
Cohesion: 0.28
Nodes (6): VmCompilationMetadataObject, RootPath, ScriptId, SourceFile, SourceMap, Tags

### Community 98 - "VmCompilationMetadata"
Cohesion: 0.10
Nodes (20): JSON accepté, Langage JSON et types, Opérations intégrées, Variables locales à une exécution, VmContextSchema, ResultTypes, Variables, VmValidationResult (+12 more)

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
Nodes (21): Améliorations différées, Corrections, Corrections de l’audit et vérification EGM, Revue indépendante après corrections, Résultat, Validations exécutées, docs/EVENT_INSPECTION.md, EGM implementation drift report (+13 more)

### Community 104 - "IVmHostObjects"
Cohesion: 0.19
Nodes (6): Contrat du cœur et adaptateur choisi par le jeu, Limites et code de confiance, Règle pour le projet consommateur, Sécurité et pouvoirs des scripts, IVmHostObjects, FakeHost

### Community 105 - "files.cjs"
Cohesion: 0.13
Nodes (10): assert, fs, html, path, root, test, ignored, path (+2 more)

### Community 106 - "Event preparation and local inspection"
Cohesion: 0.29
Nodes (7): Alternatives, Angular application and desktop launch, Core contract, Event preparation and local inspection, Files and validation, Inspection document, version 1, User workflow

### Community 108 - "Revue EGM — grandes fonctionnalités proposées"
Cohesion: 0.29
Nodes (7): Constats et corrections, Contrôles mécaniques et limites, Méthode et état des relectures, Périmètre, Revue EGM — grandes fonctionnalités proposées, Résultat, Vérification de l'existant

### Community 109 - "VmNodeSyntax"
Cohesion: 0.15
Nodes (13): VmNodeSyntax, AllowDirectInputs, AllowParametersInInputContainer, AllowUnknownFields, CanonicalParameterPlacement, FieldNamesCaseSensitive, InputContainer, InputOrder (+5 more)

### Community 110 - "VmErrorObject.Wrap"
Cohesion: 0.21
Nodes (12): Error, VmDivisionByZeroErrorObject, VmExecutionErrorObject, VmHostCallErrorObject, Method, CompilationError, VmTypeMismatchErrorObject, ActualType (+4 more)

### Community 111 - "VmJsonInstructionContext"
Cohesion: 0.20
Nodes (8): VmJsonInstructionContext, Inputs, Operation, Path, JsonInstruction, VmJsonInstructionObject, Operation, Path

### Community 112 - "Resolver Inspector"
Cohesion: 0.25
Nodes (8): Compare two inspections, Develop and build, Diagnostic matching and limits, First-visit guided tour, Fixtures and checks, Resolver Inspector, Run as a Windows application, Tabbed workspace and authoring

### Community 113 - "ValidationContext"
Cohesion: 0.17
Nodes (10): VariadicInputAttribute, AcceptedTypes, Description, Name, Required, SkipAutoValidation, ValidationContext, Errors (+2 more)

### Community 116 - "FileBridge"
Cohesion: 0.18
Nodes (4): FileBridge, NativeFile, ProjectFile, Window

### Community 117 - "Revue EGM — documentation organisée et changelog consommateur"
Cohesion: 0.25
Nodes (6): Constats et résolutions, Dérives corrigées pendant la préparation, Périmètre et méthode, Revue EGM — documentation organisée et changelog consommateur, Résultat, Vérifications effectuées

### Community 118 - "Q: Quelles fonctionnalités ajouter à Resolver ?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Quelles fonctionnalités ajouter à Resolver ?, Source Nodes

### Community 119 - "electron"
Cohesion: 0.50
Nodes (3): electron, { contextBridge, ipcRenderer }, electron@45.5.0

### Community 120 - "VMRuntime.Logging"
Cohesion: 0.20
Nodes (3): VMRuntime.Logging, VMRuntime.Errors, VMException

### Community 121 - "Documentation de Resolver"
Cohesion: 0.40
Nodes (5): Documentation de Resolver, Fonctionnalités envisagées, Guides et contrats, Parcours pour un projet consommateur, État actuel et historique

### Community 123 - "serve.cjs"
Cohesion: 0.20
Nodes (8): files, fs, http, path, port, root, server, types

### Community 124 - "AGENTS.md"
Cohesion: 0.50
Nodes (3): Documentation and consumer changelog — required for every commit, graphify, Review reports

### Community 125 - "Grandes fonctionnalités envisagées pour Resolver"
Cohesion: 0.50
Nodes (4): Grandes fonctionnalités envisagées pour Resolver, Les dix fiches, Lire et faire évoluer une fiche, Ordre de travail proposé et dépendances

### Community 127 - "VmNodeOutputDefinition"
Cohesion: 0.22
Nodes (4): VmNodeOutputDefinition, Description, Inference, Types

### Community 128 - "comparison.js"
Cohesion: 0.31
Nodes (6): compare(), coverage(), diagnosticChanges(), equal(), index(), parameters()

### Community 129 - "comparison.test.cjs"
Cohesion: 0.31
Nodes (8): assert, attack(), example(), issue(), preparedDocument(), runtimeFailure(), test, validationDocument()

### Community 130 - "EGM local variable review"
Cohesion: 0.25
Nodes (7): EGM local variable review, Findings and resolution, JSON and validation check, Limits, Method and target, Runtime check, Verification

### Community 131 - "FieldMeta"
Cohesion: 0.25
Nodes (8): FieldMeta, AcceptedTypes, AllowedValues, DefaultValue, Description, Name, Required, SkipAutoValidation

### Community 132 - "StaticFieldAttribute"
Cohesion: 0.25
Nodes (7): StaticFieldAttribute, AllowedValues, DefaultValue, Description, Name, Required, SkipAutoValidation

### Community 133 - "Constats à traiter"
Cohesion: 0.29
Nodes (7): A1 — P1 — Plusieurs méthodes Godot autorisées par défaut sont inutilisables, A2 — P2 — Le README étend trop la portée des limites de taille, A3 — P2 — Les capacités accordées aux objets Godot doivent être explicites, A4 — P2 avant publication publique — Licence et métadonnées à décider, A5 — P3 — La procédure de montée de version oublie le workflow, A6 — P3 — La vérification locale d’un paquet peut réutiliser une ancienne version, Constats à traiter

### Community 136 - "Revue EGM — nœuds utilitaires, analyse, effets différés et migration"
Cohesion: 0.33
Nodes (6): Constat et résolution, Contrôles effectués par l'agent principal, Méthode et lectures effectives, Périmètre, Revue EGM — nœuds utilitaires, analyse, effets différés et migration, Résultat

### Community 137 - "Non publié"
Cohesion: 0.40
Nodes (5): Changelog de Resolver, Documentation, Fonctionnalités présentes dans le socle actuel, Non publié, Repères de compatibilité pour l'adoption

### Community 138 - "Diagnostics, traces et provenance"
Cohesion: 0.40
Nodes (5): Diagnostics, traces et provenance, Erreurs typées, Explication et visualiseur existant, Export du programme et correspondance source, Métadonnées et provenance après fusion

### Community 139 - "VmCompilationErrorObject"
Cohesion: 0.50
Nodes (4): VmCompilationErrorObject, VmJsonSyntaxErrorObject, VmMissingFieldErrorObject, Field

## Knowledge Gaps
- **459 isolated node(s):** `Code`, `Kind`, `Message`, `Method`, `Field` (+454 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1117 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `VMRuntime` connect `system_runtime_compilerservices` to `IOpcode`, `system_collections_generic`, `VmValueCastException`, `OpcodeId`, `Operators`, `VM`, `ConversionTable.ConversionTable`, `ExecuteInstructionGenerator.cs`, `ValueType`, `VmNodeDefinition`, `VmNodeCompilationContext`, `VmNodeCatalog`, `DefaultExposedMethods.RegisterDefaults`, `VmEngine`, `VmError`, `ScriptVector2`, `docs/README.md`, `system_text_json`, `OpcodeAttribute`?**
  _High betweenness centrality (0.135) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `DynValue` (e.g. with `Points recoupés avec l'existant` and `Tables par invocation, références et concurrence`) actually correct?**
  _`DynValue` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Code`, `Kind`, `Message` to the rest of the system?**
  _459 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `IOpcode` be split into smaller, more focused modules?**
  _Cohesion score 0.04600301659125189 - nodes in this community are weakly interconnected._
- **Why does `VM` connect `VM` to `VmValueCastException`, `VmExplanation`, `DynValueConverter.FromVariant`, `docs/README.md`, `VmJsonObject`, `IVmHostObjects`, `VmEngine`, `VmExecutionResultObject`, `VmExecutionOptions`, `VmTraceNode`, `VmNodeDefinition`, `CompiledScript`, `IReadOnlyList`, `DynValue`, `Program`, `VmValueSnapshot`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `VM` (e.g. with `Points recoupés avec l'existant` and `VmEngine.Execute()`) actually correct?**
  _`VM` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `OpcodeId` be split into smaller, more focused modules?**
  _Cohesion score 0.038461538461538464 - nodes in this community are weakly interconnected._