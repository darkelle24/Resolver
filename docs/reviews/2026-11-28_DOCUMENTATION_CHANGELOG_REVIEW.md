# Revue EGM — documentation organisée et changelog consommateur

Date : 28 novembre 2026. Sources de référence : `main`, commit `b3603c6`, avec modifications documentaires locales. Aucun comportement de production n'est modifié par ce lot.

## Périmètre et méthode

Objectif : fournir aux jeux utilisant Resolver un changelog utile, un parcours d'intégration organisé et des règles documentaires à chaque commit. Les fichiers actuels contrôlés sont `README.md`, `CHANGELOG.md`, `AGENTS.md`, les guides de `docs/`, les contrats de validation et d'inspection, et le guide existant de l'Inspector.

La méthode employée est une vérification de dérive docs/code avec le plugin Elephant-Goldfish Model, complétée par des personas de revue à contexte de conversation neuf. Ce n'est pas une exécution du cycle complet de cinq étapes destiné à un nouveau document de conception, ni une certification de sécurité.

Deux scouts de sources ont d'abord relevé les contrats d'intégration et d'exécution. Trois relecteurs ont ensuite lu les documents finalisés :

| Relecteur | Persona et périmètre | État |
| --- | --- | --- |
| `egm_core_docs_review` | `codebase_details` : intégration, langage, exécution, extensions, diagnostics, sécurité, validation statique et changelog | Terminé ; constats corrigés, puis vérifiés dans une seconde lecture ciblée |
| `egm_tooling_docs_review` | `codebase_details` : distribution, packaging, Inspector, architecture, commandes, index et règles de maintenance | Terminé ; aucun défaut avéré retenu dans ce périmètre |
| `egm_docs_comprehension` | `comprehension` : compréhension du parcours et des responsabilités, à partir des documents seuls | Terminé ; constats corrigés, puis vérifiés dans une seconde lecture ciblée |

Les agents ont été lancés avec `fork_turns: "none"`, ont lu les personas et l'intégration Codex du plugin, puis rendu leurs résultats. Les audits de sources ont commencé par des requêtes graphify et leurs lectures ont suivi les chemins trouvés. La norme de maintenance consommateur est [MAINTENANCE.md](../MAINTENANCE.md). Le test de compréhension a suivi sa persona sans accès aux sources. L'absence d'héritage de la conversation ne prouve pas l'exclusion des fichiers d'instructions hôtes ; le système de fichiers reste partagé.

## Constats et résolutions

| ID | Gravité initiale | Constat | Résolution et preuve |
| --- | --- | --- | --- |
| CORE-1 | Blocker | L'ancien texte de sécurité présentait `object_free` comme une opération JSON disponible. | [SECURITY.md](../SECURITY.md) distingue maintenant la capacité bas niveau `IVmHostObjects.Free` de l'absence de ce nœud dans le [catalogue intégré](../node_catalog.json). Le registre et le compilateur ont été relus : [VmBuiltinNodes](../../src/central/nodes/VmBuiltinNodes.cs), [VmJsonCompiler](../../src/central/compiler/VmJsonCompiler.cs). Vérification ciblée : résolu. |
| CORE-2 | Major | Le filtrage par `ExposedMethodRegistry` était présenté sans préciser qu'il s'agit de l'adaptateur Godot fourni. | [SECURITY.md](../SECURITY.md) attribue les autorisations à l'adaptateur choisi et précise la portée globale du registre Godot. Preuves : [IVmHostObjects](../../src/central/runtime/VmContracts.cs), [GodotHostObjects](../../src/godot/GodotHostObjects.cs). Vérification ciblée : résolu. |
| CORE-3 | Nit | L'introduction au langage pouvait interdire le mélange d'entrées distinctes directes et imbriquées. | [LANGUAGE.md](../LANGUAGE.md) précise que seul le même champ nommé ne peut pas être présent aux deux endroits. Preuve : [VmJsonSyntax](../../src/central/compiler/VmJsonSyntax.cs). Vérification ciblée : résolu. |
| COMP-1 | Major | Le premier exemple GDScript libérait le moteur avant les exemples qui le réutilisent. | [INTEGRATION.md](../INTEGRATION.md) conserve le moteur entre les étapes et explique sa libération par son propriétaire à la fin de l'usage. Le [chargeur livré](../../examples/on_attack_loader.gd) possède bien `close()`. Vérification de compréhension ciblée : résolu. |
| COMP-2 | Nit | Le résultat d'erreur n'était pas relié au devenir des effets déjà produits. | [RUNTIME.md](../RUNTIME.md#effets-déjà-produits-en-cas-déchec), [INTEGRATION.md](../INTEGRATION.md) et [SECURITY.md](../SECURITY.md) explicitent l'absence de rollback et les responsabilités de transaction/nouvelle tentative du jeu. Preuve : [VM.Execute](../../src/central/runtime/VM.cs). Vérifications technique et de compréhension : résolu. |

## Dérives corrigées pendant la préparation

- Le cache documenté omettait l'invalidation par la révision du registre. [RUNTIME.md](../RUNTIME.md) la décrit pour les documents et fragments ; la distinction entre callback de nœud lié au handle et fonction nommée sélectionnée par invocation est explicite.
- Le comportement des références C# pouvait être lu comme une garantie de mutation du tableau GDScript d'origine. [RUNTIME.md](../RUNTIME.md) et [LANGUAGE.md](../LANGUAGE.md) distinguent les conversions de collections Godot et les références d'objets hôtes.
- La journalisation Godot était formulée trop largement. [INTEGRATION.md](../INTEGRATION.md) distingue les erreurs passant par le logger des diagnostics de validation retournés sans cette journalisation.
- Le contrat d'inspection niait l'existence de l'éditeur et de son pont natif limité de fichiers. [EVENT_INSPECTION.md](../EVENT_INSPECTION.md) décrit maintenant le renderer isolé, le preload limité, les sauvegardes et l'édition sans exécution.
- Le README contenait des instructions historiques de création initiale du dépôt et des affirmations non vérifiées de publication. [DISTRIBUTION.md](../DISTRIBUTION.md) sépare version de développement, paquet disponible, construction locale et publication réelle.
- Trois rapports laissés à la racine ont été archivés avec des noms spécifiques et des liens adaptés. Leur contenu historique est conservé dans [l'index des revues](README.md).

## Vérifications effectuées

- Compilation et exécution du premier bloc C# de [INTEGRATION.md](../INTEGRATION.md), extrait sans modification dans un projet console temporaire sous `artifacts/docs-smoke/`, avec référence au cœur du dépôt. Code de sortie nul, résultat `500`, export `resolver_inspection` version 1, succès vrai. Les autres extraits prolongent un contexte indiqué ou illustrent des composants ; ils n'ont pas tous été exécutés indépendamment.
- Contrôle mécanique des liens de fichiers et ancres Markdown de la documentation, du changelog, des instructions, du guide Inspector et des revues archivées. Résultat : 29 documents, 180 liens locaux et ancres contrôlés, aucune cible manquante.
- Comparaison de la réorganisation avec le README source : ses sections de contrats sont réparties entre les guides ; les instructions de distribution historiques sont remplacées par le guide courant.
- `graphify update .` exécuté pour actualiser le graphe partagé après la réorganisation.
- `git diff --check` exécuté sur le lot final.

Les relecteurs n'ont exécuté ni compilation, ni tests, ni manipulation de l'interface ; ils ont rendu des audits en lecture seule. Les validations exécutables ci-dessus ont été faites par l'agent principal. Les tests complets du cœur et le smoke Godot n'ont pas été relancés pour ce lot documentaire seul. Aucune disponibilité externe de paquet, publication, installation chez un consommateur ou interaction graphique n'est revendiquée.

## Résultat

Tous les constats retenus ci-dessus ont été corrigés et les corrections ont été relues. Aucun Blocker ou Major non résolu n'a été relevé à la dernière passe dans les périmètres indiqués. Les nuances décrites ne constituent pas une garantie exhaustive sur tous les callbacks ou adaptateurs qu'un jeu pourrait fournir.

Le [rapport de dérive final](2026-11-28_DOCUMENTATION_CHANGELOG_DRIFT_REPORT.md) consigne les documents contrôlés. Les obligations futures sont dans [AGENTS.md](../../AGENTS.md) et le [journal documentaire](../MAINTENANCE.md).
