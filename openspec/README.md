# OpenSpec dans Resolver

[Architecture](../docs/ARCHITECTURE.md) · [Guides consommateurs](../docs/README.md) · [Contribution](../docs/CONTRIBUTING.md)

## Installation et commandes

OpenSpec 2.0.0 est la version vérifiée pour ce dépôt. L’[installateur Python](../tools/external/openspec.md) utilise Node.js 22.12 ou plus récent et npm. Les workflows Codex sont dans `.agents/skills/`.

```text
python tools/external/install_openspec.py
python tools/external/install_openspec.py list
python tools/external/install_openspec.py validate --all --strict --no-interactive
```

Avec le CLI déjà sur le PATH, utiliser `openspec` directement. Pour le rendre disponible sous ce nom dans la session PowerShell courante, exécuter `$env:Path = "$(Resolve-Path './artifacts/openspec/node_modules/.bin');$env:Path"`. Pour régénérer les workflows du dépôt, exécuter `openspec init --tools codex --profile core --language French --no-animation`. [Installation officielle](https://github.com/Fission-AI/OpenSpec/blob/v2.0.0/docs/installation.md)

La [vue Spek](https://darkelle24.github.io/Resolver/) présente les spécifications et changements dans le navigateur. Le [guide Spek](../tools/external/spek.md) décrit sa génération locale et sa publication.

## Contrats présents dans les sources

| Capacité | Contrat |
| --- | --- |
| [Compilation et exécution](specs/compilation-runtime/spec.md) | Fragment choisi par le jeu, préparation, cache, handle, VM par appel et profilage |
| [Validation statique](specs/validation-statique/spec.md) | Schéma de contexte, types, diagnostics et incertitude |
| [Catalogue et extensions](specs/catalogue-extensions/spec.md) | Registre, callbacks et objets hôtes |
| [Distribution et Godot](specs/distribution-godot/spec.md) | Paquets, générateur et façade GDScript |
| [Diagnostics et inspection](specs/diagnostics-inspection/spec.md) | Provenance, résultat exporté et comparaison |
| [Réception d’une inspection](specs/reception-inspection/spec.md) | Capture locale F05 dans un dossier choisi |
| [Atelier](specs/atelier-inspector/spec.md) | Navigation, aperçus, brouillons et accès aux outils |

Les spécifications décrivent les contrats actuels par exigence et scénario. L’architecture relie ces contrats aux sources. Les guides détaillent l’intégration, les formats, les limites et les exemples.

## Feuille de route F01 à F16

Chaque dossier de la feuille de route contient la proposition, la conception, le delta et la liste de tâches. `openspec list` affiche les changements actifs. Les lots vérifiés figurent dans les archives et les contrats courants. Les fiches d’origine conservent les maquettes, exemples et alternatives.

| Fiche | Proposition OpenSpec | État |
| --- | --- | --- |
| [F01](../docs/proposals/F01_PROFIL_PROJET.md) | [Profil de projet](changes/f01-profil-projet/proposal.md) | Brouillon |
| [F02](../docs/proposals/F02_TESTS_SCENARIOS.md) | [Tests de scénarios](changes/f02-tests-scenarios/proposal.md) | Brouillon |
| [F03](../docs/proposals/F03_SOUS_GRAPHES_REUTILISABLES.md) | [Sous-graphes paramétrés](changes/f03-sous-graphes-reutilisables/proposal.md) | Brouillon |
| [F04](../docs/proposals/F04_PROFILAGE_VM.md) | [Profilage de la VM](changes/archive/2026-11-29-f04-profilage-vm/proposal.md) | Compteurs et outil de Resolver Atelier disponibles dans les sources |
| [F05](../docs/proposals/F05_LIAISON_JEU_DIAGNOSTIC.md) | [Rechargement assisté](changes/f05-rechargement-assiste/proposal.md) | Réception livrée, rechargement à arbitrer |
| [F06](../docs/proposals/F06_CONTRATS_FONCTIONS_HOTES.md) | [Contrats des fonctions hôtes](changes/f06-contrats-fonctions-hotes/proposal.md) | Brouillon |
| [F07](../docs/proposals/F07_NOEUDS_UTILITAIRES.md) | [Nœuds utilitaires](changes/f07-noeuds-utilitaires/proposal.md) | Brouillon |
| [F08](../docs/proposals/F08_ANALYSE_STATIQUE_AVANCEE.md) | [Analyse statique avancée](changes/f08-analyse-statique-avancee/proposal.md) | Brouillon |
| [F09](../docs/proposals/F09_EFFETS_DIFFERES.md) | [Effets différés](changes/f09-effets-differes/proposal.md) | Brouillon |
| [F10](../docs/proposals/F10_MIGRATION_MODS.md) | [Migration assistée des mods](changes/f10-migration-mods/proposal.md) | Brouillon |
| [F11](../docs/proposals/F11_NOEUD_MEMOIZE.md) | [Nœud de mémoïsation](changes/f11-noeud-memoize/proposal.md) | Brouillon |
| [F12](../docs/proposals/F12_INTERFACE_ATELIER.md) | [Suite de l’interface de l’Atelier](changes/f12-interface-atelier/proposal.md) | Explorateur livré, suite à arbitrer |
| [F13](../docs/proposals/F13_LECTURE_DOCUMENTS.md) | [Lecture des documents](changes/f13-lecture-documents/proposal.md) | Aperçu et import livrés, lien de source à arbitrer |
| [F14](../docs/proposals/F14_CREATION_DOCUMENTS.md) | [Création guidée](changes/f14-creation-documents/proposal.md) | Modèles livrés, évolution du formulaire à arbitrer |
| [F15](../docs/proposals/F15_MODIFICATION_BROUILLONS.md) | [Modification et brouillons](changes/f15-modification-brouillons/proposal.md) | Brouillons de session livrés, récupération à arbitrer |
| [F16](../docs/proposals/F16_CATALOGUE_OUTILS.md) | [Catalogue et accès aux outils](changes/f16-catalogue-outils/proposal.md) | Accès aux outils livré, évolution du catalogue à arbitrer |

## Faire évoluer une capacité

1. Créer un changement avec `$openspec-propose` dans Codex ou sélectionner une proposition existante. Pour celle-ci, utiliser `$openspec-update-change` pour trancher les décisions de `proposal.md` et affiner sa conception, son delta et ses tâches.
2. Vérifier le changement avec `openspec validate <id> --strict --no-interactive`, puis utiliser `$openspec-apply-change` quand le périmètre est accepté.
3. Exécuter les contrôles du composant, revoir les scénarios contre le code et mettre à jour les guides et le changelog. Pour une revue EGM, suivre les règles du dépôt et archiver les constats dans `docs/reviews/`.
4. Utiliser `$openspec-archive-change` pour archiver le lot vérifié et appliquer le delta aux spécifications présentes.
5. Après le déplacement sous `changes/archive/<date>-<id>/`, actualiser les liens entrants depuis la feuille de route et la fiche d’origine. Ajuster les liens sortants des artefacts archivés à leur nouvelle profondeur. Vérifier les liens et l’ensemble des spécifications.

[Maintenance documentaire](../docs/MAINTENANCE.md) · [Index des revues](../docs/reviews/README.md)
