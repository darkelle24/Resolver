# F11 — Nœud de mémoïsation `memoize`

[Proposition OpenSpec](../../openspec/changes/f11-noeud-memoize/proposal.md)

[Nomenclature des termes](<../NOMENCLATURE.md>)

Proposition du 29 novembre 2026, à valider sur un scénario de jeu avant implémentation.

[Sommaire des propositions](README.md) · [Documentation de l’existant](../README.md)

## Résumé

Placer un nœud `memoize` autour d’un sous-arbre déterministe et sans effet de bord. Au premier passage pour un ensemble de valeurs, Resolver calcule et conserve le résultat. Quand ces valeurs reviennent, la [VM](../NOMENCLATURE.md#vm) renvoie ce résultat en sautant les instructions du sous-arbre. Quand le cache est plein, il privilégie les combinaisons fréquemment demandées ces derniers temps.

## Situation actuelle vérifiée

Le cache actuel réutilise les scripts compilés. À l’[exécution](../NOMENCLATURE.md#invocation), le compilateur a déjà traduit les lectures de variables et de locales en instructions distinctes et l’exécution suit les sauts des conditions et des opérateurs à court-circuit. Le jeu peut enregistrer des callbacks, et les valeurs du cœur C# peuvent contenir des références mutables. Ces comportements influencent ce que la VM peut mémoriser fidèlement. [Cache et tables d’exécution](../RUNTIME.md) · [Compilation des expressions](../../src/central/compiler/VmJsonCompiler.cs#L158)

## Pourquoi l’envisager et ce qu’elle apporterait

Une règle de score, de sélection ou de classification peut être évaluée plusieurs fois par une boucle ou par des événements successifs. La mémoïsation est intéressante si les combinaisons reviennent souvent et si lire la clé, consulter le cache et mettre à jour ses compteurs coûte moins cher que refaire le calcul. Elle peut ajouter du temps et de la mémoire à une formule courte ou alimentée par des valeurs presque toujours nouvelles.

## Possibilités et alternatives

| Option | Avantage | Coût ou limite |
| --- | --- | --- |
| Conserver les derniers résultats utilisés | Simple à mesurer et rapide à adapter à un nouveau lot d’entrées. | Un défilement de valeurs uniques peut chasser un résultat demandé régulièrement. |
| Privilégier la fréquence récente | Protège les combinaisons récurrentes quand de nombreuses valeurs ne passent qu’une fois. | Ajoute des compteurs hors cache et un mécanisme pour vieillir les scores. |
| Mémoriser dans le code du jeu | Le jeu connaît ses révisions d’état et peut borner ou vider le cache au bon moment. | Demande une intégration spécifique et ne permet pas de placer le cache directement sur une formule JSON. |

Comparer les deux premières politiques sur les mêmes appels avant de figer le réglage exposé par le nœud.

## Périmètre d’une première version

- Brancher une expression à valeur unique et régler le nombre maximal de résultats conservés pour ce nœud. Des plafonds moteur bornent cette capacité et la mémoire totale retenue par les clés, les résultats et les compteurs, même si plusieurs nœuds sont actifs.
- Déduire à la compilation les lectures connues de variables d’entrée et de locales établies avant le nœud. Prévoir de les afficher dans l’[Inspector](../NOMENCLATURE.md#inspector). Si l’analyse du prototype ne sait pas traiter une branche ou une opération, signaler l’incompatibilité à la compilation.
- Autoriser uniquement les opérations intégrées dont les lectures sont analysables et le comportement déterministe et sans effet de bord. Écarter les écritures de locales, les mutations, le hasard et les appels hôtes tant que leurs garanties ne sont pas vérifiables. Par exemple, le jeu peut remplacer une fonction utilisée par `call` entre deux exécutions du même handle. [Deux types de callbacks](../RUNTIME.md#deux-types-de-callbacks)
- Commencer avec des clés et résultats scalaires bornés. Comparer le type et la valeur, distinguer `1` de `1.0` et traiter explicitement les cas limites des flottants, dont les zéros signés et les valeurs non finies, ou les écarter de la v1. Les chaînes sont limitées en taille. Passer par le calcul normal si une valeur rencontrée est hors du périmètre. Les tableaux, dictionnaires et objets demandent des garanties supplémentaires de mutabilité et d’égalité. [Représentation et égalité des valeurs](../../src/central/value/DynValue.cs#L105)
- Garder le cache en mémoire, par occurrence du nœud et par instance d’exécution du jeu, avec réutilisation entre appels à `Execute` dans cette instance. Associer l’état à la version compilée. Un nouveau handle commence avec un cache vide même si l’ancien handle est encore utilisé. Le jeu doit pouvoir réinitialiser son cache, par exemple au changement de partie.

## Fonctionnement envisagé

### Trouver la clé et sauter le calcul

La compilation identifie les lectures qui peuvent influencer le résultat et délimite le bloc d’instructions à sauter. Avant le bloc, la VM tente de former une clé avec les valeurs déjà disponibles. Si une dépendance potentielle est absente ou inexploitable, elle exécute le bloc normalement. Ainsi, vérifier une variable utilisée dans une branche éventuelle ne déclenche pas prématurément l’erreur de lecture que la branche devait contrôler. Cette approche peut provoquer plus de recalculs si la clé inclut des lectures de branches inactives. En cas de collision de hachage, comparer la clé complète avant de servir un résultat.

Si la clé est présente, la VM utilise le résultat conservé et poursuit après le bloc. Sinon, elle exécute le bloc avec les diagnostics habituels et ne propose à l’admission qu’un résultat réussi. Le cache doit indiquer dans la trace que le bloc a été sauté et exposer des compteurs de réutilisation, de recalcul et d’éviction sans enregistrer les valeurs du jeu par défaut.

### Conserver les combinaisons les plus fréquentes

Pour le prototype, compter les demandes pour les clés en cache et garder un historique borné pour les clés récentes qui n’y sont pas. Ce second historique permet à une combinaison de gagner des points avant son admission, en conservant une petite empreinte et un compteur plutôt que son résultat. Une collision dans cet historique peut influer sur l’admission. La restitution passe toujours par la comparaison de la clé complète.

1. Lorsque le cache a de la place, admettre les résultats réussis dont la taille respecte les bornes.
2. Lorsque le cache est plein, recalculer pour une clé absente. N’admettre le résultat que si le score de la clé dépasse celui d’une entrée résidente parmi les moins fréquemment demandées. Entre résidentes de même score, choisir celle qui a servi le moins récemment. À score égal entre candidate et résidente, garder la résidente pour éviter les remplacements en série.
3. Réduire périodiquement les compteurs selon le nombre de demandes, y compris ceux des résidentes. L’historique hors cache doit aussi pouvoir oublier ses anciennes clés. Les combinaisons qui dominaient une phase de jeu perdent ainsi progressivement leur avantage.

Le prototype doit inclure le coût de trouver une entrée à évincer, de vieillir les scores et de construire les clés. Mesurer aussi le gain de la politique de fréquence par rapport à celle qui garde les dernières entrées utilisées.

## Inconvénients et risques

| Risque ou coût | Limite ou mesure proposée |
| --- | --- |
| Résultat périmé si une lecture manque dans la clé | Déduire les dépendances et limiter les opérations à celles analysables. Une clé manuelle qui omet une dépendance pourrait produire un résultat faux. |
| Branches, locales et lectures manquantes | Éviter toute évaluation anticipée du sous-arbre. Revenir au déroulement habituel si la clé ne peut pas être formée sans changer le comportement. |
| Résultat faux malgré une entrée apparemment identique | Définir l’égalité par type, tester les collisions et limiter les valeurs réutilisables aux types dont l’identité ne cache pas un état mutable. Une règle qui accepte des valeurs équivalentes peut arrondir ses entrées avant le calcul en connaissance de cause. |
| Succès à chaud et épuisement de budget à froid | Laisser les limites d’instructions et d’allocations compter le travail réellement effectué. Le remplissage peut réussir ou échouer selon le budget restant. Si un appel plus strict peut invalider le résultat au regard d’une limite de taille, inclure les limites pertinentes dans sa compatibilité ou recalculer. Borner aussi le travail et la mémoire ajoutés par la clé et les compteurs. [Budgets actuels](../RUNTIME.md#budgets-par-défaut) |
| Résultats périmés, mémoire retenue ou accès concurrents | Définir le propriétaire du cache, isoler les parties et les versions, et synchroniser les consultations et insertions. Accepter deux calculs simultanés pour une même clé si cela évite de garder un verrou pendant l’exécution. Après une réinitialisation, un calcul commencé avant celle-ci ne doit pas remplir le nouveau cache. |
| Temps perdu sur des entrées très variées | Borner l’historique de fréquence et mesurer le coût des accès froids, des évictions et de la comparaison. Un bon taux de réutilisation ne garantit pas un gain de temps. |

## Compatibilité et impact pour les projets consommateurs

Le placement du nœud serait volontaire. Les projets qui souhaitent l’utiliser devraient disposer d’un moteur et d’un catalogue qui reconnaissent l’opération, placer le nœud autour d’un calcul admissible et choisir sa capacité. Pour un même calcul admissible sous les limites nécessaires, les passages à froid et à chaud doivent fournir la même valeur typée. Le volume de trace et la consommation effective des budgets peuvent varier avec le contenu du cache.

## Exemples

### Score d’équipement

Une formule coûteuse dépend de la classe, du niveau de l’objet et d’un bonus d’équipe. Tant que les trois valeurs reviennent à l’identique, le résultat est réutilisable. Changer le bonus entraîne un nouveau calcul, même si la classe et l’objet sont identiques.

### Entrée fréquente au milieu de valeurs uniques

Le joueur consulte régulièrement deux configurations de référence et fait défiler une longue liste d’objets uniques. Les objets uniques déclenchent des calculs. Les configurations restent en cache tant que leur fréquence récente leur donne un score supérieur. Si le joueur change durablement de configurations, le vieillissement donne progressivement l’avantage aux nouvelles combinaisons fréquentes.

### Branche facultative

Une formule ne lit `bonus_evenement` que pendant un événement. Si cette valeur manque hors événement, la préparation de la clé rend le cache indisponible pour ce passage. L’évaluation normale de la formule peut réussir en ignorant cette branche.

## Critères d’acceptation proposés

- Le second passage avec la même clé renvoie la même valeur typée et saute effectivement les instructions du sous-arbre. Changer une dépendance utilisée force le calcul correspondant. Deux clés différentes avec la même empreinte ne partagent aucun résultat.
- Une branche ignorée conserve son comportement en présence d’une variable manquante. Sur le chemin qui lit la variable, le diagnostic conserve sa localisation. Si le sous-arbre échoue, par exemple par épuisement du budget, ce passage ne remplit pas le cache.
- Sur un scénario qui alterne des clés uniques et quelques clés fréquentes, la politique conserve les clés demandées régulièrement. Après un changement durable des entrées, une nouvelle clé répétée peut prendre leur place. Résultats et compteurs restent bornés lors de ces deux scénarios.
- Le partage concurrent respecte les limites et ne mélange ni les différentes occurrences du nœud, ni les parties, ni les versions du script. Un résultat réutilisé respecte les limites de taille applicables à l’appel courant.
- Sur une règle représentative, comparer sans cache, par récence et par fréquence récente. Mesurer temps total, coût des accès froids, taux de réutilisation, instructions évitées et mémoire retenue sur plusieurs profils d’appels, dont un changement de phase. Retenir la politique de fréquence si le gain mesuré justifie son surcoût.

## Dépendances et étapes

Commencer par une formule réelle et une suite d’appels représentative. Prototyper ensuite la détection des dépendances et le saut dans la VM, puis comparer les politiques avec ce même scénario. Les scénarios [F02](F02_TESTS_SCENARIOS.md) et les compteurs [F04](F04_PROFILAGE_VM.md) aideraient à réutiliser la validation, si disponibles. La proposition de sous-graphes [F03](F03_SOUS_GRAPHES_REUTILISABLES.md) répond à la réutilisation de formules et ne conditionne pas ce nœud.

## Questions à trancher avant implémentation

- Quelle règle du jeu est assez chère et souvent appelée avec les mêmes valeurs pour justifier la feature ?
- Quels types, opérations et lectures de locales sont nécessaires pour ce premier cas, et à quel moment donner un diagnostic d’incompatibilité ?
- Quel objet du jeu possède le cache, quand le vider et comment répartir le plafond global entre différents nœuds ?
- Quelle capacité et quelle vitesse d’oubli donnent un gain par rapport à la récence seule ? Est-ce utile d’exposer la politique dans le nœud ou de garder un seul réglage de capacité ?
- Le jeu accepte-t-il qu’un appel réussisse à chaud là où un appel à froid épuiserait son budget d’exécution ?
