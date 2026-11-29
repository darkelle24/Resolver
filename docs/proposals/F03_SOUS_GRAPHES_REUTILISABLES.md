# F03 — Bibliothèque de sous-graphes paramétrés

[Proposition OpenSpec](../../openspec/changes/f03-sous-graphes-reutilisables/proposal.md)

[Nomenclature des termes](<../NOMENCLATURE.md>)

**Statut : proposition, non implémentée et non engagée.** Date : 29 novembre 2026.

[Sommaire des propositions](README.md) · [Documentation de l'existant](../README.md)

## Résumé

Permettre au jeu de définir une formule ou une règle une seule fois, puis de la réutiliser avec des paramètres dans plusieurs événements. La première piste envisagée est une composition résolue pendant la [préparation](../NOMENCLATURE.md#preparation), avant l'exécution.

## Situation actuelle vérifiée

Le langage comporte expressions, séquences, boucles et [variables locales](../NOMENCLATURE.md#variables) par invocation. Les extensions peuvent être écrites en [C#](../NOMENCLATURE.md#csharp-lua) ou [GDScript](../NOMENCLATURE.md#godot-gdscript) avec des [nœuds](../NOMENCLATURE.md#noeud) et callbacks. Le [catalogue](../NOMENCLATURE.md#catalogue) intégré ne fournit pas de bibliothèque de [sous-graphes](../NOMENCLATURE.md#sous-graphe) [JSON](../NOMENCLATURE.md#json) paramétrés avec résolution de dépendances et [provenance](../NOMENCLATURE.md#provenance) des définitions.

- [Langage et variables locales](../LANGUAGE.md).
- [Compilation des expressions](../../src/central/compiler/VmJsonCompiler.cs).
- [Cache et provenance](../DIAGNOSTICS.md).

## Pourquoi l'envisager et ce qu'elle apporterait

Cette fonction réduirait la duplication de grandes formules entre événements et faciliterait les corrections communes. Elle deviendrait intéressante lorsque plusieurs [mods](../NOMENCLATURE.md#mod) ou contenus répètent réellement les mêmes structures. Si quelques opérations hôtes suffisent, un nœud de projet existant reste plus simple et peut éviter de créer un second système de composition.

## Possibilités et alternatives

| Option | Avantage | Inconvénient | Position proposée |
| --- | --- | --- | --- |
| Copier le JSON ou proposer des modèles d'éditeur | Très peu de changement dans le moteur ; chaque [événement](../NOMENCLATURE.md#fragment) reste autonome. | Une correction commune doit être répercutée dans les copies. | Alternative à garder si la duplication est occasionnelle. |
| Résoudre et développer des sous-graphes à la préparation | Réutilisation de formules JSON avec dépendances connues avant l'invocation. | Expansion, [cache](../NOMENCLATURE.md#cache), [diagnostics](../NOMENCLATURE.md#diagnostic) et portée des paramètres deviennent plus complexes. | Option privilégiée pour une première version sans récursion. |
| Ajouter des appels de fonctions utilisateur à l'exécution | Évite certaines expansions et permettrait des appels plus élaborés. | Introduit cadres d'appel, portée, récursion et nouveaux [budgets](../NOMENCLATURE.md#budgets) runtime. | Non retenu au départ : changement de langage beaucoup plus large. |

Ces positions sont des recommandations de cette fiche, pas des décisions déjà prises par le mainteneur.

## Périmètre d'une première version

- L'hôte fournirait un ensemble explicite de définitions identifiées ; le compilateur n'ouvrirait aucun fichier référencé par le JSON.
- Une définition déclarerait ses paramètres et un résultat ; les appels seraient résolus avant l'exécution.
- Refuser la récursion et les cycles de dépendances dans cette première version.
- Définir une évaluation des arguments une seule fois et dans l'ordre déclaré, sans transformer une formule réutilisée en appel paresseux implicite.
- Prévoir des noms internes distincts pour les paramètres et locales de chaque expansion, sans collision avec les locales de l'appelant.
- Conserver la provenance de la définition et du site d'utilisation, ainsi que des limites sur le développement cumulé.

## Fonctionnement envisagé

Le chargeur du jeu choisirait les définitions disponibles. La préparation résoudrait les identifiants, vérifierait les cycles et les paramètres, puis construirait un programme développé que la VM existante pourrait exécuter. L'identité des dépendances devrait participer au cache. Une erreur devrait permettre de retrouver à la fois la définition fautive et son utilisation, sans faire passer le texte développé pour le fichier original.

Le comportement décrit ici est une cible à concevoir et à valider ; aucun nom d'[API](../NOMENCLATURE.md#api), format nouveau ou résultat de performance n'est garanti par cette proposition.

## Avantages

- Corriger une formule commune sans recopier manuellement la même modification dans chaque événement.
- Partager des règles lisibles entre les auteurs de contenus sans demander une nouvelle extension native pour chaque formule.
- Rendre explicites les dépendances de calcul entre les événements et leur bibliothèque.

## Inconvénients et risques

| Risque ou coût | Limite ou mesure proposée |
| --- | --- |
| Explosion du programme développé | Borner taille totale, profondeur et nombre d'expansions avant [allocation](../NOMENCLATURE.md#allocation) ; refuser une préparation trop grande avec diagnostic localisé. |
| Captures et collisions de variables | Séparer les noms internes de chaque expansion ; spécifier l'usage des variables hôtes et préserver l'isolation de chaque invocation. |
| Références de [collections](../NOMENCLATURE.md#collections) et effets | Conserver la sémantique de référence existante des arguments ; ne pas promettre que la composition clone les objets ou annule leurs mutations. |
| Diagnostic et [compatibilité](../NOMENCLATURE.md#migration) des exports | Définir comment représenter définition et appel ; tester un nouveau contrat d'export ou une extension compatible, sans réinterpréter les champs actuels de source. |

## Compatibilité et impact pour les projets consommateurs

Les scripts qui n'utilisent pas cette possibilité garderaient leur comportement. La syntaxe d'appel n'est pas définie dans cette fiche et ne doit pas être employée dans les mods actuels. Un jeu adoptant des bibliothèques devrait figer ou identifier leurs révisions, résoudre explicitement leurs dépendances et accepter qu'un changement de définition invalide les préparations concernées. Les anciens exports ne fournissent pas encore toutes les informations de provenance envisagées.

## Exemples — trois au maximum

### Exemple 1 — Calcul de dégâts partagé

Une formule paramétrée par force et protection pourrait être utilisée par plusieurs armes. Changer cette formule demanderait de repréparer tous les événements qui en dépendent.

### Exemple 2 — Condition de disponibilité

Une règle commune vérifierait plusieurs conditions de contexte avant d'autoriser une action. La première version évaluerait ses arguments selon le contrat annoncé, sans supposer une exécution paresseuse.

### Exemple 3 — Erreur dans une formule importée

Un diagnostic pourrait montrer la division fautive dans la définition et l'événement qui l'utilise. Ces deux positions éviteraient de renvoyer seulement à un JSON développé difficile à retrouver.

Les trois situations ci-dessus illustrent un comportement futur proposé ; elles ne sont pas des instructions utilisables avec les API actuelles.

## Critères d'acceptation proposés

- Une définition utilisée deux fois ne partage pas accidentellement ses locales internes entre ses deux expansions.
- Chaque argument avec effet observable est évalué une seule fois, dans l'ordre documenté.
- Un cycle, une définition absente ou un budget de développement dépassé bloque la préparation avec une localisation exploitable.
- Changer une dépendance produit un nouveau [handle](../NOMENCLATURE.md#handle) pour les événements concernés, sans modifier ceux déjà retournés.
- Une erreur permet de retrouver définition et utilisation sans inventer de position dans les fichiers originaux.
- Les événements existants sans sous-graphe conservent résultats, erreurs et ordre d'évaluation.

## Dépendances et étapes

F02 est un préalable recommandé pour établir des tests de sémantique et de non-régression avant d'étendre le langage. F01 pourrait ensuite fournir l'édition guidée. Un stockage de bibliothèques ne doit pas dépendre de F05 ni d'un réseau. Charge relative : très élevée, car la proposition touche [compilation](../NOMENCLATURE.md#compilation), cache, portée des noms et formats d'inspection.

Ces pistes ne constituent pas un calendrier ni une estimation de charge chiffrée. Un prototype et des usages réels sont nécessaires avant de choisir un périmètre définitif.

## Questions à trancher avant implémentation

- Une bibliothèque doit-elle être figée par version explicite, par [empreinte](../NOMENCLATURE.md#empreinte) de contenu ou par les deux ?
- Les variables hôtes doivent-elles être obligatoirement passées comme paramètres pour éviter les dépendances cachées ?
- Quelle représentation de la provenance permettra aux anciens outils de refuser ou d'afficher honnêtement les nouveaux exports ?
