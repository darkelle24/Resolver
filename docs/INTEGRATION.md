# Intégrer Resolver dans un jeu

[Nomenclature des termes](<NOMENCLATURE.md>)

[Sommaire de la documentation](README.md) · [Installation](DISTRIBUTION.md#installer-dans-un-projet-consommateur)

Le jeu fusionne les [mods](NOMENCLATURE.md#mod), sélectionne un [fragment](NOMENCLATURE.md#fragment) d'événement, fournit son [contrat](NOMENCLATURE.md#api) de contexte et conserve le script préparé. [Resolver](NOMENCLATURE.md#resolver) ne découvre pas tous les `onAttack` d'un document et ne possède pas le chargeur du jeu. Utiliser [`PrepareFragment`](NOMENCLATURE.md#preparation) quand le contrat de contexte est disponible ; [`CompileFragment`](NOMENCLATURE.md#compilation) reste disponible pour compiler sans [validation statique](NOMENCLATURE.md#validation) préalable.

Les extraits ci-dessous présentent les mêmes API avec et sans Godot. Les exemples de validation prolongent les objets `engine`, `item` et [`metadata`](NOMENCLATURE.md#provenance) de l'exemple correspondant ; ils ne sont pas des programmes indépendants. Le schéma doit décrire les variables et les résultats réels de votre événement.

## Démarrage C# complet

Cet exemple est un programme de console avec une référence au cœur. Il prépare un événement, vérifie l'échec et exécute le [handle](NOMENCLATURE.md#handle) avec une [trace](NOMENCLATURE.md#explain) ; le résultat est `500`.

```csharp
using VMRuntime;

var engine = new VmEngine();
var schema = new VmContextSchema
{
    Variables = new Dictionary<string, IReadOnlyList<string>>
    {
        ["hp_max_target"] = new[] { "int" }
    },
    ResultTypes = new[] { "int" }
};
var metadata = new VmCompilationMetadata
{
    ScriptId = "items/sword:onAttack",
    SourceFile = "<merged>",
    RootPath = "/onAttack"
};
var preparation = engine.PrepareFragmentJson("""
{
  "operation": "multiply",
  "left": { "variable": "hp_max_target" },
  "right": 10
}
""", schema, metadata);
if (!preparation.Success)
{
    Console.Error.WriteLine(preparation.ExportInspectionJson());
    return;
}
var result = engine.Execute(preparation.Script!,
    new Dictionary<string, DynValue> { ["hp_max_target"] = DynValue.FromInt(50) },
    new VmExecutionOptions { Explain = true });
if (!result.Success)
{
    Console.Error.WriteLine(result.Error!.ToJson());
    return;
}
Console.WriteLine(result.Value.AsInt());
Console.WriteLine(preparation.ExportInspectionJson(result));
```

[`Execute`](NOMENCLATURE.md#invocation) ne reçoit pas le schéma : celui-ci sert à vérifier le script pendant la préparation, sans garantir les types des futures valeurs injectées. Le jeu reste responsable de fournir les bonnes variables à chaque invocation. Pour recharger, garder l'ancien handle tant que la nouvelle préparation n'a pas réussi. La préparation ne lance aucun événement.

## Projets et points d'entrée

- [Resolver.Core](../core/Resolver.Core.csproj) : bibliothèque [.NET](NOMENCLATURE.md#dotnet-clr) 10 sans Godot.
- [VmEngine](../src/central/runtime/VmEngine.cs) : API [C#](NOMENCLATURE.md#csharp-lua) indépendante du moteur.
- [VmEngineNode](../src/godot/VmEngineNode.cs) : API Godot/GDScript.
- [VmCompilationMetadata](../src/central/compiler/VmCompilationMetadata.cs) :
  identifiant, chemin du fragment, provenance et étiquettes de l'application.
- [Resolver.Godot.props](../Resolver.Godot.props) : inclut l'[adaptateur](NOMENCLATURE.md#facade) dans l'[assembly](NOMENCLATURE.md#nuget)
  principal [Godot](NOMENCLATURE.md#godot-gdscript) et référence le cœur. Les autres sources restent exclues de cet
  assembly, notamment le générateur et les tests.
- [Resolver.csproj](../Resolver.csproj) : compilation autonome de l'adaptateur.

L'import [MSBuild](NOMENCLATURE.md#build-msbuild) garantit que les chemins des scripts C# exposés à GDScript sont
générés relativement au projet Godot du jeu, tandis que le cœur reste une DLL
indépendante.

## Compiler seulement onAttack depuis GDScript

Le [dictionnaire](NOMENCLATURE.md#collections) item est déjà produit par votre chargeur/fusionneur.
[Exemple complet d'item](../examples/sword.json) : name et price sont des données ;
onAttack est une expression.

Dans votre fonction de chargement :

~~~gdscript
const EngineScript = preload("res://addons/resolver/src/godot/VmEngineNode.cs")
const MetadataScript = preload("res://addons/resolver/src/godot/VmCompilationMetadataObject.cs")
const OptionsScript = preload("res://addons/resolver/src/godot/VmExecutionOptionsObject.cs")

var engine = EngineScript.new()
var item = {
    "name": "Excalibur",
    "price": "10",
    "onAttack": {
        "operation": "multiply",
        "inputs": {
            "left": {"operation": "read_variable", "name": "hp_max_target"},
            "right": 10
        }
    }
}

var metadata = MetadataScript.new()
metadata.ScriptId = "items/sword:onAttack"
metadata.SourceFile = "<merged>"
metadata.RootPath = "/onAttack"
metadata.Tags["item_id"] = "sword"

# Une fois après la fusion. Seul ce sous-arbre est transmis au compilateur.
var compilation = engine.CompileFragment(item["onAttack"], metadata)
if not compilation.Success:
    print(compilation.Error.ToJson())
    return

var attack_script = compilation.Script

# Pendant le jeu : aucun accès fichier et aucun parsing JSON.
var result = engine.Execute(attack_script, {"hp_max_target": 50})
if result.Success:
    print(result.Value) # 500
else:
    print(result.Error.ToJson())

var options = OptionsScript.new()
options.Explain = true
options.MaxTraceSteps = 10000
options.MaxInstructions = 1000000

var detailed = engine.Execute(attack_script, {"hp_max_target": 100}, options)
print(detailed.GetExplanationJson())
# Racine : /onAttack ; enfant gauche : /onAttack/inputs/left.
if detailed.Explanation and detailed.Explanation.Tree:
    var left = detailed.Explanation.Tree.Inputs["left"].Node
    print(left.Path, " ", left.Output.Value)

# name et price restent accessibles normalement :
print(item["name"], " ", item["price"])

# Garder ce moteur vivant pour les étapes de validation et préparation ci-dessous.
~~~

Si le document fusionné contient une collection d'items, [RootPath](NOMENCLATURE.md#json-pointer) peut être
"/items/sword/onAttack". Ce chemin est fourni par l'appelant ; le compilateur
ne cherche pas lui-même des champs onAttack dans tout le document.

CompileFragment accepte un dictionnaire/tableau/scalaire [JSON](NOMENCLATURE.md#json) déjà parsé.
Une chaîne est une [constante](NOMENCLATURE.md#constante) de script. Si vous disposez du texte d'un fragment,
utilisez CompileFragmentJson(json_text, metadata).

CompileJson(json_text, source_file, script_id) et LoadAndCompile(path) restent
disponibles pour un document contenant uniquement un script ; ils ne sont pas
nécessaires dans le pipeline de fusion.

Les méthodes sont appelées avec leur casse C# : Execute, ToJson, etc.
Godot ne transmet pas les valeurs par défaut des paramètres C# à GDScript :
la façade déclare de vraies surcharges par nombre d'arguments.

Les erreurs de compilation et d'exécution qui passent par le logger sont journalisées
dans Godot. Les [diagnostics](NOMENCLATURE.md#diagnostic) de validation, y compris ceux d'une préparation rejetée
à cette étape, sont retournés sans cette journalisation automatique. Pour gérer
l'affichage du logger : engine.LogErrors = false. Les diagnostics restent disponibles.

## Utilisation depuis C# sans Godot

~~~csharp
using System.Text.Json.Nodes;
using VMRuntime;
using VMRuntime.Diagnostics;
using VMRuntime.Logging;

var engine = new VmEngine(new TextWriterVmLogger(Console.Error));

// Dans le jeu, ce JsonNode vient déjà du fusionneur.
var item = JsonNode.Parse("""
{
  "name": "Excalibur",
  "price": "10",
  "onAttack": {
    "operation": "multiply",
    "inputs": {
      "left": { "variable": "hp_max_target" },
      "right": 10
    }
  }
}
""")!;

var metadata = new VmCompilationMetadata
{
    ScriptId = "items/sword:onAttack",
    SourceFile = "<merged>",
    RootPath = "/onAttack",
    Tags = new Dictionary<string, string> { ["item_id"] = "sword" }
};

var compilation = engine.CompileFragment(item["onAttack"], metadata);
if (!compilation.Success)
{
    Console.WriteLine(compilation.Error!.ToJson());
    return;
}

var result = engine.Execute(
    compilation.Script!,
    new Dictionary<string, DynValue> { ["hp_max_target"] = DynValue.FromInt(50) },
    new VmExecutionOptions { Explain = true }
);
if (result.Success)
    Console.WriteLine(result.Value.AsInt()); // 500
else if (result.Error is VmVariableNotFoundError missing)
    Console.WriteLine(missing.VariableName);

Console.WriteLine(result.ToJson());
~~~

CompileFragment accepte aussi un JsonElement sélectionné dans un JsonDocument.
Le handle ne conserve pas de référence au document ; il reste valide après sa
libération. Compiler un fragment ne modifie jamais son objet parent.

Le constructeur prépare le moteur ; aucune initialisation globale n'est
nécessaire dans le cœur. Chaque invocation possède sa [pile](NOMENCLATURE.md#pile) et sa table de
variables. Les collections et objets fournis en variables restent des références :
leurs mutations sont intentionnellement visibles pour l'hôte.

## Validation statique d'un événement

`ValidateFragment` et `ValidateFragmentJson` vérifient un fragment avant sa compilation,
avec les variables disponibles pour cet événement et les types de résultat acceptés.
Le même [registre](NOMENCLATURE.md#registre) de [nœuds](NOMENCLATURE.md#noeud) sert à la validation et à la compilation, y compris les
[alias](NOMENCLATURE.md#alias) et les extensions du jeu. Le validateur ne crée pas de programme, ne modifie
pas le [cache](NOMENCLATURE.md#cache) et n'appelle ni les [callbacks](NOMENCLATURE.md#callback) d'exécution ni les compilateurs de projet.

```csharp
var schema = new VmContextSchema
{
    Variables = new Dictionary<string, IReadOnlyList<string>>
    {
        ["hp_max_target"] = new[] { "int" },
        ["damage_scale"] = new[] { "int", "float" }
    },
    ResultTypes = new[] { "int", "float" }
};
var validation = engine.ValidateFragment(item["onAttack"], schema, metadata);
foreach (var diagnostic in validation.Diagnostics)
    Console.WriteLine(diagnostic.ToJson());
if (validation.Success)
    compilation = engine.CompileFragment(item["onAttack"], metadata);
```

Depuis GDScript :

```gdscript
var schema = load("res://addons/resolver/src/godot/VmContextSchemaObject.cs").new()
schema.Variables = {"hp_max_target": "int", "damage_scale": ["int", "float"]}
schema.ResultTypes.clear()
schema.ResultTypes.append("int")
schema.ResultTypes.append("float")
var validation = engine.ValidateFragment(item["onAttack"], schema, metadata)
print(validation.ToJson())
for diagnostic in validation.Diagnostics:
    print(diagnostic.Code, " ", diagnostic.Source.Path)
```

Les noms de variables sont sensibles à la casse ; un schéma vide n'autorise aucune
variable. Les types sont ceux du [catalogue](NOMENCLATURE.md#catalogue), en minuscules (`int`, `float`, `bool`,
`array`, `dictionary`, `object`, etc.), ou [`any`](NOMENCLATURE.md#null-any-unavailable) seul. `ResultTypes` vaut `["any"]`
par défaut. Les contrats sont photographiés pour chaque validation.

Le résultat expose `Success`, `Diagnostics`, [`InferredTypes`](NOMENCLATURE.md#inference) et `Truncated`.
Les diagnostics incluent la syntaxe et les champs requis, les variables inconnues
(`VALIDATION_UNKNOWN_VARIABLE`), les types d'entrée certainement incompatibles
(`VALIDATION_TYPE_MISMATCH`) et le résultat certainement incompatible avec le
contrat (`VALIDATION_RESULT_TYPE`). La provenance suit les mêmes règles que la
compilation. Sans métadonnées, le texte conserve ses lignes et colonnes UTF-8.

L'analyse visite toutes les branches, même celles qui ne seraient pas exécutées.
Elle infère les littéraux, les variables, les promotions arithmétiques, les branches,
les séquences et le résultat nullable des boucles. Une union de types n'est rejetée
que si aucun type possible n'est accepté. Les résultats opaques restent `any` ;
les fonctions hôtes n'ont pas de contrat statique d'arguments dans cette API.
Les règles internes des compilateurs de projet ne sont pas exécutées ni vérifiées.
`Success` signifie qu'aucune erreur statique n'a été trouvée, pas que l'exécution
réussira : les [conversions](NOMENCLATURE.md#conversion) dépendantes des valeurs, divisions par zéro, accès aux
objets et [budgets](NOMENCLATURE.md#budgets) restent contrôlés à l'exécution.

Les erreurs indépendantes sont regroupées jusqu'à 256 diagnostics. Si une autre
erreur dépasse ce plafond, `Truncated` est vrai et l'analyse s'arrête. Les limites
JSON existantes (16 [MiB](NOMENCLATURE.md#mib), profondeur 128, 100 000 expressions) sont conservées.
L'expansion des expressions par défaut enregistrées est aussi limitée à une
profondeur de 128 (`JSON_DEPTH_LIMIT`), même si le JSON du fragment est peu profond.
Une erreur de parsing arrête l'analyse du document. En C#, un schéma invalide est
une erreur d'argument ; dans Godot, il produit un diagnostic `INVALID_ARGUMENT`.
La validation est facultative et ne change pas les API de compilation existantes.

## Préparer un événement et inspecter son calcul

Au chargement des mods, utiliser `PrepareFragment` pour valider le contexte de
l'événement puis le compiler. Le résultat n'expose un `Script` que si les deux
étapes réussissent. Le jeu conserve son ancien handle si le nouveau chargement échoue.
Le chargeur et le fusionneur du jeu restent responsables de sélectionner `onAttack`.

```csharp
var preparation = engine.PrepareFragment(item["onAttack"], schema, metadata);
if (!preparation.Success)
{
    File.WriteAllText("onAttack.inspection.json", preparation.ExportInspectionJson());
    return; // consulter Validation.Diagnostics et CompilationError
}
var attackScript = preparation.Script!;
var execution = engine.Execute(attackScript,
    new Dictionary<string, DynValue> { ["hp_max_target"] = DynValue.FromInt(50) },
    new VmExecutionOptions { Explain = true });
File.WriteAllText("onAttack.inspection.json", preparation.ExportInspectionJson(execution));
```

Depuis GDScript, les méthodes portent les mêmes noms :

```gdscript
var preparation = engine.PrepareFragment(item["onAttack"], schema, metadata)
if not preparation.Success:
    print(preparation.Validation.ToJson())
    if preparation.CompilationError:
        print(preparation.CompilationError.ToJson())
    return
var options = load("res://addons/resolver/src/godot/VmExecutionOptionsObject.cs").new()
options.Explain = true
var execution = engine.Execute(preparation.Script, {"hp_max_target": 50}, options)
var inspection_json = preparation.ExportInspectionJson(execution)
```

[Exemple complet de chargement](../examples/on_attack_loader.gd), aussi livré dans
`res://addons/resolver/examples/on_attack_loader.gd` : validation au chargement,
conservation de l'événement précédent après échec, exécution et export dans `user://`.

En build Godot de débogage, appeler `start_inspection_exchange()` sur ce
chargeur pour armer la prochaine attaque et obtenir le chemin du dossier.
Le sélectionner avec **Receive from game** dans l'application de bureau, puis
jouer l'événement. Le chargeur publie une seule capture. Il retire le fichier
avec `stop_inspection_exchange()` ou `close()`. [Mode d'emploi et limites](../tools/trace-viewer/README.md#receive-the-next-game-inspection).

Pour suivre les attaques successives pendant le jeu, appeler `start_live_inspection_exchange()` et sélectionner le dossier retourné avec **Open → Follow game live** dans Resolver Atelier pour Windows. L’onglet **Inspect** se met à jour à partir de la dernière capture publiée. [Suivi en direct](../tools/trace-viewer/README.md#follow-the-game-live).

L'[inspecteur Angular en anglais](../tools/trace-viewer/README.md) est aussi livré comme
application Windows portable. Double-cliquer sur
`artifacts/trace-viewer/Resolver-Atelier-0.1.0-Windows-x64.exe`, puis utiliser
**Open [inspection](NOMENCLATURE.md#inspection)** pour choisir le JSON. L'application fonctionne hors ligne,
sans Node installé ni serveur à lancer. Pour la construire depuis les sources :

```text
cd tools/trace-viewer
npm ci
npm run package:win
```

Pour développer, `npm start` compile puis ouvre directement l'application ;
`npm run dev` reste disponible pour un aperçu dans le navigateur.
Les six exemples inclus proviennent de vraies
exécutions. Sélectionner une expression affiche ses [entrées](NOMENCLATURE.md#entrees-parametres) et son résultat ;
sélectionner une erreur retrouve son fragment et sa provenance. Le panneau
**Original mod** affiche le fichier original s'il est joint, ou permet de le
charger localement. Les fichiers restent sur l'appareil.

En C#, `ExportInspectionJson(execution, sourceDocuments)` accepte un dictionnaire
`nom du fichier -> texte JSON original`. Depuis GDScript, fournir un
`Dictionary[String, String]` comme second argument. Sans texte original, le nom,
le pointeur et les positions connus restent consultables. L'export n'ouvre aucun
fichier et ne réexécute jamais l'événement. Une exécution jointe doit avoir `Explain`
activé et correspondre exactement au script préparé ; sinon l'export la refuse.

Les traces partielles et les [instantanés](NOMENCLATURE.md#instantane-valeur) tronqués sont signalés. Une expression
absente d'une trace partielle n'est pas déclarée « non exécutée ».
[Contrat d'inspection, limites et vérifications](EVENT_INSPECTION.md).

## Durée de vie et effets d'un événement

Pour mesurer une invocation déjà intégrée, activer `Profile` sur les options de l’appel et utiliser l’export dédié en C# ou en GDScript. [Exemples de profilage et format](RUNTIME.md#profilage-de-la-vm).

Les extraits GDScript de ce guide partagent le même moteur : ne pas appeler `engine.free()` entre compilation, validation, préparation et exécution. Le propriétaire libère le moteur quand il a terminé son usage, par exemple lors de la fermeture du chargeur ; l'exemple `on_attack_loader.gd` expose `close()` pour cela.

Un résultat avec `Success == false` n'annule pas automatiquement les effets hôtes déjà réalisés. Ne pas relancer un événement échoué en supposant que ses effets ont été annulés. Le jeu doit fournir les garanties de [transaction](NOMENCLATURE.md#effet-transaction) ou d'idempotence dont il a besoin ; voir [exécution et effets](RUNTIME.md#effets-déjà-produits-en-cas-déchec).
