# F01 — Profil de projet et éditeur adapté au jeu

[Proposition OpenSpec](../../openspec/changes/f01-profil-projet/proposal.md)

[Nomenclature des termes](<../NOMENCLATURE.md>)

**Statut : proposition, non implémentée et non engagée.** Date : 29 novembre 2026.

[Sommaire des propositions](README.md) · [Documentation de l'existant](../README.md)

## Résumé

Permettre à l'[Inspector](../NOMENCLATURE.md#inspector) de charger les [contrats](../NOMENCLATURE.md#api) propres à un jeu : [catalogue](../NOMENCLATURE.md#catalogue) de [nœuds](../NOMENCLATURE.md#noeud), schémas des événements et informations de version. L'auteur de [mods](../NOMENCLATURE.md#mod) disposerait des opérations et des variables de son projet, au lieu de rester limité à la palette intégrée.

## Situation actuelle vérifiée

L'éditeur importe aujourd'hui le catalogue intégré du dépôt. Les nœuds de projet inconnus restent opaques dans sa vue visuelle et peuvent être modifiés en JSON. Le moteur sait exporter le catalogue de son instance et valider un [fragment](../NOMENCLATURE.md#fragment) contre un schéma fourni par l'hôte. L'Inspector ne compile ni n'exécute actuellement les brouillons.

- [Éditeur et catalogue embarqué](../../tools/trace-viewer/src/app/editor.component.ts).
- [Contrats de nœuds et export](../EXTENSIONS.md).
- [Usage actuel de l'Inspector](../../tools/trace-viewer/README.md).

## Pourquoi l'envisager et ce qu'elle apporterait

Cette piste devient utile dès que le jeu ajoute des opérations personnalisées ou plusieurs contrats d'événement. Elle réduirait les erreurs de nom et la consultation parallèle du code du jeu. Si les mods n'utilisent que les nœuds intégrés et un contexte simple, le gain est plus faible et la palette actuelle peut suffire.

## Possibilités et alternatives

| Option | Avantage | Inconvénient | Position proposée |
| --- | --- | --- | --- |
| Catalogue intégré uniquement | Aucun format ni import supplémentaire ; fonctionnement actuel conservé. | Les extensions du jeu restent peu guidées. | Rester sur cette solution tant que la personnalisation est limitée. |
| Profil importé comme document de données | Palette, documentation et variables adaptées au jeu, tout en restant hors ligne. | Le profil peut devenir périmé ; son contrat doit être versionné. | Option privilégiée pour une première version. |
| Connexion permanente au jeu | Possibilité d'obtenir les contrats de la session active. | Ajoute [appariement](../NOMENCLATURE.md#liaison-locale), disponibilité et sécurité d'un canal. | À réserver à F05 ; inutile pour le premier import. |

Ces positions sont des recommandations de cette fiche, pas des décisions déjà prises par le mainteneur.

## Périmètre d'une première version

- Importer un profil explicitement sélectionné, avec version de format, catalogue et schémas nommés des événements.
- Identifier le jeu et la version du contrat, sans considérer ces champs ou une [empreinte](../NOMENCLATURE.md#empreinte) comme une authentification de l'auteur.
- Choisir le contrat d'un événement depuis une liste fournie par le projet ; ne pas inventer les champs exécutables d'un mod inconnu.
- Afficher les paramètres, types et descriptions des nœuds de projet dans les formulaires.
- Conserver le [brouillon](../NOMENCLATURE.md#workspace) et permettre le retour au catalogue intégré si le profil est refusé.
- Afficher clairement si le profil utilisé correspond au catalogue d'une [inspection](../NOMENCLATURE.md#inspection) ouverte, ou si cette correspondance est inconnue.

## Fonctionnement envisagé

Le jeu produirait un profil à partir de son [registre](../NOMENCLATURE.md#registre) et des schémas qu'il déclare. L'Inspector lirait ce document comme des données, contrôlerait sa forme et ses bornes, puis adapterait ses formulaires. Importer des descriptions ne chargerait aucun [assembly](../NOMENCLATURE.md#nuget), [callback](../NOMENCLATURE.md#callback) ou compilateur de projet. La première version pourrait guider l'édition sans prétendre effectuer la validation officielle du moteur ; celle-ci resterait réalisée par le jeu ou par un [runner](../NOMENCLATURE.md#runner-scenario) compatible.

Le comportement décrit ici est une cible à concevoir et à valider ; aucun nom d'API, format nouveau ou résultat de performance n'est garanti par cette proposition.

## Avantages

- Rendre les extensions du jeu découvrables sans maintenir une seconde liste à la main.
- Partager les mêmes noms, types et descriptions entre les développeurs du jeu et les auteurs de mods.
- Identifier le contrat utilisé lors d'une discussion sur une erreur ou une incompatibilité.

## Inconvénients et risques

| Risque ou coût | Limite ou mesure proposée |
| --- | --- |
| Contrat périmé | Afficher [provenance](../NOMENCLATURE.md#provenance), version et empreinte ; signaler les écarts observables et laisser l'utilisateur remplacer explicitement le profil. |
| Confiance excessive dans la validation | Distinguer aide de formulaire, vérification de données et résultat officiel de [PrepareFragment](../NOMENCLATURE.md#preparation) ; conserver les états incomplets. |
| Profil volumineux ou malveillant | Limiter taille, profondeur, nombre de définitions et volume affiché ; rendre les descriptions comme du texte, sans HTML exécutable. |
| Entretien d'un nouveau format | Versionner le document et tester les champs inconnus ; ne pas copier le compilateur [C#](../NOMENCLATURE.md#csharp-lua) en JavaScript. |

## Compatibilité et impact pour les projets consommateurs

L'import serait facultatif et ne changerait pas le JSON des événements existants. Le projet consommateur devrait fournir ses schémas et distribuer le profil correspondant à sa version. Un ancien Inspector pourrait continuer à ouvrir le JSON sans profiter des formulaires personnalisés ; une version de profil inconnue devrait être refusée sans perdre les fichiers ouverts.

## Exemples — trois au maximum

### Exemple 1 — Opération de dégâts du jeu

Le jeu déclare une opération de dégâts avec cible, quantité et type d'attaque. L'éditeur pourrait afficher ces [entrées](../NOMENCLATURE.md#entrees-parametres) documentées, au lieu de demander à l'auteur de connaître leur forme JSON.

### Exemple 2 — Variables selon l'événement

Un événement d'attaque proposerait les variables de l'attaquant et de la cible ; un événement de commerce proposerait ses propres variables. Ces suggestions ne prouveraient pas que le jeu fournit ensuite les bonnes valeurs.

### Exemple 3 — Inspection provenant d'une autre version

Une inspection créée avant le changement d'un nœud signalerait un écart de contrat avec le profil chargé, plutôt que présenter silencieusement les nouveaux champs comme ceux de l'exécution passée.

Les trois situations ci-dessus illustrent un comportement futur proposé ; elles ne sont pas des instructions utilisables avec les API actuelles.

## Critères d'acceptation proposés

- Un profil de nœud personnalisé produit un formulaire conforme à ses définitions et préserve les champs JSON non édités.
- Aucun code hôte n'est exécuté lors de l'import, de l'affichage ou du changement de profil.
- Un profil inconnu ou hors limites est refusé en conservant les brouillons et inspections utilisables.
- L'interface ne présente pas une simple aide de saisie comme une validation de [compilation](../NOMENCLATURE.md#compilation) ou d'exécution.
- Le catalogue embarqué reste utilisable sans profil ni service en cours d'exécution.

## Dépendances et étapes

La première étape, purement descriptive, est indépendante des cinq autres propositions. Une validation par le moteur pourrait ensuite réutiliser le runner de F02. Une [synchronisation](../NOMENCLATURE.md#concurrence) avec le jeu pourrait utiliser F05, sans devenir obligatoire. Charge relative : moyenne à élevée, surtout pour le format, les formulaires et la gestion des écarts ; aucun délai n'est estimé avant un prototype.

Ces pistes ne constituent pas un calendrier ni une estimation de charge chiffrée. Un prototype et des usages réels sont nécessaires avant de choisir un périmètre définitif.

## Questions à trancher avant implémentation

- Le profil est-il exporté par un outil du jeu ou maintenu par ses développeurs, et qui en garantit la mise à jour ?
- Quels identifiants d'événement peuvent être fournis sans demander à [Resolver](../NOMENCLATURE.md#resolver) de posséder le chargeur des mods ?
- Quels écarts doivent bloquer une édition guidée, et lesquels doivent seulement être affichés comme inconnus ?
