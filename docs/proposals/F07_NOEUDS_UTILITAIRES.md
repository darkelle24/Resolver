# F07 — Bibliothèque de nœuds utilitaires

[Proposition OpenSpec](../../openspec/changes/f07-noeuds-utilitaires/proposal.md)

[Nomenclature des termes](<../NOMENCLATURE.md>)

**Statut : proposition, non implémentée et non engagée.** Date : 29 novembre 2026.

[Sommaire des propositions](README.md) · [Documentation de l'existant](../README.md)

## Résumé

Enrichir le langage avec des opérations courantes pour manipuler les [dictionnaires](../NOMENCLATURE.md#collections), parcourir les collections, traiter [null](../NOMENCLATURE.md#null-any-unavailable) et exprimer des calculs. La fiche regroupe les familles de [nœuds](../NOMENCLATURE.md#noeud) proposées ; elle ne recommande pas de toutes les livrer dans une première version.

## Situation actuelle vérifiée

Le [catalogue](../NOMENCLATURE.md#catalogue) intégré expose les opérations arithmétiques principales, les tableaux, if, while, sequence, les locales et les appels hôtes. Il ne propose pas encore les familles ci-dessous sous ces noms. Les dictionnaires et vecteurs existent déjà comme valeurs ; [RegisterNode](../NOMENCLATURE.md#register-node) et [RegisterCompilerNode](../NOMENCLATURE.md#register-compiler-node) permettent au jeu d'ajouter des opérations.

- [Catalogue intégré actuel](../node_catalog.json).
- [Définition des nœuds intégrés](../../src/central/nodes/VmBuiltinNodes.cs).
- [Valeurs et références](../RUNTIME.md).
- [Extensions eager et contrôle de flux](../EXTENSIONS.md).

## Pourquoi l'envisager et ce qu'elle apporterait

Les auteurs peuvent déjà reconstruire certains comportements avec while, if et des [callbacks](../NOMENCLATURE.md#callback), mais ces assemblages rendent les règles longues et multiplient les erreurs de bornes, de présence ou d'ordre d'évaluation. Des primitives génériques apporteraient un vocabulaire commun. Les opérations de métier, comme appliquer des dégâts, resteraient définies par le jeu ; leur ajout au cœur ne serait pas justifié par cette fiche.

## Possibilités et alternatives

| Option | Avantage | Inconvénient | Position proposée |
| --- | --- | --- | --- |
| Utiliser uniquement les assemblages et callbacks existants | Pas de nouveau [contrat](../NOMENCLATURE.md#api) de langage. | Règles répétitives et comportements variables entre jeux. | Suffisant si le besoin reste rare. |
| Ajouter progressivement les primitives génériques | Documentation, validation et [traces](../NOMENCLATURE.md#explain) cohérentes entre projets. | Chaque primitive ajoute des cas limites et des obligations de compatibilité. | Approche privilégiée pour dictionnaires, null et parcours. |
| Distribuer toutes les familles dans une bibliothèque optionnelle | Les jeux choisissent les fonctions utiles ; expérimentation possible. | Versionnement supplémentaire ; certains contrôles paresseux demandent un compilateur spécifique. | À envisager surtout pour vecteurs et aléatoire, sans livrer tout le catalogue d'un coup. |

Ces positions sont des recommandations de cette fiche, pas des décisions déjà prises par le mainteneur.

## Familles de nœuds à étudier

Tous les identifiants ci-dessous sont des noms proposés, absents du catalogue intégré actuel sous cette forme.

| Famille | Nœuds proposés | Ordre d'étude |
| --- | --- | --- |
| Dictionnaires | dictionary_get, dictionary_get_or, dictionary_has, dictionary_set, dictionary_keys | Premier lot : clés string, présence distincte de null. |
| Parcours | foreach ; puis map, filter, any, all | Après fixation de la portée du corps, des mutations et du budget. |
| Valeurs facultatives | is_null, coalesce | Après définition précise de l'évaluation paresseuse. |
| Mathématiques et [conversions](../NOMENCLATURE.md#conversion) | abs, floor, ceil, round, to_int, to_float, to_string | Par petits lots avec règles numériques et types acceptés documentés. |
| Vecteurs | distance, length, normalize, dot | Si les [mods](../NOMENCLATURE.md#mod) utilisent réellement des positions et directions. |
| Aléatoire | random_int, weighted_pick | Bibliothèque optionnelle ou nœuds de projet avec générateur fourni par le jeu. |

Un dictionnaire contenant des clés non string serait refusé par le premier contrat, sans filtrer silencieusement ses entrées. Les nombres aléatoires et conversions de texte demandent des politiques distinctes ; ils ne sont pas nécessaires pour livrer les opérations de dictionnaire.

## Périmètre d'une première version

- Premier lot proposé : dictionary_has, dictionary_get, dictionary_get_or, dictionary_set et dictionary_keys, avec clés de type string seulement. Les autres types de clé déjà représentables dans le cœur resteraient hors de ce premier contrat de nœuds.
- Distinguer une clé absente d'une clé présente valant null. dictionary_get échouerait si elle est absente ; dictionary_get_or évaluerait son remplacement seulement en cas d'absence, sans masquer une erreur de type.
- dictionary_set conserverait la sémantique de référence des collections [C#](../NOMENCLATURE.md#csharp-lua), appliquerait les limites [VM](../NOMENCLATURE.md#vm) aux modifications et retournerait le dictionnaire. dictionary_keys fournirait un ordre ordinal défini pour les clés string.
- Lot suivant possible : is_null, coalesce et foreach. coalesce n'évaluerait son second argument que si le premier vaut null ; il ne capturerait pas les autres erreurs.
- Reporter map, filter, any, all, les calculs supplémentaires et le hasard jusqu'à ce que leurs règles d'évaluation et leurs besoins réels soient confirmés.

## Fonctionnement envisagé

Les nœuds de données et de calcul pourraient réutiliser l'extension des nœuds documentés. Les opérations paresseuses ou qui répètent une [expression](../NOMENCLATURE.md#fragment) devraient utiliser une [compilation](../NOMENCLATURE.md#compilation) contrôlant l'évaluation ; un callback [eager](../NOMENCLATURE.md#evaluation) ordinaire ne suffirait pas. Le catalogue, l'[inférence](../NOMENCLATURE.md#inference), les [diagnostics](../NOMENCLATURE.md#diagnostic) et les traces devraient évoluer ensemble. Les noms proposés ne sont pas une syntaxe disponible dans la version actuelle.

Le comportement décrit ici est une cible à concevoir et à valider ; aucun nom d'API, format nouveau ou résultat de performance n'est garanti par cette proposition.

## Avantages

- Réduire les boucles et conditions de plomberie dans les scripts de mods.
- Partager les mêmes règles de présence, d'arrondi et de parcours entre les projets.
- Rendre les opérations plus faciles à documenter, tester et éditer visuellement.

## Inconvénients et risques

| Risque ou coût | Limite ou mesure proposée |
| --- | --- |
| Trop de nouveaux nœuds à maintenir | Livrer par familles indépendantes et exiger un cas d'usage avant d'ajouter les lots suivants. |
| Aliasing et modification pendant foreach | La cible proposée est une [copie superficielle](../NOMENCLATURE.md#snapshot) bornée des éléments au début du parcours, parcourue dans l'ordre. Les références imbriquées restent partagées ; la copie consomme le budget d'allocation. |
| Portée de item/index et effets | Définir des liaisons de parcours propres au corps, sans écraser les entrées hôtes ou les locales existantes. Évaluer chaque corps au plus une fois par élément ; any/all devraient court-circuiter selon un contrat explicite. |
| Conversions et géométrie | Fixer avant livraison les règles d'arrondi, plage [Int32](../NOMENCLATURE.md#nombres), Float32 non finis et normalisation du vecteur nul ; aucune conversion ne doit masquer un dépassement. |
| Hasard non reproductible | Employer un générateur fourni par le jeu, avec algorithme versionné, état ou graine et ordre d'appels explicites ; aucune source aléatoire globale cachée. |
| Coûts dans un callback natif | Les lots qui travaillent sur des collections doivent borner eux-mêmes leur volume ; le budget d'instructions VM n'interrompt pas les boucles internes du callback. |

## Compatibilité et impact pour les projets consommateurs

L'ajout serait facultatif pour les anciens scripts. Les nouveaux noms devraient être vérifiés contre les nœuds de projet et [alias](../NOMENCLATURE.md#alias) déjà enregistrés, avec une stratégie de compatibilité en cas de collision. Un ancien moteur refuserait ces opérations nouvelles. Les différences de conversion des collections à la frontière [Godot](../NOMENCLATURE.md#godot-gdscript) resteraient celles du cœur ; l'ajout d'un nœud ne garantit pas une mutation du tableau GDScript initial.

## Exemples — trois au maximum

### Exemple 1 — Résistance facultative

Un dictionnaire contient la clé feu avec la valeur null, mais aucune clé glace. La lecture avec remplacement distinguerait ces cas ; une erreur de type resterait une erreur.

### Exemple 2 — Parcours d'une liste de cibles

Un foreach traiterait une liste d'éléments capturée au début du parcours. Ajouter une cible à la collection source pendant le corps ne créerait pas une itération supplémentaire.

### Exemple 3 — Choix pondéré reproductible

Une table de récompenses pourrait être évaluée avec un générateur fourni par le jeu. La reproduction exigerait le même algorithme, le même état initial et le même ordre d'appels, pas seulement une graine isolée.

Les trois situations ci-dessus illustrent un comportement futur proposé ; elles ne sont pas des instructions utilisables avec les API actuelles.

## Critères d'acceptation proposés

- Clé absente, clé présente à null et mauvais type produisent des comportements distincts ; les remplacements paresseux ne sont pas exécutés inutilement.
- Les budgets et erreurs conservent la position du nœud fautif et le contrat de référence existant.
- Les familles ajoutées sont décrites dans le catalogue et testées avec validation, exécution et traces.
- Avant tout lot foreach, la portée du corps, l'ordre, la copie de parcours et les modifications de collections sont fixés et testés.
- Aucun nœud aléatoire ne dépend implicitement d'un générateur global ou d'une horloge.
- Les noms et alias ajoutés disposent d'une stratégie de migration pour les extensions de projet concernées.

## Dépendances et étapes

Le premier lot peut utiliser les tests actuels du cœur, sans attendre F02. F01 pourrait ensuite afficher automatiquement les nouveaux contrats exportés et F08 compléter leurs analyses de valeurs. Les contrôles de flux demandent plus de travail que les opérations eager. Charge relative : moyenne pour un petit lot de dictionnaires, élevée pour l'ensemble des familles.

Ces pistes ne constituent pas un calendrier ni une estimation de charge chiffrée. Un prototype et des usages réels sont nécessaires avant de choisir un périmètre définitif.

## Questions à trancher avant implémentation

- Quelles familles ont plusieurs usages réels dans les mods du jeu, et lesquelles peuvent rester des extensions optionnelles ?
- Comment annoncer les collisions avec des noms déjà utilisés par des projets consommateurs ?
- Quelles règles exactes d'arrondi, de vecteur nul et de tirage pondéré faut-il stabiliser avant d'ajouter les lots correspondants ?
