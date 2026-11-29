# Langage JSON et types

[Nomenclature des termes](<NOMENCLATURE.md>)

[Sommaire](README.md) · [Catalogue et extensions](EXTENSIONS.md) · [Exécution](RUNTIME.md)

## JSON accepté

Une [expression](NOMENCLATURE.md#fragment) peut être une primitive [JSON](NOMENCLATURE.md#json), un tableau constant, une [constante](NOMENCLATURE.md#constante)
explicite, une variable ou une opération. Les opérations acceptent leurs [entrées](NOMENCLATURE.md#entrees-parametres)
directement ou sous un champ inputs. Un même champ nommé ne peut pas être fourni
aux deux endroits simultanément ; des champs distincts peuvent utiliser les deux formes.

~~~json
{
  "operation": "multiply",
  "inputs": {
    "left": { "operation": "read_variable", "name": "population" },
    "right": { "variable": "tax_rate" }
  }
}
~~~

Les formes type: "Const", type: "Add", type: "Mul", etc. restent des [alias](NOMENCLATURE.md#alias) pour
les opérations intégrées. Une constante [dictionnaire](NOMENCLATURE.md#collections) s'écrit explicitement :

~~~json
{ "operation": "constant", "value": { "country": "FRA", "active": true } }
~~~

### Variables locales à une exécution

Cette section décrit les références du cœur C#. À la frontière [GDScript](NOMENCLATURE.md#godot-gdscript), les
collections sont converties ; voir les [différences de références et de concurrence](RUNTIME.md#tables-par-invocation-références-et-concurrence).

[`set_local`](NOMENCLATURE.md#variables) évalue `value` une seule fois, crée ou remplace la variable locale
`name`, puis retourne la valeur affectée. `get_local` lit cette variable.

~~~json
{
  "operation": "sequence",
  "steps": [
    {
      "operation": "set_local",
      "name": "damage",
      "value": {
        "operation": "multiply",
        "left": { "variable": "strength" },
        "right": 2
      }
    },
    {
      "operation": "add",
      "left": { "operation": "get_local", "name": "damage" },
      "right": 5
    }
  ]
}
~~~

Avec `strength = 10` dans les entrées de [`Execute`](NOMENCLATURE.md#invocation), cet exemple retourne `25`.
Les noms sont des chaînes fixes, non vides et sensibles à la casse. La variable
est partagée par les expressions et boucles de cet appel, puis remise à zéro
au prochain `Execute`, même avec le même [script compilé](NOMENCLATURE.md#handle) en cache. Des exécutions
simultanées disposent chacune de leurs variables locales.

Cet espace est séparé des entrées de l'application : `get_local` ne lit jamais
les valeurs fournies à `Execute`, et `set_local` ne les remplace pas. La forme
`{"variable":"name"}` et `read_variable` continuent à lire uniquement ces entrées.
Les variables locales ne sont ni exposées par une [API](NOMENCLATURE.md#api) d'état, ni stockées dans
le handle compilé. Leur valeur peut être retournée par le script ou apparaître
dans une [trace](NOMENCLATURE.md#explain) d'explication.

Lire une locale avant son affectation échoue avec `LOCAL_VARIABLE_NOT_FOUND`,
avec la position source du `get_local`. Une branche ignorée n'affecte rien.
[`null`](NOMENCLATURE.md#null-any-unavailable) est une valeur affectée valide. Les réaffectations peuvent changer le type ;
les tableaux et dictionnaires conservent leur sémantique de référence, y compris
si leur valeur provient d'une entrée de l'application. Les nouveaux emplacements
locaux respectent les limites de collection et le [budget](NOMENCLATURE.md#budgets) d'allocation.

La validation vérifie les noms et la forme des opérations. `set_local` conserve
le type inféré de sa valeur ; `get_local` est de type statique `any`. La validation
ne prouve pas l'affectation ni le type d'une locale à travers les branches et les
boucles ; ces erreurs restent vérifiées à l'exécution. Aucun ajout au
[`VmContextSchema`](NOMENCLATURE.md#schema) n'est nécessaire pour les locales.

### Opérations intégrées

| Opérations | Entrées |
|---|---|
| add, subtract, multiply, divide, modulo | left, right |
| equal, not_equal, greater_than, less_than, greater_or_equal, less_or_equal | left, right |
| min, max | left, right |
| not, negate | value |
| clamp, in_range | value, min, max |
| if | condition, then, else (facultatif, null par défaut) |
| and, or | left, right ; évaluation avec [court-circuit](NOMENCLATURE.md#evaluation) |
| while | condition, body ; retourne la dernière valeur du corps ou null |
| sequence | steps : tableau d'expressions, retourne la dernière |
| get_local | name : nom fixe d'une variable locale déjà affectée |
| set_local | name : nom fixe ; value : expression affectée et retournée |
| array | items : tableau d'expressions |
| array_get, array_remove_at | array, index |
| array_set | array, index, value |
| array_push, array_contains | array, value |
| array_length | array |
| array_concat | left, right |
| call | function : nom fixe ; args : expressions en ordre source |
| object_get | target, property |
| object_set | target, property, value |
| object_is_valid | target |
| object_has_property | target, property |
| object_has_method | target, method |
| object_get_property_list, object_get_method_list | target |
| object_call | target ; method : nom fixe ; args : expressions |

Les champs function, method pour object_call, name et value pour constant sont
des paramètres fixes, disponibles aussi dans les [métadonnées](NOMENCLATURE.md#metadonnees) de compilation.

Les [shims](NOMENCLATURE.md#shim) acceptent des littéraux explicitement typés :

~~~json
{ "$type": "vector2", "x": 10, "y": 20 }
~~~

Types : vector2, vector2i, vector3, vector3i, color. Les couleurs utilisent r/g/b/a ;
a vaut 1 s'il est absent. Les composantes ne sont pas bornées à [0, 1].

Les nombres entiers doivent entrer dans Int32. Les littéraux avec point ou
exposant deviennent Float32 finis ; les dépassements sont des erreurs de
compilation. La division entière par zéro échoue ; les opérations flottantes
suivent les règles IEEE 754. AsInt/AsFloat/etc. sont stricts ; les opérateurs
utilisent la table de [conversion](NOMENCLATURE.md#conversion) existante.
