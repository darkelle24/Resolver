# F08 — Analyse statique des valeurs et du flux

[Proposition OpenSpec](../../openspec/changes/f08-analyse-statique-avancee/proposal.md)

[Nomenclature des termes](<../NOMENCLATURE.md>)

**Statut : proposition, non implémentée et non engagée.** Date : 29 novembre 2026.

[Sommaire des propositions](README.md) · [Documentation de l'existant](../README.md)

## Résumé

Compléter la validation actuelle par un linter qui détecterait certaines erreurs liées aux valeurs et aux chemins d'exécution : division entière par zéro [constante](../NOMENCLATURE.md#constante), lecture de locale avant affectation ou branche certainement inaccessible. L'analyse resterait sans [invocation](../NOMENCLATURE.md#invocation) des [callbacks](../NOMENCLATURE.md#callback) du jeu.

## Situation actuelle vérifiée

Le validateur actuel contrôle forme, variables de contexte, types et [contrats](../NOMENCLATURE.md#api) de nœuds. Il visite les branches sans calculer leurs valeurs, n'exécute pas les callbacks et ne prouve pas l'affectation des locales à travers branches et boucles. Les résultats [any](../NOMENCLATURE.md#null-any-unavailable) et les [unions](../NOMENCLATURE.md#inference) partiellement compatibles restent volontairement incertains.

- [Contrat et limites du validateur](../STATIC_VALIDATION.md).
- [Visiteur actuel](../../src/central/compiler/VmFragmentValidator.cs).
- [Locaux et langage](../LANGUAGE.md).

## Pourquoi l'envisager et ce qu'elle apporterait

Cette analyse aiderait à repérer des défauts avant de déclencher un [événement](../NOMENCLATURE.md#fragment) en jeu, particulièrement lorsque les tests ne couvrent pas tous les chemins. Elle compléterait les [signatures](../NOMENCLATURE.md#contrat-fonction) de F06 et les [scénarios](../NOMENCLATURE.md#runner-scenario) de F02, sans les remplacer. Elle ne mérite pas un analyseur général complexe tant qu'un petit ensemble de règles ne démontre pas son utilité sur de vrais mods.

## Possibilités et alternatives

| Option | Avantage | Inconvénient | Position proposée |
| --- | --- | --- | --- |
| S'en tenir à la validation actuelle et aux tests | Surface d'entretien limitée et sémantique déjà connue. | Certaines erreurs simples de valeur ou de chemin arrivent jusqu'au runtime. | Approche suffisante pour peu de scripts bien couverts. |
| Linter borné avec règles ciblées | [Diagnostics](../NOMENCLATURE.md#diagnostic) plus précoces, expliqués et sans effets hôtes. | Précision limitée ; nécessité de distinguer erreur certaine et risque. | Option privilégiée pour une première version. |
| [Interprétation abstraite](../NOMENCLATURE.md#lint) générale et analyse interprocédurale | Pourrait raisonner sur davantage de chemins et dépendances. | Complexité importante, faux positifs et temps d'analyse difficiles à maîtriser. | Non retenue au départ ; demander une preuve de besoin avant élargissement. |

Ces positions sont des recommandations de cette fiche, pas des décisions déjà prises par le mainteneur.

## Périmètre d'une première version

- Produire un rapport de lint séparé de l'actuel résultat de validation. Les nouveaux avertissements ne rendraient pas les anciens scripts invalides par défaut.
- Commencer avec quelques règles sur des littéraux et nœuds intégrés explicitement reconnus, sans considérer une extension déclarée pure comme sûre à exécuter.
- Suivre les affectations de locales dans les séquences et branches simples ; après un chemin inconnu ou un compilateur personnalisé opaque, conserver l'incertitude.
- Différencier constat certain dans le domaine analysé, risque possible et analyse inconnue ou interrompue.
- Limiter les nœuds analysés, les états de flux conservés et le nombre de diagnostics, avec indicateur de résultat partiel.
- Ne jamais invoquer callback, compilateur natif de projet, accès objet ou délégué de [conversion](../NOMENCLATURE.md#conversion) pour obtenir une valeur à analyser.

## Fonctionnement envisagé

Après les contrôles de forme et de types, un passage dédié construirait une connaissance limitée des constantes et des affectations. Seules des opérations intégrées couvertes par des règles sûres pourraient enrichir cette connaissance ; tout appel hôte rendrait les valeurs concernées inconnues. Une branche prouvée ignorée pourrait recevoir un avertissement, mais ce passage ne supprimerait pas les erreurs que la validation actuelle signale dans toutes les branches.

Le comportement décrit ici est une cible à concevoir et à valider ; aucun nom d'API, format nouveau ou résultat de performance n'est garanti par cette proposition.

## Avantages

- Détecter des problèmes simples avant une exécution et expliquer le chemin qui les rend possibles.
- Guider les auteurs de mods avec des avertissements localisés plutôt que seulement une erreur finale.
- Conserver une analyse bornée, utilisable sur des lots de fragments et dans un éditeur.

## Inconvénients et risques

| Risque ou coût | Limite ou mesure proposée |
| --- | --- |
| Faux positifs ou fausse preuve de sûreté | Séparer certitude et possibilité, conserver any et les chemins inconnus, présenter les limites du rapport. |
| Explosion des états dans les boucles | Fusionner les connaissances de manière prudente, limiter les itérations d'analyse et signaler l'abandon d'une règle au lieu de conclure à l'absence d'erreur. |
| Évaluation accidentelle de code hôte | Liste fermée de règles intégrées ; aucune délégation au compilateur d'extension ou au moteur d'exécution pour calculer une constante. |
| Sémantique numérique mal reproduite | Traiter notamment [Int32](../NOMENCLATURE.md#nombres) et Float32 séparément : une division flottante par zéro suit actuellement IEEE 754 et ne doit pas être annoncée comme la même erreur que la division entière. |
| Messages incompatibles avec les anciens outils | Rapport versionné séparé au départ ; décider explicitement comment une future [inspection](../NOMENCLATURE.md#inspection) pourrait contenir des diagnostics de lint. |

## Compatibilité et impact pour les projets consommateurs

Le mode initial serait facultatif et consultatif. Une politique qui transforme certains avertissements en blocage serait un choix explicite du projet, identifié dans le rapport et la CI. L'exécution et les erreurs actuelles resteraient inchangées. Une réussite de lint ne garantirait ni affectation sur tous les chemins réels, ni absence d'[effet de bord](../NOMENCLATURE.md#effet-transaction) ou d'erreur native.

## Exemples — trois au maximum

### Exemple 1 — Diviseur constant nul

Une expression divise un entier par un zéro littéral. Le linter pourrait signaler le défaut avant l'invocation ; le même raisonnement ne qualifierait pas automatiquement une division Float32 comme erreur entière.

### Exemple 2 — Locale affectée dans une seule branche

Une locale est écrite uniquement dans then puis lue après if. Le rapport pourrait signaler le chemin où elle n'est pas affectée, sans inventer une valeur pour la branche manquante.

### Exemple 3 — Corps certainement ignoré

Une condition littérale false rend un corps de boucle inaccessible dans le domaine analysé. L'auteur recevrait un avertissement, tout en conservant les diagnostics de forme et de type préexistants de ce corps.

Les trois situations ci-dessus illustrent un comportement futur proposé ; elles ne sont pas des instructions utilisables avec les API actuelles.

## Critères d'acceptation proposés

- Les diagnostics des cas couverts pointent vers les expressions et expliquent la certitude ou le chemin à risque.
- Un appel opaque et une boucle non résolue ne sont jamais remplacés par une valeur supposée.
- Le lancement du linter ne déclenche aucun callback, compilateur de projet ou effet hôte.
- Les scripts acceptés par les API existantes ne sont pas rejetés par défaut à cause d'un nouvel avertissement.
- Les plafonds d'analyse produisent un état partiel explicite et ne font pas apparaître un contrôle non effectué comme réussi.
- Les différences Int32/Float32, les branches et l'absence d'affectation sont couvertes par des tests ciblés.

## Dépendances et étapes

Cette piste peut commencer avec le validateur actuel, sans attendre F02, F03 ou F06. Les contrats optionnels de F06 pourraient améliorer les types connus, sans rendre un callback exécutable par l'analyse. Les futures bibliothèques de F03 nécessiteraient ensuite des règles de portée supplémentaires. Charge relative : élevée si le suivi de flux est ajouté, à réduire par une première liste de règles étroite.

Ces pistes ne constituent pas un calendrier ni une estimation de charge chiffrée. Un prototype et des usages réels sont nécessaires avant de choisir un périmètre définitif.

## Questions à trancher avant implémentation

- Quelles règles trouvent des défauts avérés sur les mods existants sans produire trop d'alertes inutiles ?
- Quels diagnostics peuvent être certains, et lesquels doivent rester de simples risques possibles ?
- Quelle politique de suppression d'avertissement évite de masquer silencieusement des erreurs après une mise à jour ?
