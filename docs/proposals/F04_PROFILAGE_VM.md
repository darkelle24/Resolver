# F04 — Profilage des événements et consommation de la VM

[Proposition OpenSpec archivée](../../openspec/changes/archive/2026-11-29-f04-profilage-vm/proposal.md)

[Nomenclature des termes](<../NOMENCLATURE.md>)

**État au 29 novembre 2026 — Premier lot disponible dans les sources.** Le [guide de profilage](../RUNTIME.md#profilage-de-la-vm) documente l’API, le rapport et sa lecture dans l’Inspector local. La [conception archivée](../../openspec/changes/archive/2026-11-29-f04-profilage-vm/design.md) précise les choix. Les sections ci-dessous conservent le contexte de la proposition.

[Sommaire des propositions](README.md) · [Documentation de l'existant](../README.md)

## Résumé

Donner au développeur des mesures sur le coût d'un [événement](../NOMENCLATURE.md#fragment) : instructions exécutées, [unités d'allocation](../NOMENCLATURE.md#allocation) [VM](../NOMENCLATURE.md#vm), répétitions par expression et, dans un second temps, durée observée. Ces informations serviraient à identifier les règles coûteuses et à dimensionner les budgets.

## Situation au moment de la proposition

La VM dispose déjà de limites d'instructions, de [collections](../NOMENCLATURE.md#collections), de chaînes et d'allocation, ainsi que d'une [trace](../NOMENCLATURE.md#explain) facultative des évaluations. Les résultats publics exposent valeur, erreur et explication, sans rapport de [profilage](../NOMENCLATURE.md#profilage) dédié. Les unités d'allocation actuelles ne sont pas une mesure de la mémoire [CLR](../NOMENCLATURE.md#dotnet-clr) totale.

- [Options et résultats publics](../../src/central/runtime/VmContracts.cs).
- [Boucle d'exécution et compteurs](../../src/central/runtime/VM.cs).
- [Budgets et limites actuels](../RUNTIME.md).

## Pourquoi l'envisager et ce qu'elle apporterait

Cette piste aiderait lorsqu'un événement atteint ses budgets ou lorsqu'une boucle coûte beaucoup plus cher que prévu. Elle donnerait une base mesurable pour optimiser les règles. Si le problème se trouve entièrement dans un [callback](../NOMENCLATURE.md#callback) natif, le profileur du jeu reste nécessaire : les mesures VM seules ne révèlent pas les calculs internes [C#](../NOMENCLATURE.md#csharp-lua) ou Godot.

## Possibilités et alternatives

| Option | Avantage | Inconvénient | Position proposée |
| --- | --- | --- | --- |
| Traces existantes et profileur du jeu | Pas de nouveau [contrat](../NOMENCLATURE.md#api) ; les outils du jeu voient aussi les coûts natifs. | Difficile de relier le coût global à une expression [JSON](../NOMENCLATURE.md#json) et à ses budgets. | Rester sur cette option pour un besoin ponctuel ou entièrement natif. |
| Compteurs agrégés dans la VM | Mesures [déterministes](../NOMENCLATURE.md#noeuds-utilitaires) de consommation et répétitions, liées au script. | Nécessite une instrumentation contrôlée et un format de résultat. | Option privilégiée avant d'ajouter des mesures de temps détaillées. |
| Chronométrage de chaque expression et vue de type chronologie | Exploration plus fine des durées observées. | Perturbe le coût mesuré, dépend du système et complique les appels imbriqués. | Étape éventuelle, à décider après mesures du surcoût des compteurs. |

Ces positions sont des recommandations de cette fiche, pas des décisions déjà prises par le mainteneur.

## Périmètre d'une première version

- Activer le profilage explicitement et le laisser désactivé par défaut.
- Exposer des totaux d'instructions et d'unités d'allocation, ainsi que des compteurs par [nœud](../NOMENCLATURE.md#noeud) compilé.
- Définir pour chaque mesure si elle est propre au nœud ou inclut ses enfants ; ne pas additionner des totaux inclusifs comme un coût réel.
- Rattacher le rapport à une [invocation](../NOMENCLATURE.md#invocation) identifiée et à son script, sans enregistrer les variables du jeu par défaut.
- Retourner les compteurs connus lors d'une erreur VM, avec un statut incomplet si la collecte a été interrompue.
- Limiter le nombre de nœuds mesurés et le volume d'export ; indiquer toute omission.

## Fonctionnement envisagé

La VM enrichirait ses points d'observation existants pour compter la consommation réellement effectuée. Un résultat de profilage distinct pourrait être exporté puis affiché dans l'[Inspector](../NOMENCLATURE.md#inspector) sous forme de tri des coûts et répétitions. Le compte des mesures devrait rester indépendant du volume de trace enregistré : une trace [tronquée](../NOMENCLATURE.md#troncature) ne permet pas de reconstruire un profil complet a posteriori. Le calcul du script et ses effets ne seraient jamais rejoués pour produire les statistiques.

Le comportement décrit ici est une cible à concevoir et à valider ; aucun nom d'API, format nouveau ou résultat de performance n'est garanti par cette proposition.

## Avantages

- Identifier les expressions et répétitions qui consomment les budgets du moteur.
- Comparer des coûts de VM entre deux versions d'une règle sur les mêmes scénarios.
- Réserver les recherches de temps natif aux outils adaptés, en séparant clairement les domaines de mesure.

## Inconvénients et risques

| Risque ou coût | Limite ou mesure proposée |
| --- | --- |
| Instrumentation qui modifie les performances | Mesurer le surcoût sur une suite représentative ; documenter le matériel, le mode et l'impact avant de fixer un seuil acceptable. |
| Confusion entre unités et mémoire réelle | Nommer explicitement les unités VM ; ne pas afficher ces compteurs comme des octets CLR ou comme une borne sur un callback natif. |
| Double comptage des enfants | Séparer mesures propres et inclusives, avec des règles de lecture dans l'interface et l'export. |
| Horloges, interruption et callbacks | Étiqueter les durées comme observations ; ne pas promettre d'interrompre un callback bloquant ni de fournir son profil interne. |

## Compatibilité et impact pour les projets consommateurs

Les API existantes resteraient utilisables sans cette option. La forme d'un éventuel champ ou document de profilage devrait être versionnée, avec un comportement clair pour les anciens outils. Un jeu pourrait commencer par quelques invocations de [diagnostic](../NOMENCLATURE.md#diagnostic) ; aucune collecte permanente ni transmission externe ne serait requise.

## Exemples — trois au maximum

### Exemple 1 — Boucle de recherche coûteuse

Le développeur constaterait qu'une petite expression est évaluée des milliers de fois dans une boucle, même si sa contribution individuelle semble faible.

### Exemple 2 — Régression après refonte d'une formule

Deux scénarios identiques montreraient des résultats égaux, mais une hausse des instructions exécutées. Il serait alors possible de décider si cette hausse est acceptable.

### Exemple 3 — Appel hôte lent

Un chronométrage ultérieur pourrait isoler le temps observé autour d'un appel, tout en indiquant que le détail interne doit être examiné dans le profileur du jeu.

Les trois situations ci-dessus illustrent un comportement futur proposé ; elles ne sont pas des instructions utilisables avec les API actuelles.

## Critères d'acceptation proposés

- Sur une invocation déterministe, activer le profilage ne change ni résultat typé, ni ordre des callbacks, ni nombre d'effets exécutés.
- Les compteurs d'instructions suivent le même domaine de comptage que les budgets existants, avec une définition explicite de la limite atteinte.
- Les unités d'allocation restent distinctes des octets mémoire et des allocations internes natives.
- Un rapport incomplet ne présente pas les nœuds omis comme ayant un coût nul.
- Aucun coût total n'est reconstruit en additionnant des mesures inclusives incompatibles.
- Les mesures activées et désactivées sont comparées sur une suite de référence avant une décision de diffusion.

## Dépendances et étapes

Le rapport pourrait être exploité seul. F02 fournirait des scénarios comparables ; F05 pourrait faciliter la collecte d'une invocation réelle plus tard. La présence de F05 ne doit pas être obligatoire. Charge relative : élevée pour les garanties de mesure et de non-interférence, même si une première vue de compteurs peut sembler simple.

Ces pistes ne constituent pas un calendrier ni une estimation de charge chiffrée. Un prototype et des usages réels sont nécessaires avant de choisir un périmètre définitif.

## Décisions du premier lot

- Compter les instructions distribuées, les unités imputées au budget et les entrées de nœuds. Chaque instruction et charge est attribuée à un seul nœud compilé quand le bytecode porte une source.
- Agréger toutes les occurrences par nœud avec un plafond de 256 lignes par défaut, réglable de 0 à 1024. Les coûts omis restent visibles dans les totaux.
- Réserver la collecte aux invocations ciblées et comparer son surcoût sur les scénarios de référence. Le chronométrage d’expressions et la mémoire native restent hors du premier lot.
