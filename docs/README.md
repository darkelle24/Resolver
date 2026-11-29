# Documentation de Resolver

[Nomenclature des termes](<NOMENCLATURE.md>)

[Resolver](NOMENCLATURE.md#resolver) compile des expressions [JSON](NOMENCLATURE.md#json) sélectionnées par le jeu et les exécute dans une [VM](NOMENCLATURE.md#vm) .NET. Cette documentation décrit le comportement présent dans les sources. Le [chargeur](NOMENCLATURE.md#mod) de mods, leur fusion et le choix du moment des exécutions appartiennent au jeu.

## Parcours pour un projet consommateur

1. Lire le [changelog](../CHANGELOG.md) pour connaître les nouveautés, les incompatibilités et les actions à prévoir.
2. [Installer les paquets et choisir une version](DISTRIBUTION.md#installer-dans-un-projet-consommateur).
3. [Intégrer un événement en C# ou GDScript](INTEGRATION.md), puis comprendre [son exécution et son rechargement](RUNTIME.md).
4. Consulter le [langage JSON et les variables locales](LANGUAGE.md), les [extensions et leur catalogue](EXTENSIONS.md), puis les [diagnostics et la provenance](DIAGNOSTICS.md).
5. Définir les pouvoirs accordés aux scripts avec le [modèle de confiance](SECURITY.md).

## Guides et contrats

| Document | Question traitée |
| --- | --- |
| [Nomenclature](NOMENCLATURE.md) | Que signifient les termes techniques, abréviations et noms complexes du projet ? |
| [Distribution](DISTRIBUTION.md) | Quels paquets, prérequis, chemins générés et étapes de mise à jour ? |
| [Intégration](INTEGRATION.md) | Comment préparer, conserver et exécuter un [événement](NOMENCLATURE.md#fragment) depuis le jeu ? |
| [Langage](LANGUAGE.md) | Quels JSON, types, opérations et [variables locales](NOMENCLATURE.md#variables) sont acceptés ? |
| [Exécution](RUNTIME.md) | Comment fonctionnent le [cache](NOMENCLATURE.md#cache), les [callbacks](NOMENCLATURE.md#callback), les références et les [budgets](NOMENCLATURE.md#budgets) ? |
| [Extensions](EXTENSIONS.md) | Comment déclarer un [nœud](NOMENCLATURE.md#noeud), un callback ou un [contrôle de flux](NOMENCLATURE.md#evaluation) ? |
| [Diagnostics](DIAGNOSTICS.md) | Comment lire les erreurs, [traces](NOMENCLATURE.md#explain), sources originales et exports ? |
| [Sécurité et pouvoirs hôtes](SECURITY.md) | Quelles [capacités](NOMENCLATURE.md#capacite) le jeu accorde-t-il réellement à un script ? |
| [Architecture](ARCHITECTURE.md) | Où se trouvent les composants et leurs frontières ? |
| [OpenSpec](../openspec/README.md) | Quels comportements sont spécifiés et comment proposer un changement ? |
| [Outils externes](../tools/external/README.md) | Comment installer ccusage, Spek, OpenSpec, Graphify et RTK sur Windows ou Linux ? |
| [Contribution et vérification](CONTRIBUTING.md) | Quels contrôles exécuter et quels fichiers régénérer ? |
| [Maintenance documentaire](MAINTENANCE.md) | Que faut-il mettre à jour à chaque commit ? |
| [Validation statique](STATIC_VALIDATION.md) | Quel est le [contrat](NOMENCLATURE.md#api) détaillé du validateur et quelles sont ses limites ? |
| [Inspection des événements](EVENT_INSPECTION.md) | Quel est le contrat des exports, de la comparaison et des limites de l'[Inspector](NOMENCLATURE.md#inspector) ? |
| [Resolver Inspector](../tools/trace-viewer/README.md) | Comment ouvrir, éditer et comparer les fichiers dans l'application ? |
| [Catalogue intégré](node_catalog.json) | Quels nœuds et contrats sont exportés par défaut ? |

Les deux contrats détaillés `STATIC_VALIDATION.md` et `EVENT_INSPECTION.md`, ainsi que le guide de l'Inspector, sont en anglais. Les guides d'intégration sont en français ; les noms d'API gardent leur casse d'origine.

## Fonctionnalités envisagées

La [feuille de route OpenSpec](../openspec/README.md#feuille-de-route-f01-à-f16) présente F01 à F16, leurs changements candidats et les parties déjà livrées. Les [fiches détaillées](proposals/README.md) conservent les exemples et les décisions ouvertes.

La [proposition d'interface de l'Atelier](proposals/F12_INTERFACE_ATELIER.md) compare trois maquettes et relie les fiches de lecture, de création, de modification et d'accès aux outils.

## État actuel et historique

Les guides décrivent l'implémentation actuelle ; le [catalogue](NOMENCLATURE.md#catalogue) du moteur reste la référence pour les extensions effectivement enregistrées par le jeu. Les [rapports de revue](reviews/README.md) conservent un périmètre et une date : ils expliquent les vérifications passées et ne remplacent pas ces guides. Une fonctionnalité seulement proposée dans une roadmap ne doit pas être présentée comme livrée.

Sources de navigation : [API du moteur](../src/central/runtime/VmEngine.cs), [façade Godot](../src/godot/VmEngineNode.cs), [projets de distribution](../packaging/Resolver.Godot.csproj).
