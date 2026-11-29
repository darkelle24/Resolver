# Catalogue et extensions du jeu

[Nomenclature des termes](<NOMENCLATURE.md>)

[Sommaire](README.md) · [Langage](LANGUAGE.md) · [Sécurité](SECURITY.md)

## Catalogue JSON des nœuds disponibles

Le [catalogue](NOMENCLATURE.md#catalogue) est produit par le [registre](NOMENCLATURE.md#registre) qui sert à [compiler](NOMENCLATURE.md#compilation) les scripts.
Il contient les 43 [nœuds](NOMENCLATURE.md#noeud) intégrés et les nœuds du projet enregistrés sur cette
instance de moteur. La définition d'un nœud fournit aussi sa documentation.

Depuis [GDScript](NOMENCLATURE.md#godot-gdscript) :

~~~gdscript
var catalog_json = engine.GetNodeCatalogJson()
print(catalog_json)

var catalog = engine.GetNodeCatalog()
for node in catalog.Nodes:
    print(node.Operation, " ", node.Description, " ", node.Output.Types)
~~~

Depuis [C#](NOMENCLATURE.md#csharp-lua) :

~~~csharp
VmNodeCatalog catalog = engine.GetNodeCatalog();
string json = engine.GetNodeCatalogJson();
~~~

[Catalogue JSON intégré prêt à consommer](node_catalog.json).
Ce fichier est un export du registre par défaut ; l'[API](NOMENCLATURE.md#api) du moteur exporte aussi
les extensions effectivement enregistrées dans votre jeu.

### Contrat du catalogue, format_version = 1

| Champ racine | Contenu |
|---|---|
| [format_version](NOMENCLATURE.md#format-version) | Version du contrat [JSON](NOMENCLATURE.md#json) du catalogue. |
| [registry_version](NOMENCLATURE.md#versions-registre) | Révision du registre dans cette instance du moteur. |
| registry_hash | [Empreinte](NOMENCLATURE.md#empreinte) de ses définitions, types [littéraux](NOMENCLATURE.md#constante) et conventions de syntaxe. |
| syntax | Champs operation/type, conteneur [inputs](NOMENCLATURE.md#entrees-parametres), placement des paramètres, ordre d'évaluation et formes abrégées. |
| value_types | Identifiants des [types VM](NOMENCLATURE.md#dynvalue) acceptés dans les contrats. |
| literal_types | Tags $type disponibles et définition de leurs composantes. |
| nodes | Liste triée des définitions disponibles. |

Chaque entrée nodes est une VmNodeDefinition :

| Champ | Contenu |
|---|---|
| operation | Identifiant [canonique](NOMENCLATURE.md#alias), par exemple multiply ou project:deal_damage. |
| title, category, description | Texte affiché et regroupement pour l'éditeur. |
| version | Version du contrat propre à ce nœud. |
| aliases | Autres noms reconnus par le compilateur. |
| inputs | Expressions enfants, avec nom, description, accepted_types, required, [variadic](NOMENCLATURE.md#variadique), min_items, null_as_empty, has_default et default_value. |
| parameters | Valeurs littérales de compilation : nom, description, accepted_types, required, min_length, enum_values, has_default et default_value. |
| output | Types possibles, description et règle d'inférence. |
| examples | Exemples JSON de la forme attendue. |
| evaluation | [eager](NOMENCLATURE.md#evaluation), literal, variable, conditional, short_circuit, loop, sequence ou custom. |
| deprecated | Indication destinée à l'éditeur. |
| origin | builtin ou project. |

Les types sont les identifiants en minuscules de la [VM](NOMENCLATURE.md#vm), ou any. Une entrée
variadic représente un tableau d'expressions, ordonné comme dans le JSON.
L'ordre des entrées scalaires est celui de la définition du nœud.

Dans le JSON d'un script, les paramètres littéraux sont normalement placés
directement sur l'opération ; les expressions sont placées dans inputs.
Le compilateur accepte aussi les entrées directement et les paramètres sous
inputs. Il rejette un même champ fourni aux deux endroits.

Un tableau JSON littéral est une constante. Pour évaluer ses éléments comme
des expressions, utiliser le nœud array ou une entrée variadic.

has_default distingue une absence de défaut d'un défaut JSON explicitement null.
Une entrée [scalaire](NOMENCLATURE.md#collections) facultative omise produit Null ; une entrée variadique
facultative omise produit une liste vide. Fournir un défaut compatible avec les
types acceptés si la valeur Null ne convient pas.

Les types des [callbacks](NOMENCLATURE.md#callback) et compilateurs de projet sont vérifiés à l'exécution.
Les opérateurs intégrés conservent les règles de [promotion](NOMENCLATURE.md#conversion) de la VM ; certaines
combinaisons de types restent des erreurs même lorsque chaque type isolé est
listé comme entrée possible.

array_contains accepte une valeur simple ou un tableau de valeurs à rechercher.
Son paramètre littéral mode vaut "any" par défaut, ou "all" pour exiger toutes les valeurs.

Pour régénérer le fichier des nœuds intégrés :

~~~text
dotnet run --project tests/Resolver.Tests.csproj -- --export-node-catalog docs/node_catalog.json
~~~

Le jeu peut sauvegarder GetNodeCatalogJson() après ses enregistrements pour
produire un catalogue contenant ses nœuds spécifiques. Le transport [HTTP](NOMENCLATURE.md#http) vers
le futur éditeur peut utiliser directement cette chaîne JSON.

Un [handle](NOMENCLATURE.md#handle) compilé expose aussi GetNodeCatalogJson() : il conserve le catalogue
exact de sa compilation, même après une mise à jour du registre. Ce [snapshot](NOMENCLATURE.md#snapshot)
correspond aux champs registry_version/registry_hash de son explication.

## Ajouter un nœud en C#

Un nœud courant est une classe implémentant IVmJsonNode. La même définition
décrit ses entrées et produit la documentation exportée :

~~~csharp
using System.Text.Json;
using VMRuntime;

public sealed class AddPercentNode : IVmJsonNode
{
    public VmNodeDefinition Definition => new()
    {
        Operation = "add_percent",
        Title = "Ajouter un pourcentage",
        Category = "project/math",
        Description = "Ajoute un pourcentage à une valeur.",
        Aliases = ["boost"],
        Inputs =
        [
            new() { Name = "value", Description = "Valeur initiale.",
                    AcceptedTypes = ["int", "float"] },
            new() { Name = "percent", Description = "Pourcentage à ajouter.",
                    AcceptedTypes = ["int", "float"] }
        ],
        Output = new() { Types = ["float"], Description = "Valeur ajustée." },
        Examples =
        [
            JsonSerializer.SerializeToElement(new
            {
                operation = "add_percent",
                inputs = new { value = 100, percent = 25 }
            })
        ]
    };

    public DynValue Execute(VmNodeArguments args)
    {
        static float Number(DynValue value) =>
            value.Type == VMRuntime.ValueType.Int
                ? value.AsInt()
                : value.AsFloat();

        return DynValue.FromFloat(
            Number(args.GetInput("value")) *
            (1f + Number(args.GetInput("percent")) / 100f)
        );
    }
}
~~~

Enregistrer l'instance avant de compiler les scripts :

~~~csharp
engine.RegisterNode(new AddPercentNode());
~~~

Le nœud devient compilable immédiatement et apparaît dans GetNodeCatalogJson().
Un callback direct est aussi possible avec RegisterNode(definition, implementation).

Dans un contrôleur C# utilisant [VmEngineNode](NOMENCLATURE.md#moteur), CoreEngine donne accès à ce même
moteur pour enregistrer les classes C#. Cette propriété est réservée à C#.

VmNodeArguments expose GetInput(name), GetInputs(name) pour les entrées
variadiques, et GetParameter(name) pour les paramètres littéraux. Les paramètres
de type collection sont copiés par [invocation](NOMENCLATURE.md#invocation) ; les entrées conservent les
références fournies au moteur.

## Ajouter un nœud depuis GDScript

Les définitions sont aussi des classes Godot éditables :

~~~gdscript
var definition = VmNodeDefinitionObject.new()
definition.Operation = "add_percent"
definition.Title = "Ajouter un pourcentage"
definition.Category = "project/math"
definition.Description = "Ajoute un pourcentage à une valeur."
definition.Output.Types = ["float"]
definition.Output.Description = "Valeur ajustée."
definition.ExamplesJson = '[{"operation":"add_percent","value":100,"percent":25}]'

for input_name in ["value", "percent"]:
    var input = VmNodeInputDefinitionObject.new()
    input.Name = input_name
    input.Description = "Entrée numérique : " + input_name
    input.AcceptedTypes = ["int", "float"]
    definition.Inputs.append(input)

var registration = engine.RegisterNode(
    definition,
    func(inputs: Dictionary, parameters: Dictionary):
        return float(inputs["value"]) * (1.0 + float(inputs["percent"]) / 100.0)
)

if not registration.Success:
    print(registration.Error.ToJson())
~~~

Le callable reçoit deux dictionnaires natifs : inputs et parameters.
Une entrée variadique est accessible comme un tableau sous son nom déclaré.
Les paramètres se déclarent avec VmNodeParameterDefinitionObject ; les défauts
utilisent DefaultValueJson, par exemple '"none"', '0' ou 'null'. ExamplesJson
contient un tableau d'exemples JSON.

Les valeurs natives sont converties selon les règles de DynValueConverter ;
les objets Godot restent des références, les tableaux/dictionnaires sont convertis.

La définition est copiée lors de l'enregistrement. Le nœud conserve son nom
canonique dans l'explication, même si le script utilise un alias.

## Ajouter un nœud de contrôle de flux en C#

Un callback ordinaire est eager : toutes ses entrées sont évaluées avant son
appel. Pour un nœud à branches ou une autre stratégie d'évaluation, implémenter
[IVmJsonNodeCompiler](NOMENCLATURE.md#register-compiler-node) et appeler RegisterCompilerNode(instance).

La définition décrit les entrées, les paramètres et le champ Evaluation.
La méthode Compile reçoit un VmNodeCompilationContext :

- CompileInput(name) compile une entrée et retourne le nombre de valeurs empilées.
- CompileAllInputs() compile toutes les entrées en ordre de définition.
- PushConstant(value) ajoute et charge une constante.
- AddConstant(value) retourne un index de constante pour les opérandes immédiats.
- Emit([opcode](NOMENCLATURE.md#bytecode), a, b, c) émet une instruction associée au nœud JSON courant.
- Position et PatchJump permettent de construire des branches.
- Fail(message, field) retourne un [diagnostic](NOMENCLATURE.md#diagnostic) de compilation localisé.

Les sauts conditionnels immédiats utilisent b: 1, comme les opcodes existants.
Le cadre du nœud et la correspondance source sont ajoutés automatiquement.
Chaque chemin doit laisser exactement une valeur de sortie sur la pile.
Les types déclarés des entrées compilées et de la sortie sont vérifiés.

[L'exemple WhenNode et ses tests](../tests/Program.cs) montrent une branche qui
n'évalue que value ou fallback. Les instructions de cadre et de liaison des
callbacks sont réservées au compilateur. Le contexte est fermé à la fin de Compile.

## Registre, cache et explication

Les identifiants intégrés sont réservés. Une collision de nom ou d'alias est
une erreur d'enregistrement. Un nœud du projet peut être remplacé explicitement
avec replace: true en C#, ou le troisième argument true depuis GDScript.

Chaque modification du registre incrémente registry_version. Une nouvelle
compilation tient compte de cette révision, même lorsque le JSON est identique.
Les handles déjà compilés gardent leur implémentation liée et leur définition.

registry_hash décrit les contrats exportés ; registry_version distingue aussi
le remplacement d'un callback ayant une définition inchangée. La version du
registre et son empreinte sont conservées dans le programme et l'explication.

Les entrées du callback sont évaluées une seule fois. La trace contient le
nœud du projet, ses entrées imbriquées, ses paramètres et son résultat.
Ses erreurs utilisent la hiérarchie existante, avec l'instruction InvokeNode,
les entrées bytecode et la position source. Les valeurs d'entrée d'un callback
sont capturées avant ses éventuelles mutations.

## Objets Godot et fonctions C#/Lua

[IVmHostObjects](NOMENCLATURE.md#hote) est l'unique accès aux objets du jeu dans le cœur.
GodotHostObjects vérifie la validité des objets et utilise [ExposedMethodRegistry](NOMENCLATURE.md#exposed-method-registry)
pour les appels de méthodes. Les noms des méthodes natives Godot sont en
snake_case, par exemple get_name. Les méthodes C# personnalisées conservent
leur nom réellement exposé. Les exclusions du registre sont prioritaires.

Les conversions explicites ToScript()/ToGodot() conservent une seule [DLL](NOMENCLATURE.md#nuget) Core
identique dans les tests et le jeu. Des opérateurs implicites entre les types
Godot et les [shims](NOMENCLATURE.md#shim) ne peuvent pas être ajoutés par un troisième assembly.
Godot [Int64](NOMENCLATURE.md#nombres) vers VM Int32 est vérifié ; StringName devient String.

[RegisterFunction](NOMENCLATURE.md#register-function) expose explicitement un callback C# :

~~~csharp
engine.RegisterFunction("double", args =>
    DynValue.FromInt(args[0].AsInt() * 2));
~~~

Depuis GDScript, RegisterFunction accepte un Callable. Un appel de fonction est
effectué une seule fois ; Explain n'entraîne aucune réexécution. La trace montre
les arguments et le résultat de l'appel. Les calculs internes C#/Lua nécessitent
une [instrumentation](NOMENCLATURE.md#profilage) propre à ce langage.

Aucun interpréteur Lua n'est embarqué : un hôte peut raccorder sa bibliothèque
Lua via RegisterFunction. Les accès Godot doivent être effectués sur un [thread](NOMENCLATURE.md#concurrence)
autorisé par Godot.
