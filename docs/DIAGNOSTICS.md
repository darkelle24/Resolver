# Diagnostics, traces et provenance

[Nomenclature des termes](<NOMENCLATURE.md>)

[Sommaire](README.md) · [Contrat des inspections](EVENT_INSPECTION.md) · [Resolver Atelier](../tools/trace-viewer/README.md)

## Métadonnées et provenance après fusion

Les [métadonnées](NOMENCLATURE.md#metadonnees) sont une classe typée, pas des champs à ajouter au langage [JSON](NOMENCLATURE.md#json) :

| Propriété | Signification |
|---|---|
| ScriptId | Identifiant du script ; par défaut [SourceFile](NOMENCLATURE.md#source-map) suivi de RootPath. |
| SourceFile | Identifiant/fichier de repli ; le compilateur ne l'ouvre pas. |
| RootPath | JSON Pointer de l'[expression](NOMENCLATURE.md#fragment) dans le document fusionné. |
| SourceMap | [Dictionnaire](NOMENCLATURE.md#collections) de positions d'origine, indexé par pointeurs relatifs au fragment. |
| Tags | Étiquettes de l'application, par exemple item_id, mod_id ou category. |

SourceMap est facultatif. Pour une expression qui vient d'un fichier identifié,
SourceFile peut contenir ce chemin. Pour un mélange dont l'origine précise n'est
pas connue, conserver "<merged>" évite de désigner arbitrairement le dernier mod.

Le fusionneur peut fournir une origine différente pour chaque entrée :

~~~gdscript
const OriginScript = preload("res://addons/resolver/src/godot/VmSourceOriginObject.cs")

var origin = OriginScript.new()
origin.File = "mods/base/items.json"
origin.Path = "/sword/onAttack/inputs/left"
origin.Line = 42
origin.ByteColumn = 9

metadata.SourceMap["/inputs/left"] = origin
# La clé "" désigne l'origine de la racine du fragment.
~~~

Une entrée SourceMap exacte conserve fichier, chemin, ligne et colonne d'origine.
Une origine d'ancêtre donne le fichier et un préfixe de chemin aux descendants,
mais ne permet pas d'inventer leur ligne : leurs positions restent inconnues.

Après parsing/fusion, les positions de caractères originales ne peuvent pas être
retrouvées par une simple sérialisation. Les positions non fournies valent 0 et
HasPosition est false. Le fusionneur doit enregistrer une provenance par [nœud](NOMENCLATURE.md#noeud)
s'il souhaite des lignes exactes. L'historique file_entries d'un item ne suffit
pas à lui seul à attribuer chaque champ à un fichier et une ligne.

Deux chemins sont distingués :

- Path d'un nœud d'[explication](NOMENCLATURE.md#explain), et Error.JsonInstruction.Path : position dans le
  document fusionné, avec RootPath comme préfixe.
- Source.Path : position dans le fichier original indiqué par Source.File.

Le [handle](NOMENCLATURE.md#handle) conserve une copie indépendante de ces métadonnées. Modifier ensuite
un objet Origin ou le dictionnaire de métadonnées ne change pas un script compilé.

## Erreurs typées

[VmError](../src/central/diagnostics/VmErrors.cs) est la racine commune :

- [VmCompilationError](NOMENCLATURE.md#diagnostic) : syntaxe, champ manquant, type JSON, nombre hors plage,
  opération inconnue, fichier inaccessible.
- VmExecutionError : contexte JSON et [bytecode](NOMENCLATURE.md#bytecode) toujours disponibles.
- Spécialisations : VmJsonSyntaxError, VmMissingFieldError,
  VmVariableNotFoundError, VmTypeMismatchError, VmDivisionByZeroError, VmHostCallError.

Les exceptions de [cast](NOMENCLATURE.md#conversion) internes contiennent l'accesseur, les types attendu/réel
et un aperçu borné. La frontière d'exécution les convertit en diagnostics.
Les erreurs de script sont retournées ; les [contrats](NOMENCLATURE.md#api) [C#](NOMENCLATURE.md#csharp-lua) invalides, tels qu'un
handle [null](NOMENCLATURE.md#null-any-unavailable) ou une option négative, restent des erreurs d'argument. La [façade](NOMENCLATURE.md#facade)
[Godot](NOMENCLATURE.md#godot-gdscript) les retourne sous forme INVALID_ARGUMENT.

Même sans Explain :

~~~json
{
  "kind": "execution",
  "code": "DIVISION_BY_ZERO",
  "message": "An integer divisor was zero.",
  "source": {
    "file": "mods/tax.json",
    "path": "",
    "line": 1,
    "byte_column": 1
  },
  "json_instruction": {
    "operation": "divide",
    "inputs": {
      "left": { "type": "int", "value": 1000, "truncated": false },
      "right": { "type": "int", "value": 0, "truncated": false }
    }
  },
  "bytecode_instruction": {
    "instruction_index": 7,
    "opcode": "Div",
    "operands": { "a": 0, "b": 0, "c": 0 },
    "inputs": {
      "left": { "type": "int", "value": 1000, "truncated": false },
      "right": { "type": "int", "value": 0, "truncated": false }
    }
  }
}
~~~

L'index d'instruction commence à 0 ; les positions connues commencent à 1.
Après fusion, ligne et colonne valent 0 si elles ne sont pas fournies ; HasPosition est false.
La colonne est en octets UTF-8. path est un JSON Pointer RFC 6901 :
la racine est "", les caractères ~ et / dans une clé sont échappés.

Une entrée absente/non évaluée porte type: "unavailable", distinct de Null.
Une clé JSON absente est signalée à l'objet parent et son nom figure dans l'erreur.

Les [entrées](NOMENCLATURE.md#entrees-parametres) bytecode sont capturées avant le dépilement. Une instruction JSON
peut correspondre à plusieurs instructions bytecode et avoir d'autres entrées.

Les erreurs de conversion à la frontière Godot ont instruction_index: -1 et
opcode: "Unavailable", puisqu'aucune instruction bytecode n'a échoué à cet endroit.
Un retour non convertible, notamment une collection cyclique, devient
RESULT_CONVERSION et reste visible à la racine de l'explication.

## Explication et visualiseur existant

L'explication contient [format_version](NOMENCLATURE.md#format-version), script, source_file, [source_hash](NOMENCLATURE.md#identite-source), success,
[truncated](NOMENCLATURE.md#troncature) et tree. Chaque nœud contient son path dans le document fusionné, son operation,
ses inputs imbriqués, son output typé ou null, et son error éventuelle.

- Seules les expressions réellement visitées apparaissent.
- if conserve la condition et la branche choisie, avec selected_branch.
- and/or omettent l'entrée court-circuitée.
- Une erreur est attachée au nœud fautif et aussi au résultat global.
- Les parents interrompus ont status: "aborted" et aucune sortie calculée.
- Une entrée répétée dans une boucle devient un tableau de nœuds, en ordre
  d'exécution. [node_id](NOMENCLATURE.md#occurrence) identifie le nœud compilé ; execution_id identifie le passage.
- Les paramètres fixes sont directement sérialisés, par exemple inputs.name.
  Les valeurs dynamiques sont représentées par les nœuds qui les ont produites.

Côté classes, Inputs contient [VmTraceInput](NOMENCLATURE.md#trace-types) : VmTraceLiteral, VmTraceChild ou
VmTraceOccurrences. Les convertisseurs JSON retirent ces enveloppes afin de
produire la forme imbriquée attendue. La façade expose [Literal](NOMENCLATURE.md#constante), Node ou Occurrences.

MaxTraceSteps limite l'historique enregistré, sans arrêter le calcul.
Le chemin actif vers une erreur est préservé même après cette limite.
[MaxInstructions](NOMENCLATURE.md#budgets) arrête réellement une exécution trop longue.

MaxAllocatedValues borne les [unités d'allocation](NOMENCLATURE.md#allocation) produites par les opérations intégrées
(copies de collections, ajouts, concaténations et arguments). MaxCollectionItems et
MaxStringLength limitent les valeurs sur les chemins contrôlés par la [VM](NOMENCLATURE.md#vm) :
constantes copiées et opérations intégrées. Les [variables injectées](NOMENCLATURE.md#variables) et les retours
de [callbacks](NOMENCLATURE.md#callback) ne sont pas systématiquement validés en taille : une valeur déjà
trop grande peut traverser une expression de lecture. L’hôte reste responsable
de la taille de ses entrées et sorties. Les valeurs par défaut sont
respectivement 1 000 000 unités, 16 384 éléments et 65 536 caractères. Les erreurs
ALLOCATION_LIMIT, COLLECTION_LIMIT et STRING_LIMIT conservent le contexte source.
Les callbacks natifs restent du code de confiance : ces budgets ne constituent pas
une limite de mémoire pour leurs allocations internes.

Les valeurs sont des [instantanés](NOMENCLATURE.md#instantane-valeur) détachés : profondeur maximale 8, 128 éléments
par collection, 4096 valeurs par instantané, 4096 caractères par chaîne. Leur
truncated indique une omission. Les [objets hôtes](NOMENCLATURE.md#hote) sont décrits par leur type [CLR](NOMENCLATURE.md#dotnet-clr),
sans appeler leur ToString ni parcourir leurs propriétés.

L'explication expose aussi root_path, is_fragment et metadata_hash.
[Resolver Atelier](NOMENCLATURE.md#inspector) peut associer les nœuds à l'item fusionné via path, et afficher leur
provenance originale via source. source_hash porte sur le texte du fragment
compilé, pas sur name/price ni sur tout le document fusionné. [GetSourceJson](NOMENCLATURE.md#source-documents)
fournit le [snapshot](NOMENCLATURE.md#snapshot) exact à associer à cette [empreinte](NOMENCLATURE.md#empreinte) ; reformatter ou
resérialiser autrement ce snapshot peut changer son empreinte.
Une absence dans une trace tronquée ne prouve pas que l'expression n'a pas été exécutée.

Le [dossier d'échange de Resolver Atelier](EVENT_INSPECTION.md#receive-an-inspection-from-the-game)
peut aussi recevoir un export d'exécution autonome si Godot refuse les
arguments avant de produire une trace. Le code d'erreur typé reste consultable.

## Export du programme et correspondance source

Le rapport de [profilage de la VM](RUNTIME.md#profilage-de-la-vm) reprend la provenance des nœuds compilés et les coûts connus jusqu’à l’erreur VM. Il s’exporte indépendamment de l’explication et se consulte dans l’onglet **VM profiling** de Resolver Atelier.

CompiledScript.OriginalJson / GetSourceJson restituent le texte compilé :
le texte original pour une entrée textuelle, ou un snapshot du seul fragment
pour une entrée déjà parsée.
ExportProgramJson exporte les instructions avec leur node_id, les constantes
et les métadonnées des nœuds : source, operation, paramètres, parent_node_id,
parent_input et noms des entrées. RootPath, IsFragment, Metadata et MetadataHash
conservent le contexte de sélection et de fusion. [RegistryVersion](NOMENCLATURE.md#versions-registre) et RegistryHash
identifient le [catalogue](NOMENCLATURE.md#catalogue) utilisé ; les liaisons de callbacks sont exportées comme
métadonnées, sans sérialiser leurs délégués.

Cet export est destiné à l'[inspection](NOMENCLATURE.md#inspection) ; il n'est pas un format de chargement
de bytecode depuis une source externe. Les constantes exportées utilisent les
mêmes instantanés bornés que les diagnostics. Le texte original est conservé
pour permettre une recompilation sans perte.
