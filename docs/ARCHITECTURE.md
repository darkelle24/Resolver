# Architecture et contribution

[Nomenclature des termes](<NOMENCLATURE.md>)

[Sommaire](README.md) · [Intégration](INTEGRATION.md) · [Vérification](CONTRIBUTING.md)

Le [chargeur](NOMENCLATURE.md#mod) de mods sélectionne un [fragment](NOMENCLATURE.md#fragment) JSON. [`VmJsonCompiler`](NOMENCLATURE.md#compilation) le transforme
en [`CompiledScript`](NOMENCLATURE.md#handle) réutilisable ; `VmEngine.Execute` crée une [VM](NOMENCLATURE.md#vm) par appel avec
ses variables, puis retourne une valeur ou une erreur typée et une [trace](NOMENCLATURE.md#explain) optionnelle.
La [provenance](NOMENCLATURE.md#provenance) fournie par le chargeur est conservée dans les diagnostics.

## Frontières

- `core/Resolver.Core.csproj` : moteur [.NET](NOMENCLATURE.md#dotnet-clr) sans [Godot](NOMENCLATURE.md#godot-gdscript), compilateur, valeurs,
  [bytecode](NOMENCLATURE.md#bytecode), diagnostics et [registre](NOMENCLATURE.md#registre) des [nœuds](NOMENCLATURE.md#noeud) sous `src/central`.
- `generator/` : générateur [Roslyn](NOMENCLATURE.md#roslyn) du dispatch des opcodes et des méthodes de
  l’assembleur. Il sert à construire le cœur et ne doit pas devenir une dépendance
  des applications consommatrices.
- `src/godot/` et les exceptions de sources listées dans `Resolver.Godot.props` :
  [façades](NOMENCLATURE.md#facade) GDScript, [conversions](NOMENCLATURE.md#conversion) et accès aux objets Godot. Ces sources sont
  compilées dans le projet du jeu pour respecter ses chemins `res://`.
- `packaging/` : paquet adaptateur et [restauration](NOMENCLATURE.md#build-msbuild) des sources dans le dossier
  généré `addons/resolver/` du consommateur.

Le compilateur et le [catalogue](NOMENCLATURE.md#catalogue) utilisent le même `VmNodeRegistry`. Les handles
gardent leurs définitions et [callbacks](NOMENCLATURE.md#callback) photographiés après remplacement d’un nœud.
Les tables d’exécution sont séparées ; les [objets hôtes](NOMENCLATURE.md#hote) et [collections](NOMENCLATURE.md#collections) injectées
gardent leurs références. La politique des méthodes Godot reste globale au processus.

## Où intervenir

Utiliser [`RegisterFunction`](NOMENCLATURE.md#register-function) pour un callback hôte, [`RegisterNode`](NOMENCLATURE.md#register-node) pour un nœud
documenté à [entrées](NOMENCLATURE.md#entrees-parametres) évaluées immédiatement, [`RegisterCompilerNode`](NOMENCLATURE.md#register-compiler-node) pour un contrôle
de flux personnalisé. La [compatibilité](NOMENCLATURE.md#migration) [`RuleNodeProcessor`](NOMENCLATURE.md#legacy) est un chemin historique
distinct, couvert par des tests ; elle n’enregistre pas automatiquement ses nœuds
dans la nouvelle API.

Un nouvel opcode nécessite son attribut, son implémentation et une vérification
de sa correspondance source. Pour une évolution de la frontière Godot, garder
alignés les exclusions du cœur, `Resolver.Godot.props` et les inclusions du paquet.
Cette liste reste répétée aujourd’hui ; son regroupement est une amélioration
possible lors d’une prochaine évolution de cette frontière.

## Valider une modification

Suivre les commandes de [vérification](CONTRIBUTING.md) et de [packaging](DISTRIBUTION.md#construire-et-contrôler-les-paquets-locaux),
puis tester le paquet dans un [cache](NOMENCLATURE.md#nuget) neuf et exécuter le [smoke](NOMENCLATURE.md#ci-smoke) Godot.
Le lanceur `tests/Program.cs` renvoie un code non nul si un contrôle échoue.
Après changement des définitions de nœuds, exporter le catalogue :

```powershell
dotnet run --project tests/Resolver.Tests.csproj -- --export-node-catalog docs/node_catalog.json
```

La CI compare ce fichier avec un export frais. La version de développement vient
de `Directory.Build.props` ; les publications utilisent la version du tag.
Voir aussi le [modèle de confiance](SECURITY.md).

## Événement et outillage

Le chemin courant est : données fusionnées par le jeu → fragment et schéma → validation → compilation/cache → handle conservé par le jeu → [invocation](NOMENCLATURE.md#invocation) avec ses variables → résultat et trace optionnelle → export d'inspection. Un ancien handle reste utilisable quand une nouvelle [préparation](NOMENCLATURE.md#preparation) échoue ; son maintien et son remplacement relèvent du jeu.

`tools/trace-viewer/` porte l'[Inspector](NOMENCLATURE.md#inspector) Angular/Electron : il consomme les exports, édite les fichiers et compare les inspections sans exécuter les scripts importés. Le catalogue utilisé par l'éditeur est l'export intégré ; les nœuds spécifiques au projet inconnus y restent opaques.

Dans le [mode de réception sur dossier](EVENT_INSPECTION.md#receive-an-inspection-from-the-game), le jeu produit l'export dans un dossier de session. Le processus principal d'Electron ouvre le dossier choisi dans un dialogue natif et transmet au renderer le contenu du seul fichier attendu. Le renderer applique les mêmes contrôles que pour un export ouvert manuellement.

Les instructions de [maintenance documentaire](MAINTENANCE.md) relient chaque zone de code aux guides à revoir avant un commit. Les [archives de revue](reviews/README.md) conservent les preuves datées ; elles ne constituent pas la référence actuelle du runtime.
