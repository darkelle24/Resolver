# Revue EGM — nœuds utilitaires, analyse, effets différés et migration

Date : 29 novembre 2026. **État : trois relectures terminées ; le constat retenu a été corrigé puis relu.** Les documents sont des propositions non implémentées, sans engagement de livraison.

## Périmètre

| Fiche | Objet contrôlé |
| --- | --- |
| [F07 — Nœuds utilitaires](../proposals/F07_NOEUDS_UTILITAIRES.md) | Familles de nœuds, premier lot de dictionnaires, présence/null, parcours, conversions et aléatoire |
| [F08 — Analyse statique avancée](../proposals/F08_ANALYSE_STATIQUE_AVANCEE.md) | Analyse bornée des valeurs et du flux, avertissements et incertitudes |
| [F09 — Effets différés](../proposals/F09_EFFETS_DIFFERES.md) | Collecte de plans d'actions, stabilité des paramètres, validation et application par l'hôte |
| [F10 — Migration assistée](../proposals/F10_MIGRATION_MODS.md) | Diagnostic entre versions, règles déclaratives, copies et préservation des sources |

L'[index des propositions](../proposals/README.md) est aussi contrôlé. Les fiches F01 à F06 conservent leur [revue initiale](2026-11-29_MAJOR_FEATURE_PROPOSALS_REVIEW.md) ; elles ne sont pas présentées comme ayant fait l'objet d'un nouvel audit complet dans ce complément.

L'utilisateur demande une fiche regroupant les nœuds et trois fiches distinctes pour les fonctionnalités, au format des propositions existantes et avec au plus trois exemples par fichier.

## Méthode et lectures effectives

Trois agents ont été lancés avec `fork_turns: "none"`, sans historique de conversation transmis. Ils ont lu leur persona et les instructions d'intégration Codex du plugin Elephant-Goldfish Model, puis les cinq cibles intégralement. Les auditeurs de conception et de code ont également lu le standard `feature-spec-standard.md`. Le test de compréhension a suivi sa persona sans norme supplémentaire.

| Relecteur | Périmètre et résultat effectif |
| --- | --- |
| `egm_additions_design` | Besoin, alternatives, coûts, limites des premiers lots et risques. Un Nit F09 retenu ; correction relue intégralement et constat déclaré résolu. Aucun Blocker ou Major retenu. |
| `egm_additions_code` | Assertions sur l'existant et cohérence avec les API, types, validation, callbacks et effets actuels. Aucun constat actionnable retenu dans la couverture indiquée ci-dessous. |
| `egm_additions_reader` | Compréhension du dossier, limites de garantie, phases, responsabilités et trois exemples maximum par fiche. Aucun Blocker, Major ou Nit retenu. |

Les audits sont en lecture seule : les relecteurs n'ont écrit aucun fichier, lancé aucun test ni créé de commit. Les requêtes graphify ont précédé les explorations des sources. Le contexte neuf concerne la conversation ; il ne certifie pas l'exclusion des instructions hôtes et le système de fichiers reste partagé. Cette revue utilise les personas EGM et ne revendique pas le cycle interactif complet de cinq étapes d'un document de conception détaillé.

## Constat et résolution

**DESIGN-1 — Nit, F09 : stabiliser les paramètres des intentions collectées.** Le premier texte expliquait surtout l'isolement du contexte de lecture. Une action pouvait être comprise comme conservant les références de ses paramètres, ensuite mutables par le script, ce qui aurait changé rétroactivement sa prévisualisation ou sa validation.

Correction : la fiche exige désormais une capture complète, détachée et bornée des paramètres dès leur collecte, le refus d'une capture partielle et la stabilité du plan finalisé. Une modification doit produire un nouveau plan identifié et revalidé. Un critère d'acceptation couvre explicitement une collection source modifiée après collecte. La relecture de conception de F09 confirme le constat résolu et ne relève aucun défaut substantiel restant au niveau de cette proposition.

## Points recoupés avec l'existant

- F07 : les identifiants proposés sont absents du [catalogue intégré](../node_catalog.json). Les dictionnaires du cœur utilisent des valeurs `DynValue` et gardent leurs références ; les clés string du premier lot sont une restriction future de ses nœuds, pas une description de toutes les clés actuellement représentables. Les entrées eager et le contrôle de flux par compilation sont distingués. Sources contrôlées : [DynValue](../../src/central/value/DynValue.cs), [définitions intégrées](../../src/central/nodes/VmBuiltinNodes.cs), [compilateur](../../src/central/compiler/VmJsonCompiler.cs).
- F08 : le validateur actuel n'exécute pas les callbacks ni compilateurs de projet et reste conservateur sur les unions et les locales. La division Int32 par zéro est distincte des règles IEEE 754 de Float32. Sources contrôlées : [validateur](../../src/central/compiler/VmFragmentValidator.cs), [définitions intégrées](../../src/central/nodes/VmBuiltinNodes.cs).
- F09 : les appels hôtes peuvent agir immédiatement et le nettoyage de l'invocation n'annule pas leurs mutations. Le mode de collecte est une proposition ; ses garanties portent sur les capacités contrôlées du script, sans confinement universel du code natif de confiance. Source contrôlée : [VM](../../src/central/runtime/VM.cs), avec [les limites de confiance documentées](../SECURITY.md).
- F10 : le jeu conserve la sélection des fragments et la provenance disponible. Catalogue, validation et comparaison ne forment pas un système de migration existant. La préservation des tokens et la validation cible sont des exigences futures. Sources documentaires recoupées : [intégration](../INTEGRATION.md), [extensions](../EXTENSIONS.md), [Inspector](../../tools/trace-viewer/README.md).

L'auditeur technique a aussi lu les guides `RUNTIME`, `LANGUAGE`, `SECURITY`, `STATIC_VALIDATION`, `EXTENSIONS`, `INTEGRATION`, le guide de l'Inspector, `VmNodeRegistry`, `DynValueConverter` et des passages ciblés de `VmEngine` et `VM`. Les capacités d'édition et comparaison de l'Inspector ont été recoupées avec son guide, sans nouvel audit de leur implémentation frontend ou Electron.

## Contrôles effectués par l'agent principal

- Contrôle des rubriques et statuts des dix fiches : chaque fichier est une proposition non implémentée et contient exactement trois exemples identifiés.
- Contrôle mécanique des liens de fichiers et ancres Markdown sur la documentation, les fiches, les instructions, le changelog et les revues : 42 documents, 293 liens locaux ou ancres contrôlés, aucune cible manquante.
- Mise à jour de l'index vers dix fiches, du changelog sous Documentation et du journal de maintenance, sans annoncer ces possibilités comme disponibles dans un paquet.
- Actualisation du graphe partagé avec `graphify update .` et contrôle `git diff --check`.

Aucun code de production n'est modifié. Aucune compilation, exécution du moteur, manipulation interactive, mesure de performance ou implémentation de prototype n'a été effectuée pour ce complément documentaire. Les questions de seuils, de protocoles et de mécanismes précis restent à décider avant développement ; ce n'est pas un audit exhaustif de tous les fichiers du dépôt.

## Résultat

Aucun Blocker ou Major non résolu n'a été retenu dans les périmètres relus. Le seul Nit retenu a été corrigé et vérifié. Les fiches peuvent servir à comparer les pistes ; elles ne garantissent pas leur faisabilité ni leur équivalence avec les comportements actuels sans prototype et tests ultérieurs.
