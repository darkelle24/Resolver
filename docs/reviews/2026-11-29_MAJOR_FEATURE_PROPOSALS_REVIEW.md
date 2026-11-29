# Revue EGM — grandes fonctionnalités proposées

Date : 29 novembre 2026. **État : relectures terminées, corrections retenues appliquées et relues.** Les fiches restent des propositions non implémentées ; cette revue ne valide ni un prototype, ni un calendrier, ni une publication.

## Périmètre

L'[index des propositions](../proposals/README.md) et ses six fiches :

| Fiche | Sujet |
| --- | --- |
| [F01](../proposals/F01_PROFIL_PROJET.md) | Profil de projet et édition adaptée aux contrats du jeu |
| [F02](../proposals/F02_TESTS_SCENARIOS.md) | Atelier de scénarios et tests de régression |
| [F03](../proposals/F03_SOUS_GRAPHES_REUTILISABLES.md) | Sous-graphes paramétrés et réutilisables |
| [F04](../proposals/F04_PROFILAGE_VM.md) | Profilage des événements et consommation VM |
| [F05](../proposals/F05_LIAISON_JEU_DIAGNOSTIC.md) | Liaison locale de diagnostic et rechargement assisté |
| [F06](../proposals/F06_CONTRATS_FONCTIONS_HOTES.md) | Contrats typés des fonctions hôtes |

L'objectif utilisateur est un fichier Markdown par grande fonctionnalité, contenant les possibilités, les avantages et inconvénients, la motivation, l'apport pour les projets consommateurs et au plus trois exemples. Ce sont des fiches d'options, pas des plans d'implémentation détaillés. Les propositions restent séparées de la documentation des API actuelles.

## Méthode et état des relectures

Le plugin Elephant-Goldfish Model a été utilisé avec trois personas, chacun lancé en contexte de conversation neuf (`fork_turns: "none"`), en lecture seule. Les relecteurs ont lu leur persona, l'intégration Codex du plugin et l'ensemble des sept documents cibles. Les audits de conception et de code ont aussi lu le standard `feature-spec-standard.md` ; le test de compréhension a suivi sa persona sans ajouter de standard de conception.

| Agent | Contrôle effectué | Résultat effectif |
| --- | --- | --- |
| `egm_proposals_design` | Besoin, alternatives, première version, risques, dépendances et coût relatif | Terminé ; un Major sur F02 corrigé et vérifié ; aucun constat restant relevé après la lecture ciblée de F02 et F05 |
| `egm_proposals_code` | Assertions sur l'existant et compatibilité des mécanismes proposés avec les sources | Première tentative interrompue par une limite d'utilisation ; nouvelle tentative terminée, aucun constat retenu dans son périmètre |
| `egm_proposals_reader` | Compréhension du dossier, distinction existant/proposé, trois exemples maximum et lisibilité des étapes | Terminé ; deux Nits corrigés et vérifiés ; aucun constat restant relevé dans sa lecture ciblée de F02 et F05 |

L'auditeur technique a utilisé graphify avant l'exploration ciblée des sources. Le test de compréhension a utilisé les documents cibles seuls, sans code. L'absence d'héritage de conversation ne prouve pas l'exclusion des instructions hôtes ; le système de fichiers reste partagé. Aucun relecteur n'a modifié les fichiers ou exécuté de tests.

Cette revue emploie les personas EGM pour auditer des propositions déjà rédigées. Elle ne revendique pas le parcours interactif complet de brainstorming, ni le cycle de cinq étapes destiné à un document de conception détaillé.

## Constats et corrections

| ID | Gravité initiale | Constat | Correction et vérification |
| --- | --- | --- | --- |
| DESIGN-1 | Major | F02 ne distinguait pas suffisamment les budgets demandés par un scénario des limites nécessaires lors de sa lecture et de la reconstruction du contexte. Les budgets VM ne bornent pas tout le processus. | F02 impose maintenant des plafonds appartenant au runner pour entrées, profondeur, contexte, budgets et rapports. La politique mémoire et le délai externe restent à définir par plateforme ; les dépassements doivent être refusés ou rendre un résultat explicite incomplet. Relecture de conception : résolu. |
| READER-1 | Nit | Le passage de 50 à 500 dégâts dans F02 obligeait à déduire la formule initiale. | L'exemple précise « points de vie maximum × 10 », puis le changement de multiplicateur à 7 et le résultat 350. Relecture de compréhension : résolu. |
| READER-2 | Nit | F05 annonçait la réception seule comme première version tout en mélangeant ses critères avec ceux du rechargement ultérieur. | La livraison initiale refuse les commandes de rechargement et d'exécution. Une étape facultative distincte présente les commandes et leurs critères ; les exemples concernés sont étiquetés. Relectures de conception et de compréhension : résolu. |

## Vérification de l'existant

L'auditeur technique a vérifié les points suivants dans les surfaces actuelles documentées et les sources ciblées :

- F01 : l'éditeur importe le catalogue embarqué, tandis que le moteur expose le catalogue de son instance et la validation avec un schéma. La fiche n'assimile pas un profil descriptif au chargement d'un compilateur natif. Sources : [éditeur](../../tools/trace-viewer/src/app/editor.component.ts), [VmEngine](../../src/central/runtime/VmEngine.cs), [compilateur](../../src/central/compiler/VmJsonCompiler.cs).
- F02 : préparation, exécution réelle, budgets, callbacks et exports constituent des points de réutilisation ; l'atelier de scénarios est présenté comme futur. Sources : [VmEngine](../../src/central/runtime/VmEngine.cs), [contrat d'inspection](../EVENT_INSPECTION.md).
- F03 : les locales appartiennent à une invocation et les appels actuels ont un ordre d'évaluation. Les scopes des sous-graphes, leurs dépendances de cache et leur provenance sont des contrats nouveaux à décider. Sources : [VM](../../src/central/runtime/VM.cs), [compilateur](../../src/central/compiler/VmJsonCompiler.cs).
- F04 : les options et compteurs internes existent, mais les résultats publics n'exposent pas le rapport proposé. La fiche distingue unités VM, mémoire CLR et durée observée. Sources : [options et résultats](../../src/central/runtime/VmContracts.cs), [VM](../../src/central/runtime/VM.cs).
- F05 : la politique actuelle de l'application bloque les requêtes non autorisées ; le chargeur conserve le précédent événement valide après un échec. La liaison serait une nouvelle frontière à concevoir et autoriser. Sources : [application native](../../tools/trace-viewer/desktop/main.cjs), [politique de ressources](../../tools/trace-viewer/desktop/policy.cjs), [chargeur d'exemple](../../examples/on_attack_loader.gd).
- F06 : l'enregistrement des fonctions ne fournit actuellement que nom et callback, puis la résolution est photographiée à chaque invocation. Le contrat optionnel proposé ne doit pas transformer un ancien appel en liaison fixe. Sources : [VmEngine](../../src/central/runtime/VmEngine.cs), [définitions intégrées](../../src/central/nodes/VmBuiltinNodes.cs), [validateur](../../src/central/compiler/VmFragmentValidator.cs).

## Contrôles mécaniques et limites

- Les six fiches possèdent les rubriques de comparaison, périmètre, risques, compatibilité, dépendances et critères d'acceptation.
- Chaque fiche contient exactement trois exemples identifiés, sans exemple supplémentaire de syntaxe future présenté comme utilisable.
- Contrôle mécanique des liens et ancres : 37 documents et 247 liens locaux ou ancres vérifiés, aucune cible manquante.
- Les index du dépôt et de la documentation, le changelog consommateur et le journal documentaire distinguent ces pistes des fonctionnalités livrées.
- Le graphe partagé est actualisé après les modifications documentaires et `git diff --check` est exécuté.

Aucune compilation, exécution du moteur, mesure de performance ou interaction avec l'Inspector n'a été effectuée pour ce lot de propositions. Aucun prototype de ces six fonctions n'a été réalisé. Les assertions générales d'absence ont été vérifiées dans les API, le catalogue et les surfaces documentées, sans prétendre à une recherche exhaustive de tous les fichiers du dépôt. Les mécanismes précis de mémoire, de protocole, d'expansion et de migration restent à décider dans de futurs plans d'implémentation.

## Résultat

Aucun Blocker ou Major non résolu n'a été retenu dans les périmètres effectivement relus après corrections. Les questions ouvertes de chaque fiche sont conservées comme décisions à prendre avant développement. La revue permet de comparer les pistes ; elle ne constitue ni un engagement de les réaliser toutes, ni une garantie de faisabilité sans prototype.
