# Grandes fonctionnalités envisagées pour Resolver

[Nomenclature des termes](<../NOMENCLATURE.md>)

La [feuille de route OpenSpec](../../openspec/README.md#feuille-de-route-f01-à-f16) regroupe les propositions, leurs conceptions, leurs deltas et leurs tâches. Les fiches de ce dossier restent le contexte détaillé de chaque proposition.

Les fiches préparées le 29 novembre 2026 documentent des pistes et indiquent leur état. Les premières livraisons de F05 et F12 sont disponibles dans les sources. Les guides courants décrivent les contrats utilisables.

Ce dossier rassemble des propositions de fonctionnalités et une bibliothèque de [nœuds utilitaires](../NOMENCLATURE.md#noeuds-utilitaires). Chaque fiche présente le besoin, l'existant, les possibilités, les avantages et inconvénients, les conséquences pour les jeux consommateurs, trois exemples maximum et des critères de validation. Elles servent à choisir le prochain chantier. Les guides décrivent le comportement actuel du moteur. [Documentation de l'existant](../README.md)

## Fiches

| Fiche | Apport principal | Priorité indicative | Complexité relative |
| --- | --- | --- | --- |
| [F01 — Profil de projet](F01_PROFIL_PROJET.md) | Adapter la palette et les formulaires aux vrais contrats du jeu. | Première piste d'ergonomie si le jeu possède des [nœuds](../NOMENCLATURE.md#noeud) personnalisés. | Moyenne à élevée |
| [F02 — Tests de scénarios](F02_TESTS_SCENARIOS.md) | Tester les règles et conserver leurs cas de [régression](../NOMENCLATURE.md#ci-smoke) hors du jeu complet. | Premier socle d'exécution pour les tests de mods. | Élevée |
| [F03 — Sous-graphes réutilisables](F03_SOUS_GRAPHES_REUTILISABLES.md) | Partager des formules paramétrées entre événements. | Après confirmation d'une duplication importante et mise en place de tests. | Très élevée |
| [F04 — Profilage VM](F04_PROFILAGE_VM.md) | Mesurer instructions, [allocations](../NOMENCLATURE.md#allocation) [VM](../NOMENCLATURE.md#vm) et répétitions pour trouver les règles coûteuses. | Quand les [budgets](../NOMENCLATURE.md#budgets) ou les performances deviennent un problème observé. | Élevée |
| [F05 — Liaison de diagnostic](F05_LIAISON_JEU_DIAGNOSTIC.md) | Recevoir une [inspection](../NOMENCLATURE.md#inspection) depuis un dossier choisi. | Réception disponible dans les sources. Rechargement à concevoir. | Très élevée pour les commandes |
| [F06 — Contrats de fonctions hôtes](F06_CONTRATS_FONCTIONS_HOTES.md) | Mieux vérifier et documenter les appels nommés vers le jeu. | Si le jeu expose beaucoup de fonctions qui ne sont pas déjà des nœuds documentés. | Élevée |
| [F07 — Nœuds utilitaires](F07_NOEUDS_UTILITAIRES.md) | Ajouter progressivement [dictionnaires](../NOMENCLATURE.md#collections), parcours, [null](../NOMENCLATURE.md#null-any-unavailable), calculs et autres primitives génériques. | Commencer par les dictionnaires ; choisir les autres familles selon les besoins. | Moyenne par petit lot à élevée pour l'ensemble |
| [F08 — Analyse statique avancée](F08_ANALYSE_STATIQUE_AVANCEE.md) | Détecter certains défauts de valeurs et de flux avant l'exécution. | Commencer par quelques règles qui trouvent des erreurs avérées. | Élevée |
| [F09 — Effets différés](F09_EFFETS_DIFFERES.md) | Calculer et examiner un [plan d'actions](../NOMENCLATURE.md#effets-differes) avant application par le jeu. | Si le jeu demande prévisualisation ou contrôle explicite des intentions. | Très élevée en solution générique |
| [F10 — Migration assistée](F10_MIGRATION_MODS.md) | Préparer les changements de contrats et des corrections dans des copies de mods. | Quand les évolutions de version touchent régulièrement beaucoup de contenus. | Élevée pour une portée limitée |
| [F11 — Nœud de mémoïsation](F11_NOEUD_MEMOIZE.md) | Sauter les recalculs de sous-arbres déterministes et privilégier les entrées fréquentes. | Quand une règle coûteuse reçoit régulièrement les mêmes entrées. | Élevée pour la VM, les clés et les limites de mémoire. |
| [F12 — Interface de l'Atelier](F12_INTERFACE_ATELIER.md) | Explorer un dépôt, retrouver un fichier et conserver ses brouillons entre les outils. | Première livraison disponible dans les sources. | Moyenne pour une première réorganisation |
| [F13 — Lecture des documents](F13_LECTURE_DOCUMENTS.md) | Retrouver le fichier courant depuis sa source capturée. | Aperçus et ouverture des inspections livrés. Rapprochement à arbitrer. | Moyenne |
| [F14 — Création guidée](F14_CREATION_DOCUMENTS.md) | Préciser le modèle choisi et la destination du brouillon. | Trois modèles livrés. Évolution du formulaire à arbitrer. | Limitée avec les modèles livrés |
| [F15 — Modification et brouillons](F15_MODIFICATION_BROUILLONS.md) | Identifier explicitement la copie de récupération d’un brouillon invalide. | Brouillons de session livrés. Sortie de récupération à arbitrer. | Moyenne |
| [F16 — Catalogue d'outils](F16_CATALOGUE_OUTILS.md) | Guider le choix des entrées et expliquer les prérequis des outils. | Catalogue et accès à Compare livrés. Aides contextuelles à arbitrer. | Moyenne |

Les priorités supposent un jeu avec plusieurs événements et extensions de modding. Elles doivent être réévaluées selon les problèmes réellement rencontrés ; aucun gain chiffré ou délai n'a été mesuré. Les catégories de complexité décrivent la surface touchée, pas des semaines de travail.

## Ordre de travail proposé et dépendances

- F01 peut commencer par un profil descriptif, sans [runner](../NOMENCLATURE.md#runner-scenario) ni connexion au jeu.
- F02 peut commencer par un runner console indépendant, sans interface [Inspector](../NOMENCLATURE.md#inspector) ni profil F01.
- Une validation officielle dans l'éditeur F01 pourrait ensuite réutiliser F02 ; importer un [catalogue](../NOMENCLATURE.md#catalogue) ne suffit pas à exécuter ou valider tous les compilateurs du jeu.
- F06 peut être développé séparément si l'usage des [fonctions nommées](../NOMENCLATURE.md#register-function) le justifie ; F01 et F02 pourraient ensuite exploiter ses contrats.
- F04 devrait d'abord mesurer des compteurs, avant de multiplier les chronométrages. Les scénarios F02 rendraient les comparaisons plus utiles.
- F03 demande une vérification préalable des règles de portée, de [cache](../NOMENCLATURE.md#cache) et de provenance. Les tests F02 sont un préalable recommandé, sans imposer une nouvelle dépendance runtime entre paquets.
- La réception de F05 utilise un dossier local. Commander un rechargement exige un adaptateur du chargeur du jeu et une revue propre à cette nouvelle frontière de sécurité.
- F07 peut avancer par petits lots avec les tests existants du cœur, sans attendre l'atelier F02. La fiche regroupe les nœuds candidats et distingue leurs coûts.
- F08 peut compléter la validation actuelle sans changer les résultats d'exécution ; les domaines inconnus doivent rester explicites.
- F09 demande une intégration métier du jeu et ne promet pas de [transaction](../NOMENCLATURE.md#effet-transaction) universelle. Un contrat de type F06 ne prouve pas la pureté d'un callback.
- F10 peut d'abord produire un rapport indépendant ; F01, F02 et F08 l'enrichiraient sans devenir des garanties d'équivalence des comportements.
- F11 commence par la mesure d'une règle répétée. F02 et F04 peuvent aider à comparer les résultats et le coût à froid et à chaud.
- F12 retient l'Explorateur de projet pour sa première livraison. F13 à F16 détaillent les parcours de lecture, de création, de modification et d'accès aux outils.

Il n'est pas nécessaire de réaliser toutes les pistes. Une extension native, les tests du jeu ou les exports manuels actuels peuvent être une solution suffisante ; chaque fiche indique quand ne pas élargir le périmètre.

## Lire et faire évoluer une fiche

Chaque fiche indique les éléments disponibles et les choix encore ouverts. Les questions ouvertes doivent être tranchées avant de transformer une piste en plan d'implémentation.

Après sélection d’une piste, confirmer son besoin avec un cas du jeu, décider du premier lot et préciser son delta et ses tâches dans OpenSpec. Suivre ensuite le [workflow de changement](../../openspec/README.md#faire-évoluer-une-capacité).

La [revue EGM initiale des fiches F01 à F06](../reviews/2026-11-29_MAJOR_FEATURE_PROPOSALS_REVIEW.md) et la [revue complémentaire des fiches F07 à F10](../reviews/2026-11-29_NODES_LINT_EFFECTS_MIGRATION_REVIEW.md) rassemblent les relectures des propositions initiales. Les contrôles d'implémentation sont répertoriés dans [l'index des revues](../reviews/README.md).
