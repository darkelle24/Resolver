# F10 — Diagnostic de compatibilité et migration assistée des mods

[Proposition OpenSpec](../../openspec/changes/f10-migration-mods/proposal.md)

[Nomenclature des termes](<../NOMENCLATURE.md>)

**Statut : proposition, non implémentée et non engagée.** Date : 29 novembre 2026.

[Sommaire des propositions](README.md) · [Documentation de l'existant](../README.md)

## Résumé

Aider un projet à adopter une nouvelle version du moteur ou de ses [contrats](../NOMENCLATURE.md#api) en repérant les usages incompatibles et en préparant des corrections explicables dans des copies de fichiers. L'outil commencerait par un rapport et une prévisualisation, avec les cas ambigus laissés à une décision humaine.

## Situation actuelle vérifiée

Le moteur exporte un [catalogue](../NOMENCLATURE.md#catalogue) de [nœuds](../NOMENCLATURE.md#noeud), valide des [fragments](../NOMENCLATURE.md#fragment) fournis par le jeu et conserve une [provenance](../NOMENCLATURE.md#provenance) quand elle lui est donnée. L'[Inspector](../NOMENCLATURE.md#inspector) sait éditer les fichiers et comparer des [diagnostics](../NOMENCLATURE.md#diagnostic) ou des inspections. Ces mécanismes ne constituent pas encore un système de règles de [migration](../NOMENCLATURE.md#migration) entre versions ou de transformation d'un ensemble de mods.

- [Catalogue et contrats existants](../EXTENSIONS.md).
- [Sélection des fragments par l'hôte](../INTEGRATION.md).
- [Comparaison et édition actuelles](../../tools/trace-viewer/README.md).
- [Distribution et mise à jour](../DISTRIBUTION.md).

## Pourquoi l'envisager et ce qu'elle apporterait

Cette fonction aiderait les jeux qui font évoluer leurs nœuds et schémas sans vouloir corriger chaque mod à la main. Elle rendrait les incompatibilités visibles avant adoption. Pour un seul renommage ou très peu de contenus, une procédure documentée et une recherche ciblée peuvent rester plus simples qu'un outil de migration.

## Possibilités et alternatives

| Option | Avantage | Inconvénient | Position proposée |
| --- | --- | --- | --- |
| Guide de migration et corrections manuelles | Peu de développement et décision humaine directe. | Oublis et répétitions lorsque les contenus sont nombreux. | Suffisant pour des changements peu fréquents. |
| Rapport de compatibilité et propositions de transformations | Revue des modifications, cas ambigus explicites, copies contrôlables. | Nécessite contrats de versions et règles maintenues par le projet. | Approche privilégiée, en commençant par le diagnostic. |
| Réécriture automatique de tous les [JSON](../NOMENCLATURE.md#json) | Peu d'intervention en apparence. | Risque de toucher des métadonnées, changer des nombres ou inventer une équivalence de comportement. | Non retenue par défaut : le moteur ne possède ni la fusion ni la sémantique métier de chaque champ. |

Ces positions sont des recommandations de cette fiche, pas des décisions déjà prises par le mainteneur.

## Périmètre d'une première version

- Comparer des contrats source et cible identifiés et un ensemble de fragments explicitement sélectionnés par le projet.
- Signaler opérations absentes, paramètres incompatibles et variables de contexte devenues indisponibles, dans la mesure des contrats fournis ; classer les extensions inconnues comme non vérifiées.
- Accepter des règles de migration déclaratives choisies par le développeur, avec préconditions et versions applicables, sans exécuter du code embarqué dans une règle importée.
- Prévisualiser des modifications de plages source précises et leur justification ; commencer par des transformations simples et non ambiguës.
- Écrire uniquement dans un nouveau dossier de copies choisi, sans écraser les originaux. Détecter une source modifiée depuis le diagnostic avant de produire sa copie.
- Valider les fragments cibles avec un moteur et un [registre](../NOMENCLATURE.md#registre) de confiance compatibles ; ne pas charger automatiquement des compilateurs natifs depuis le profil ou la règle.

## Fonctionnement envisagé

Le jeu ou son outil indiquerait les documents et chemins d'événements concernés, car [Resolver](../NOMENCLATURE.md#resolver) ne peut pas découvrir universellement tous les champs exécutables après fusion. L'outil comparerait les contrats puis construirait un plan de transformation lié aux empreintes des sources. Il afficherait les cas sûrs, conflictuels, non couverts ou incomplets. Après confirmation de l'utilisateur, il produirait les copies et un rapport de validation cible. Sans moteur cible disponible, il annoncerait seulement un contrôle de compatibilité incomplet.

Le comportement décrit ici est une cible à concevoir et à valider ; aucun nom d'API, format nouveau ou résultat de performance n'est garanti par cette proposition.

## Avantages

- Préparer une montée de version en voyant précisément les contenus concernés et les actions nécessaires.
- Réduire les corrections répétitives qui peuvent être exprimées sans ambiguïté.
- Conserver une trace des règles appliquées et des points qui demandent une adaptation manuelle.

## Inconvénients et risques

| Risque ou coût | Limite ou mesure proposée |
| --- | --- |
| Confusion entre données et expressions | Utiliser les chemins sélectionnés par l'hôte ; ne pas parcourir les [dictionnaires](../NOMENCLATURE.md#collections) [littéraux](../NOMENCLATURE.md#constante) ou métadonnées comme du code. |
| Perte de texte ou de valeurs numériques | Préserver les segments non modifiés et les tokens, notamment grands nombres de métadonnées, [Float32](../NOMENCLATURE.md#nombres) écrits en JSON et zéro signé ; ne pas resérialiser tout le mod via les nombres JavaScript. |
| Règle périmée ou destructrice | Vérifier versions, préconditions et empreintes ; refuser une application ambiguë. Une [empreinte](../NOMENCLATURE.md#empreinte) identifie un contenu, sans authentifier son auteur. |
| Validation assimilée à une preuve d'équivalence | Distinguer compatibilité statique, [préparation](../NOMENCLATURE.md#preparation) et résultats de scénarios. Aucun de ces contrôles ne prouve tous les effets réels d'une partie. |
| Copies partielles ou accès excessif | Limiter taille, profondeur, nombre de fichiers et sortie à un dossier autorisé ; rendre les échecs par document explicites et ne jamais présenter le dossier partiel comme une migration complète. |
| Chargement de code via un contrat cible | Lire catalogues et règles comme des données ; les éventuels composants natifs du validateur cible sont installés séparément et choisis comme code de confiance. |

## Compatibilité et impact pour les projets consommateurs

L'outil serait optionnel et ne modifierait pas l'exécution normale des mods. Chaque projet devrait fournir la sélection de ses événements et ses contrats applicables. Une migration ne changerait pas automatiquement la version du paquet ou les mods des joueurs. Les règles et rapports seraient versionnés ; les anciens outils devraient refuser les transformations inconnues au lieu de les ignorer silencieusement.

## Exemples — trois au maximum

### Exemple 1 — Paramètre renommé

Une règle applicable à deux versions connues proposerait de renommer un paramètre dans les événements sélectionnés. La prévisualisation montrerait les plages changées et laisserait les autres champs intacts.

### Exemple 2 — Variable supprimée sans remplacement évident

Le rapport retrouverait les événements qui utilisent cette variable. Il les laisserait en adaptation manuelle, au lieu de substituer [null](../NOMENCLATURE.md#null-any-unavailable) ou une valeur inventée.

### Exemple 3 — Fichier modifié après le diagnostic

Le développeur édite le mod pendant la préparation de la migration. La vérification de source refuserait la transformation devenue périmée, puis demanderait un nouveau diagnostic.

Les trois situations ci-dessus illustrent un comportement futur proposé ; elles ne sont pas des instructions utilisables avec les API actuelles.

## Critères d'acceptation proposés

- Aucun fichier original n'est réécrit par le périmètre initial ; seules des copies dans le dossier autorisé peuvent être créées.
- Les champs non sélectionnés comme expressions et les dictionnaires littéraux restent inchangés.
- Toute transformation possède des préconditions vérifiables et une justification ; une ambiguïté bloque son application.
- Une nouvelle application sur une copie déjà migrée est sans transformation répétée, ou est refusée explicitement comme version cible déjà atteinte.
- Un moteur cible absent ou une extension non disponible rend le contrôle incomplet, jamais automatiquement réussi.
- Les rapports distinguent compatibilité, validation et comparaison de scénarios ; une source changée invalide son plan de transformation.

## Dépendances et étapes

F01 pourrait fournir des profils source et cible, mais un premier outil peut lire les catalogues existants et des schémas explicitement fournis. F02 aiderait à comparer quelques comportements avant et après et F08 à enrichir les diagnostics, sans être une preuve d'équivalence générale. La première version peut rester un outil de rapport indépendant de l'Inspector. Charge relative : élevée pour une portée limitée ; très élevée si elle tente de posséder le chargeur de tous les jeux, ce que cette fiche exclut.

Ces pistes ne constituent pas un calendrier ni une estimation de charge chiffrée. Un prototype et des usages réels sont nécessaires avant de choisir un périmètre définitif.

## Questions à trancher avant implémentation

- Quels changements récurrents justifient une règle réutilisable plutôt qu'un guide manuel ?
- Qui maintient et distribue les contrats et règles applicables aux versions d'un jeu ?
- Comment fournir une sélection fiable des expressions lorsque plusieurs mods sont fusionnés par le chargeur du jeu ?
