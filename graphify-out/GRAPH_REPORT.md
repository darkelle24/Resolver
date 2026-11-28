# Graph Report - Resolver  (2026-11-28)

## Corpus Check
- 161 files · ~53,316 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 54 file(s) not represented in the graph (top: .uid 45, (none) 5, .props 2)
- WARNING: 54 of 215 files seen (25%) have no supported extractor and are missing from this graph entirely. It may look complete while representing only part of the codebase.

## Summary
- 1680 nodes · 3890 edges · 91 communities (71 shown, 20 thin omitted)
- Extraction: 86% EXTRACTED · 14% INFERRED · 0% AMBIGUOUS · INFERRED: 537 edges (avg confidence: 0.83)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e17107b9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- VM
- system_collections_generic
- ScriptColor
- OpcodeId
- Program
- DynValue
- ValueType
- VmJsonObject
- VmNodeParameterDefinition
- publish
- VmErrors.cs
- VmJsonCompiler
- VMRuntime
- Type
- IOpcode
- VmNodeRegistry
- VmEngineNode
- ExecuteInstructionGenerator
- RuleNodeMeta
- Resolver : compilation de fragments JSON et VM de modding
- VmTraceNode
- VmNodeDefinition
- VmTraceInputObject
- DefaultExposedMethods.RegisterDefaults
- VmRuntimeFault
- VmNodeDefinitionObject
- VmNodeInputDefinition
- CompiledScript
- VmNodeInfo
- ConversionTable.ConversionTable
- VmValueSnapshot
- VmBytecodeInstructionContext
- system_text_json
- VmNodeCompilationContext
- VmCompiledScriptObject
- VmSourceLocationObject
- VmExplanation
- VmNodeParameterDefinitionObject
- InputFieldAttribute
- IReadOnlyList
- Resolver.Core.csproj
- VM.Execute
- VmEngine
- VmJsonObject
- VmExecutionOptions
- ConsoleLogSystem
- VmNodeOutputDefinition
- VmNodeKind
- VmExplanationObject
- RuleNodeProcessor.ProcessJson
- RuleNode
- RefCounted
- Static fragment validation
- VmValueCastException
- VmExecutionResultObject
- VmNodeInputDefinitionObject
- VmErrorObject.Wrap
- VmNodeSyntax
- VmNodeCatalogObject
- VmValidationResult
- VmSourceLocation
- VariadicInputAttribute
- Array
- Program
- VmFragmentValidator.Expression
- Compilation.Expression
- ValidationContext
- VmExecutionError
- ConversionTable
- VmFragmentJson.Write
- Resolver.Godot.Smoke.csproj
- AGENTS.md
- RefCounted
- OpcodeAttribute
- VmCompilationResult
- Corrections de l’audit et vérification EGM
- VmJsonInstructionObject
- ScriptVector3
- Frame
- VmTraceNodeObject
- RuleNode.cs
- ClampOpcode.Execute
- StaticFieldAttribute
- VmJsonObject.ToJson
- EGM review: static fragment validation
- VmBytecodeInstructionObject

## God Nodes (most connected - your core abstractions)
1. `DynValue` - 112 edges
2. `VMRuntime` - 88 edges
3. `VM` - 86 edges
4. `OpcodeId` - 56 edges
5. `IOpcode` - 50 edges
6. `ValueType` - 46 edges
7. `VmNodeDefinition` - 36 edges
8. `CompiledScript` - 36 edges
9. `VMRuntime.GodotApi` - 34 edges
10. `VmEngine` - 31 edges

## Surprising Connections (you probably didn't know these)
- `Frontières` --references--> `VmNodeRegistry`  [INFERRED]
  docs/ARCHITECTURE.md → src/central/nodes/VmNodeRegistry.cs
- `Où intervenir` --references--> `RuleNodeProcessor`  [INFERRED]
  docs/ARCHITECTURE.md → src/central/rule_node_system/RuleNodeProcessor.cs
- `Architecture et contribution` --references--> `VmJsonCompiler`  [INFERRED]
  docs/ARCHITECTURE.md → src/central/compiler/VmJsonCompiler.cs
- `Architecture et contribution` --references--> `CompiledScript`  [INFERRED]
  docs/ARCHITECTURE.md → src/central/runtime/Program.cs
- `Architecture : ce qui fonctionne bien` --references--> `RuleNodeProcessor`  [INFERRED]
  AUDIT_REPO.md → src/central/rule_node_system/RuleNodeProcessor.cs

## Import Cycles
- None detected.

## Communities (91 total, 20 thin omitted)

### Community 2 - "ScriptColor"
Cohesion: 0.06
Nodes (5): ValueUnion, ScriptVector2, ScriptVector2I, ScriptVector3I, GodotScriptConversions

### Community 3 - "OpcodeId"
Cohesion: 0.04
Nodes (49): OpcodeId, Add, ArrayConcat, ArrayContains, ArrayGet, ArrayLength, ArrayPush, ArrayRemoveAt (+41 more)

### Community 4 - "Program"
Cohesion: 0.14
Nodes (11): Assembler, ArrayContainsOpcode, ArrayGetOpcode, ArrayRemoveAtOpcode, ArraySetOpcode, MakeArrayOpcode, JumpIfFalseOpcode, JumpIfTrueOpcode (+3 more)

### Community 5 - "DynValue"
Cohesion: 0.10
Nodes (9): VmNodeArguments, Inputs, Parameters, DynValue, IsArray, IsDict, IsNull, RefValue (+1 more)

### Community 6 - "ValueType"
Cohesion: 0.06
Nodes (27): EqualOperator, NotEqualOperator, GreaterOrEqualOperator, GreaterThanOperator, LessOrEqualOperator, LessThanOperator, AdditionOperator, DivisionOperator (+19 more)

### Community 7 - "VmJsonObject"
Cohesion: 0.20
Nodes (8): VmDivisionByZeroError, VmHostCallError, Method, VmTypeMismatchError, ActualType, ExpectedType, VmVariableNotFoundError, VariableName

### Community 8 - "VmNodeParameterDefinition"
Cohesion: 0.22
Nodes (9): VmNodeParameterDefinition, AcceptedTypes, DefaultValue, Description, EnumValues, HasDefault, MinLength, Name (+1 more)

### Community 9 - "publish"
Cohesion: 0.07
Nodes (33): NUGET_API_KEY, jobs, package, publish, name, on, pull_request, push (+25 more)

### Community 10 - "VmErrors.cs"
Cohesion: 0.23
Nodes (10): VmCompilationError, Kind, VmCompileFault, Error, VmError, Code, Kind, Message (+2 more)

### Community 13 - "Type"
Cohesion: 0.15
Nodes (6): VmJson, ErrorConverter, ErrorConverterFactory, TraceConverterFactory, TraceInputConverter, ExposedMethodRegistry

### Community 14 - "IOpcode"
Cohesion: 0.06
Nodes (32): IOpcode, ArrayLengthOpcode, EqOpcode, GeOpcode, InRangeOpcode, LeOpcode, NeqOpcode, AssertBoolOpcode (+24 more)

### Community 15 - "VmNodeRegistry"
Cohesion: 0.27
Nodes (3): VmNodeRegistration, VmNodeRegistry, VmNodeRegistrySnapshot

### Community 16 - "VmEngineNode"
Cohesion: 0.05
Nodes (22): DynValueConverter, GodotJsonFragment, VmCompilationMetadataObject, RootPath, ScriptId, SourceFile, SourceMap, Tags (+14 more)

### Community 17 - "ExecuteInstructionGenerator"
Cohesion: 0.14
Nodes (3): ExecuteInstructionGenerator, OpcodeTypeReceiver, CandidateTypes

### Community 18 - "RuleNodeMeta"
Cohesion: 0.13
Nodes (15): FieldMeta, AcceptedTypes, AllowedValues, DefaultValue, Description, Name, Required, SkipAutoValidation (+7 more)

### Community 19 - "Resolver : compilation de fragments JSON et VM de modding"
Cohesion: 0.08
Nodes (25): Ajouter un nœud de contrôle de flux en C#, Ajouter un nœud depuis GDScript, Ajouter un nœud en C#, Cache et changement du JSON, Catalogue JSON des nœuds disponibles, Compiler seulement onAttack depuis GDScript, Contrat du catalogue, format_version = 1, Distribution NuGet (+17 more)

### Community 20 - "VmTraceNode"
Cohesion: 0.13
Nodes (18): VmTraceChild, Node, VmTraceInput, VmTraceLiteral, Value, VmTraceNode, Error, ExecutionId (+10 more)

### Community 21 - "VmNodeDefinition"
Cohesion: 0.10
Nodes (18): IVmJsonNode, Definition, IVmJsonNodeCompiler, Definition, VmNodeDefinition, Aliases, Category, Deprecated (+10 more)

### Community 22 - "VmTraceInputObject"
Cohesion: 0.24
Nodes (6): Tree, VmTraceInputObject, Kind, Node, Occurrences, Inputs

### Community 24 - "VmRuntimeFault"
Cohesion: 0.15
Nodes (8): VmRuntimeFault, Code, Detail, ArrayConcatOpcode, ArrayPushOpcode, NewArrayOpcode, NewDictOpcode, AddOpcode

### Community 25 - "VmNodeDefinitionObject"
Cohesion: 0.13
Nodes (14): VmNodeDefinitionObject, Aliases, Category, Deprecated, Description, Evaluation, ExamplesJson, Inputs (+6 more)

### Community 26 - "VmNodeInputDefinition"
Cohesion: 0.15
Nodes (12): VmBuiltinNodes, LiteralTypes, VmNodeInputDefinition, AcceptedTypes, DefaultValue, Description, HasDefault, MinItems (+4 more)

### Community 27 - "CompiledScript"
Cohesion: 0.11
Nodes (17): CompiledScript, Bytecode, CompilerVersion, FormatVersion, Id, InstructionCount, IsFragment, Metadata (+9 more)

### Community 28 - "VmNodeInfo"
Cohesion: 0.17
Nodes (11): VmNodeInfo, Id, InputNames, InputTypes, Operation, OutputTypes, Parameters, ParentInput (+3 more)

### Community 30 - "VmValueSnapshot"
Cohesion: 0.20
Nodes (8): Inputs, Inputs, Literal, Output, VmValueSnapshotObject, Truncated, Type, Value

### Community 31 - "VmBytecodeInstructionContext"
Cohesion: 0.25
Nodes (6): VmBytecodeInstructionContext, Inputs, InstructionIndex, Opcode, Operands, BytecodeInstruction

### Community 33 - "VmNodeCompilationContext"
Cohesion: 0.21
Nodes (4): VmNodeCompilationContext, Definition, Parameters, Position

### Community 34 - "VmCompiledScriptObject"
Cohesion: 0.12
Nodes (10): VmCompiledScriptObject, Id, InstructionCount, IsFragment, MetadataHash, RegistryHash, RegistryVersion, RootPath (+2 more)

### Community 35 - "VmSourceLocationObject"
Cohesion: 0.14
Nodes (12): VmErrorObject, Code, Kind, Message, Source, VmSourceLocationObject, ByteColumn, File (+4 more)

### Community 36 - "VmExplanation"
Cohesion: 0.14
Nodes (13): VmExplanation, FormatVersion, IsFragment, MetadataHash, RegistryHash, RegistryVersion, RootPath, Script (+5 more)

### Community 37 - "VmNodeParameterDefinitionObject"
Cohesion: 0.20
Nodes (9): VmNodeParameterDefinitionObject, AcceptedTypes, DefaultValueJson, Description, EnumValues, HasDefault, MinLength, Name (+1 more)

### Community 38 - "InputFieldAttribute"
Cohesion: 0.13
Nodes (11): ExposedToVM, InputFieldAttribute, AcceptedTypes, Description, Name, Required, SkipAutoValidation, RuleNodeTypeAttribute (+3 more)

### Community 39 - "IReadOnlyList"
Cohesion: 0.06
Nodes (19): A1 — P1 — Plusieurs méthodes Godot autorisées par défaut sont inutilisables, A2 — P2 — Le README étend trop la portée des limites de taille, A3 — P2 — Les capacités accordées aux objets Godot doivent être explicites, A4 — P2 avant publication publique — Licence et métadonnées à décider, A5 — P3 — La procédure de montée de version oublie le workflow, A6 — P3 — La vérification locale d’un paquet peut réutiliser une ancienne version, Audit du dépôt Resolver, Avis général (+11 more)

### Community 40 - "Resolver.Core.csproj"
Cohesion: 0.13
Nodes (11): net10.0, Microsoft.NET.Sdk, net10.0, netstandard2.0, Microsoft.NET.Sdk, Darkelle.Resolver.Core ([$(Version)]), Microsoft.CodeAnalysis.Analyzers (3.3.4), Microsoft.CodeAnalysis.CSharp (4.8.0) (+3 more)

### Community 42 - "VmEngine"
Cohesion: 0.09
Nodes (11): Architecture et contribution, Frontières, Valider une modification, VmEngine, Nodes, Dictionary, AddPercentNode, Definition (+3 more)

### Community 43 - "VmJsonObject"
Cohesion: 0.10
Nodes (16): VmJsonObject, VmLiteralTypeDefinition, Components, Description, Tag, VmNodeCatalog, FormatVersion, LiteralTypes (+8 more)

### Community 44 - "VmExecutionOptions"
Cohesion: 0.13
Nodes (14): VmExecutionOptions, Explain, MaxAllocatedValues, MaxCollectionItems, MaxInstructions, MaxStringLength, MaxTraceSteps, VmExecutionOptionsObject (+6 more)

### Community 45 - "ConsoleLogSystem"
Cohesion: 0.06
Nodes (17): VMRuntime.Logging, VMRuntime.Errors, VMException, Initializer, GodotLogSystem, GodotPrintSystem, ILogSystem, IPrintSystem (+9 more)

### Community 46 - "VmNodeOutputDefinition"
Cohesion: 0.22
Nodes (8): VmNodeOutputDefinition, Description, Inference, Types, VmNodeOutputDefinitionObject, Description, Inference, Types

### Community 47 - "VmNodeKind"
Cohesion: 0.14
Nodes (14): VmNodeKind, And, Array, Call, Callback, Constant, CustomCompiler, If (+6 more)

### Community 48 - "VmExplanationObject"
Cohesion: 0.15
Nodes (12): VmExplanationObject, FormatVersion, IsFragment, MetadataHash, RegistryHash, RegistryVersion, RootPath, Script (+4 more)

### Community 49 - "RuleNodeProcessor.ProcessJson"
Cohesion: 0.24
Nodes (4): RuleParseException, RuleNodeFactory, VmCompilationException, Error

### Community 50 - "RuleNode"
Cohesion: 0.33
Nodes (3): RuleNode, JsonPath, NodeId

### Community 51 - "RefCounted"
Cohesion: 0.22
Nodes (6): Metadata, VmSourceOriginObject, ByteColumn, File, Line, Path

### Community 52 - "Static fragment validation"
Cohesion: 0.29
Nodes (6): Alternatives and limits, Analysis and error handling, Changed files, Purpose and contract, Static fragment validation, Verification

### Community 53 - "VmValueCastException"
Cohesion: 0.19
Nodes (5): VmValueCastException, ActualType, ExpectedType, NegateOperator, UnaryOperator

### Community 54 - "VmExecutionResultObject"
Cohesion: 0.16
Nodes (5): VmExecutionResultObject, Error, Explanation, Success, Value

### Community 55 - "VmNodeInputDefinitionObject"
Cohesion: 0.15
Nodes (11): NodeDefinitionJson, VmNodeInputDefinitionObject, AcceptedTypes, DefaultValueJson, Description, HasDefault, MinItems, Name (+3 more)

### Community 56 - "VmErrorObject.Wrap"
Cohesion: 0.21
Nodes (13): VmCompilationErrorObject, VmDivisionByZeroErrorObject, VmExecutionErrorObject, VmHostCallErrorObject, Method, VmJsonSyntaxErrorObject, VmMissingFieldErrorObject, Field (+5 more)

### Community 57 - "VmNodeSyntax"
Cohesion: 0.15
Nodes (13): VmNodeSyntax, AllowDirectInputs, AllowParametersInInputContainer, AllowUnknownFields, CanonicalParameterPlacement, FieldNamesCaseSensitive, InputContainer, InputOrder (+5 more)

### Community 58 - "VmNodeCatalogObject"
Cohesion: 0.22
Nodes (6): VmNodeCatalogObject, FormatVersion, LiteralTypes, RegistryHash, RegistryVersion, ValueTypes

### Community 59 - "VmValidationResult"
Cohesion: 0.20
Nodes (8): VmContextSchema, ResultTypes, Variables, VmValidationResult, Diagnostics, InferredTypes, Success, Truncated

### Community 60 - "VmSourceLocation"
Cohesion: 0.11
Nodes (16): LocatedJson, File, Root, VmCompilationMetadata, EffectiveId, RootPath, ScriptId, SourceFile (+8 more)

### Community 61 - "VariadicInputAttribute"
Cohesion: 0.18
Nodes (9): Architecture : ce qui fonctionne bien, Où intervenir, RuleNodeProcessor, VariadicInputAttribute, AcceptedTypes, Description, Name, Required (+1 more)

### Community 62 - "Array"
Cohesion: 0.20
Nodes (5): VmLiteralTypeDefinitionObject, Components, Description, Tag, Nodes

### Community 63 - "Program"
Cohesion: 0.14
Nodes (9): VmNodeCallBinding, Program, Constants, Count, NodeBindings, Nodes, OpcodeList, Sources (+1 more)

### Community 65 - "Compilation.Expression"
Cohesion: 0.12
Nodes (7): ChildExpression, Compilation, Program, VmJsonSyntax, VmMissingFieldError, Field, VmBoundNodeInput

### Community 66 - "ValidationContext"
Cohesion: 0.43
Nodes (4): ValidationContext, Errors, HasErrors, ValidationError

### Community 67 - "VmExecutionError"
Cohesion: 0.18
Nodes (10): VmExecutionError, BytecodeInstruction, JsonInstruction, Kind, VmExecutionResult, Error, Explanation, Success (+2 more)

### Community 70 - "Resolver.Godot.Smoke.csproj"
Cohesion: 0.50
Nodes (3): Darkelle.Resolver.Godot ([$(Version)]), net10.0, Godot.NET.Sdk/4.7.2

### Community 73 - "RefCounted"
Cohesion: 0.22
Nodes (5): VmNodeRegistrationResultObject, Error, Success, PackageProbe, EngineType

### Community 75 - "VmCompilationResult"
Cohesion: 0.18
Nodes (8): VmCompilationResult, Error, Script, Success, VmCompilationResultObject, Error, Script, Success

### Community 76 - "Corrections de l’audit et vérification EGM"
Cohesion: 0.33
Nodes (6): Améliorations différées, Corrections, Corrections de l’audit et vérification EGM, Revue indépendante après corrections, Résultat, Validations exécutées

### Community 77 - "VmJsonInstructionObject"
Cohesion: 0.15
Nodes (9): VmJsonInstructionContext, Inputs, Operation, Path, VmValueSnapshot, Truncated, Type, Value (+1 more)

### Community 79 - "Frame"
Cohesion: 0.33
Nodes (5): Frame, Info, StackBase, Trace, Values

### Community 80 - "VmTraceNodeObject"
Cohesion: 0.22
Nodes (8): VmTraceNodeObject, Error, ExecutionId, NodeId, Operation, Path, SelectedBranch, Status

### Community 82 - "ClampOpcode.Execute"
Cohesion: 0.25
Nodes (3): GtOpcode, LtOpcode, ClampOpcode

### Community 83 - "StaticFieldAttribute"
Cohesion: 0.25
Nodes (7): StaticFieldAttribute, AllowedValues, DefaultValue, Description, Name, Required, SkipAutoValidation

### Community 84 - "VmJsonObject.ToJson"
Cohesion: 0.33
Nodes (3): VmJsonInstructionObject, Operation, Path

### Community 86 - "EGM review: static fragment validation"
Cohesion: 0.33
Nodes (5): EGM review: static fragment validation, Executed verification, Findings and resolution, Remaining limits, Round status

### Community 88 - "VmBytecodeInstructionObject"
Cohesion: 0.40
Nodes (4): VmBytecodeInstructionObject, InstructionIndex, Opcode, Operands

## Knowledge Gaps
- **444 isolated node(s):** `Code`, `Detail`, `Host`, `ActualType`, `ExpectedType` (+439 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 624 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `VMRuntime` connect `VMRuntime` to `system_text_json`, `VmNodeCompilationContext`, `ScriptColor`, `OpcodeId`, `Program`, `ConversionTable`, `system_collections_generic`, `IReadOnlyList`, `ValueType`, `VM.Execute`, `OpcodeAttribute`, `IOpcode`, `RuleNode.cs`, `VmValueCastException`, `AUDIT_REPO.md`, `ExecuteInstructionGenerator.cs`?**
  _High betweenness centrality (0.138) - this node is a cross-community bridge._
- **What connects `Code`, `Detail`, `Host` to the rest of the system?**
  _444 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ScriptColor` be split into smaller, more focused modules?**
  _Cohesion score 0.06341463414634146 - nodes in this community are weakly interconnected._
- **Why does `VM` connect `VM` to `Program`, `VmExplanation`, `DynValue`, `IReadOnlyList`, `VmJsonObject`, `VM.Execute`, `VmEngine`, `VmExecutionOptions`, `VmJsonInstructionObject`, `Frame`, `VmEngineNode`, `ClampOpcode.Execute`, `VmRuntimeFault`, `AUDIT_REPO.md`, `CompiledScript`, `Program`?**
  _High betweenness centrality (0.129) - this node is a cross-community bridge._
- **Should `OpcodeId` be split into smaller, more focused modules?**
  _Cohesion score 0.04 - nodes in this community are weakly interconnected._
- **Why does `DynValue` connect `DynValue` to `VM`, `VmNodeCompilationContext`, `Compilation.Expression`, `VmExecutionError`, `ScriptColor`, `ValueType`, `IReadOnlyList`, `VM.Execute`, `ScriptVector3`, `VmNodeRegistry`, `VmEngineNode`, `ClampOpcode.Execute`, `VmNodeDefinition`, `VmValueCastException`, `VmRuntimeFault`, `ConversionTable.ConversionTable`, `Program`?**
  _High betweenness centrality (0.107) - this node is a cross-community bridge._
- **Should `Program` be split into smaller, more focused modules?**
  _Cohesion score 0.14126984126984127 - nodes in this community are weakly interconnected._