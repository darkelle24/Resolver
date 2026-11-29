# Resolver

[Nomenclature des termes](<docs/NOMENCLATURE.md>)

[Resolver](docs/NOMENCLATURE.md#resolver) compile des [fragments](docs/NOMENCLATURE.md#fragment) [JSON](docs/NOMENCLATURE.md#json) de [mods](docs/NOMENCLATURE.md#mod) en scripts réutilisables, puis les exécute dans une [VM](docs/NOMENCLATURE.md#vm) [.NET](docs/NOMENCLATURE.md#dotnet-clr) avec les variables fournies par le jeu. Le cœur fonctionne sans [Godot](docs/NOMENCLATURE.md#godot-gdscript) ; un [adaptateur](docs/NOMENCLATURE.md#facade) expose les [API](docs/NOMENCLATURE.md#api) à [C#](docs/NOMENCLATURE.md#csharp-lua) et GDScript dans un jeu Godot .NET.

Le jeu reste responsable de la fusion des mods, de la sélection des événements et de leurs effets hôtes. Resolver fournit la [compilation](docs/NOMENCLATURE.md#compilation), la [validation statique](docs/NOMENCLATURE.md#validation) facultative, les erreurs typées, les [traces](docs/NOMENCLATURE.md#explain) et les exports d'inspection.

## Commencer

1. Lire le [changelog pour les projets consommateurs](CHANGELOG.md).
2. [Installer le cœur ou l'adaptateur Godot](docs/DISTRIBUTION.md#installer-dans-un-projet-consommateur).
3. [Préparer et exécuter un événement](docs/INTEGRATION.md#démarrage-c-complet), puis consulter les [nuances d'exécution](docs/RUNTIME.md).

Le dépôt cible .NET 10 et utilise Godot 4.7.2 .NET pour l'adaptateur. `Directory.Build.props` définit la version de développement ; ce n'est pas une preuve de publication NuGet. Le guide de distribution distingue l'installation d'un paquet disponible de sa construction locale.

## Documentation organisée

| Besoin | Guide |
| --- | --- |
| Comprendre un terme ou un nom technique | [Nomenclature](docs/NOMENCLATURE.md) |
| Parcourir toute la documentation | [Index](docs/README.md) |
| Intégrer les API C# et GDScript | [Intégration](docs/INTEGRATION.md) |
| Écrire du JSON et utiliser les [variables locales](docs/NOMENCLATURE.md#variables) | [Langage et types](docs/LANGUAGE.md) |
| Comprendre [cache](docs/NOMENCLATURE.md#cache), références et [budgets](docs/NOMENCLATURE.md#budgets) | [Exécution](docs/RUNTIME.md) |
| Ajouter un [nœud](docs/NOMENCLATURE.md#noeud) ou un [callback](docs/NOMENCLATURE.md#callback) du jeu | [Catalogue et extensions](docs/EXTENSIONS.md) |
| Comprendre erreurs, traces et sources | [Diagnostics et provenance](docs/DIAGNOSTICS.md) |
| Examiner les composants et contribuer | [Architecture](docs/ARCHITECTURE.md) |
| Lire les spécifications et proposer un changement | [OpenSpec](openspec/README.md) |
| Consulter les spécifications dans le navigateur | [Site Spek](https://darkelle24.github.io/Resolver/) |
| Installer les outils de développement du dépôt | [Outils externes](tools/external/README.md) |
| Explorer un projet, éditer ses fichiers, comparer et profiler ses événements localement | [Resolver Atelier](tools/trace-viewer/README.md) |
| Lire les preuves de vérification | [Archives des revues](docs/reviews/README.md) |
| Suivre les propositions F01 à F16 | [Feuille de route OpenSpec](openspec/README.md#feuille-de-route-f01-à-f16) |

Si ce README est affiché depuis un paquet NuGet et que ses liens relatifs ne sont pas résolus, ouvrir la [documentation dans le dépôt](https://github.com/darkelle24/Resolver/blob/main/docs/README.md). Cette documentation en ligne suit `main` ; pour un ancien paquet, consulter le tag ou le commit correspondant à sa version.

## Distribution NuGet

Les paquets définis sont `Darkelle.Resolver.Core` et `Darkelle.Resolver.Godot`. Le second dépend du premier et restaure des sources générées dans `addons/resolver/` du jeu. [Installation, mise à jour et publication](docs/DISTRIBUTION.md).

## Catalogue JSON des nœuds disponibles

Le [catalogue intégré](docs/node_catalog.json) est produit par le [registre](docs/NOMENCLATURE.md#registre) réel du moteur. Le [catalogue](docs/NOMENCLATURE.md#catalogue) d'une instance inclut les extensions du jeu. [Contrats et création de nœuds](docs/EXTENSIONS.md).

## Modèle de confiance

Les objets et fonctions exposés par le jeu accordent des [capacités](docs/NOMENCLATURE.md#capacite) aux scripts. Les budgets VM et le registre des méthodes Godot ne constituent pas un confinement complet. Lire le [modèle de confiance et ses limites](docs/SECURITY.md) avant d'exposer des objets du jeu.

## Vérification

Les commandes des tests du cœur, de [Resolver Atelier](docs/NOMENCLATURE.md#inspector) et du paquet Godot sont dans le [guide de contribution](docs/CONTRIBUTING.md). Les [artefacts](docs/NOMENCLATURE.md#artefact) générés concernés doivent être comparés à un export frais.

## Maintenance documentaire

Chaque commit doit actualiser le changelog consommateur, revoir les guides concernés et consigner ce contrôle dans le [journal documentaire](docs/MAINTENANCE.md). Les règles complètes sont dans [AGENTS.md](AGENTS.md). La documentation ne doit pas présenter une proposition de roadmap comme une fonctionnalité disponible.

Resolver est distribué sous [licence MIT](LICENSE).
