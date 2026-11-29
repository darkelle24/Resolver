# F09 — Plans d'actions et effets différés

[Proposition OpenSpec](../../openspec/changes/f09-effets-differes/proposal.md)

[Nomenclature des termes](<../NOMENCLATURE.md>)

**Statut : proposition, non implémentée et non engagée.** Date : 29 novembre 2026.

[Sommaire des propositions](README.md) · [Documentation de l'existant](../README.md)

## Résumé

Ajouter un mode qui calcule un [plan d'actions](../NOMENCLATURE.md#effets-differes) sans appliquer immédiatement ces actions au monde du jeu. Le jeu pourrait examiner ce plan, vérifier ses cibles et décider de son application. Cette séparation n'apporterait pas automatiquement une [transaction](../NOMENCLATURE.md#effet-transaction) ou un rollback.

## Situation actuelle vérifiée

Aujourd'hui, les appels hôtes et les écritures sur objets peuvent agir pendant l'exécution. Une erreur ultérieure n'annule pas les effets déjà produits. Le jeu contrôle les fonctions et objets exposés, mais il n'existe pas de [contrat](../NOMENCLATURE.md#api) générique de plan d'actions, de validation puis de reçu d'application.

- [Effets déjà produits en cas d'échec](../RUNTIME.md#effets-déjà-produits-en-cas-déchec).
- [Autorisation de l'adaptateur hôte](../SECURITY.md).
- [Exécution actuelle](../../src/central/runtime/VmEngine.cs).

## Pourquoi l'envisager et ce qu'elle apporterait

Cette piste aiderait les projets qui souhaitent prévisualiser une règle, valider des actions avant de toucher au monde ou tester les intentions d'un événement. Elle ne serait pas utile pour tous les événements, notamment ceux qui dépendent de lectures après chaque mutation immédiate. Elle demande une adaptation explicite des scripts et de l'hôte plutôt qu'une [conversion](../NOMENCLATURE.md#conversion) automatique des [callbacks](../NOMENCLATURE.md#callback) existants.

## Possibilités et alternatives

| Option | Avantage | Inconvénient | Position proposée |
| --- | --- | --- | --- |
| Conserver les effets immédiats | Intégration directe et comportement actuel préservé. | Un calcul interrompu peut avoir déjà modifié le monde. | Mode à conserver pour les usages qui en ont besoin. |
| Collecter un plan avec un [adaptateur](../NOMENCLATURE.md#facade) de commandes | Prévisualisation et contrôle avant l'application ; tests sur les intentions. | Nouveau protocole métier et gestion des cibles devenues périmées. | Option privilégiée pour un mode distinct et volontaire. |
| Fournir une transaction générique ou annuler tous les callbacks | Promesse d'atomicité attractive. | La [VM](../NOMENCLATURE.md#vm) ne connaît pas toutes les ressources et opérations du jeu ; une compensation peut être impossible. | Non retenue comme garantie du cœur. Une transaction reste une responsabilité explicite de l'hôte. |

Ces positions sont des recommandations de cette fiche, pas des décisions déjà prises par le mainteneur.

## Périmètre d'une première version

- Définir un mode séparé de collecte et un [catalogue](../NOMENCLATURE.md#catalogue) d'actions autorisées par le jeu, avec types de paramètres et limites de taille.
- Ne fournir au calcul que des données de lecture appropriées et des fonctions de collecte contrôlées ; aucun objet brut du jeu ni callback d'effet immédiat dans la surface autorisée du script.
- Employer des identifiants de cibles et révisions du monde définis par l'hôte, sans sérialiser de références [CLR](../NOMENCLATURE.md#dotnet-clr) comme preuves de validité.
- Capturer les paramètres de chaque intention comme des données complètes, détachées et bornées au moment de sa collecte. Une valeur non représentable ou une capture [tronquée](../NOMENCLATURE.md#troncature) serait refusée, sans devenir un paramètre exécutable incomplet.
- Limiter nombre d'actions, volume de paramètres et coût du calcul ; jeter le plan incomplet si le calcul échoue.
- Livrer d'abord calcul, affichage et validation d'un plan. L'application réelle resterait une [opération](../NOMENCLATURE.md#noeud) explicitement fournie et déclenchée par le jeu.
- Décrire un résultat d'application par action avant tout ajout d'application intégrée, avec états appliquée, refusée, non tentée ou résultat inconnu.

## Fonctionnement envisagé

Le jeu construirait un contexte de lecture cohérent pour sa règle et autoriserait une surface de collecte. L'événement produirait une valeur et des intentions, sans appliquer ces intentions. L'hôte vérifierait les [capacités](../NOMENCLATURE.md#capacite), paramètres, cibles et révisions du plan avant de choisir son point d'application. Il pourrait refuser un plan périmé. Les lectures et objets de son contexte exigeraient une politique d'isolement bornée : une [copie superficielle](../NOMENCLATURE.md#snapshot) d'un [dictionnaire](../NOMENCLATURE.md#collections) [C#](../NOMENCLATURE.md#csharp-lua) ne rend pas ses objets imbriqués immuables.

Un plan finalisé resterait stable pendant sa prévisualisation, sa validation et son application. Une mutation ultérieure d'une collection source ne changerait pas les paramètres déjà collectés. Modifier une intention produirait un nouveau plan à identifier et vérifier ; un [instantané](../NOMENCLATURE.md#instantane-valeur) de [diagnostic](../NOMENCLATURE.md#diagnostic) partiel ne suffirait pas comme contenu d'une action à appliquer.

Le comportement décrit ici est une cible à concevoir et à valider ; aucun nom d'API, format nouveau ou résultat de performance n'est garanti par cette proposition.

## Avantages

- Prévisualiser ce que la règle souhaite faire et expliquer les actions proposées.
- Tester des intentions sans lancer les actions correspondantes dans une partie.
- Laisser le jeu contrôler ses invariants et son point de [synchronisation](../NOMENCLATURE.md#concurrence) avant les mutations.

## Inconvénients et risques

| Risque ou coût | Limite ou mesure proposée |
| --- | --- |
| Fausse promesse d'absence globale d'effet | Restreindre les capacités du script et les fonctions de collecte. Le code natif de l'hôte et les compilateurs de projet restent du code de confiance ; ce mode ne les confine pas. |
| Monde modifié entre calcul et application | Associer le plan à une révision et faire revalider les cibles et autorisations au point d'application choisi par le jeu. |
| Échec au milieu d'une application | Rendre un reçu par action ; ne pas annoncer l'atomicité ni relancer automatiquement. Un résultat inconnu après un effet possible doit rester inconnu. |
| Plan appliqué deux fois | Attribuer une identité de plan et exiger une politique de dédoublonnage côté hôte. Aucune garantie de persistance du dédoublonnage après redémarrage n'est proposée dans le périmètre initial. |
| Lectures devenues dépendantes des écritures | Ne pas convertir automatiquement une séquence qui lit le monde après l'avoir modifié ; ces scripts doivent rester immédiats ou être réécrits selon un contrat métier. |
| Plan volumineux ou données sensibles | Plafonds imposés par l'hôte sur actions et paramètres, données exportées filtrées et absence de rétention implicite d'objets vivants. |
| Paramètres modifiés après collecte | Capturer des données détachées et complètes ; garder le plan finalisé stable, ou créer un nouveau plan à vérifier. |

## Compatibilité et impact pour les projets consommateurs

Le mode serait facultatif ; les événements actuels conserveraient leurs effets immédiats. Un jeu adoptant les plans devrait définir ses actions, ses identifiants, ses vérifications et son reçu. Une simple déclaration de pureté d'un callback ne prouve pas son absence d'effet ; les fonctions natives utilisées dans ce mode doivent être choisies et auditées par l'hôte. Les formats de plan et de reçu seraient nouveaux et versionnés.

## Exemples — trois au maximum

### Exemple 1 — Prévisualiser une action de combat

Une règle produirait des intentions de dégâts et de coût de ressource. L'interface pourrait les afficher, sans promettre que le monde sera encore identique au moment de l'application.

### Exemple 2 — Cible devenue invalide

Le plan référence une cible supprimée depuis le calcul. Le jeu refuserait cette action ou le plan entier selon sa politique, au lieu d'utiliser une référence périmée.

### Exemple 3 — Application partiellement échouée

La première action a été appliquée et la seconde échoue. Le reçu indiquerait ce qui est connu et ce qui n'a pas été tenté ; le moteur ne prétendrait pas annuler la première action.

Les trois situations ci-dessus illustrent un comportement futur proposé ; elles ne sont pas des instructions utilisables avec les API actuelles.

## Critères d'acceptation proposés

- Dans la surface contrôlée de collecte, aucun appel d'effet immédiat ni objet brut n'est accessible au script.
- Un calcul échoué ne produit aucun plan présenté comme complet ou prêt à appliquer.
- Un plan ne peut pas faire autorité sur une capacité, une cible ou une révision sans revalidation par l'hôte.
- Les tests distinguent plan refusé, application partielle et résultat inconnu ; aucune nouvelle tentative n'est déclenchée automatiquement.
- La prévisualisation et l'import d'un plan n'appliquent aucune action.
- Une collection modifiée après la collecte ne modifie pas une intention antérieure ; un plan modifié doit être revalidé comme un nouveau plan. Une capture partielle est refusée.
- Le protocole documente la limite du dédoublonnage et l'absence d'atomicité ou de rollback universels.

## Dépendances et étapes

Un prototype peut utiliser des fonctions de collecte propres au jeu avant d'en faire un contrat partagé. F02 faciliterait les tests de plans et F06 leur documentation de types, sans prouver leur pureté. F05 ne doit pas permettre d'appliquer un plan simplement parce qu'une session de diagnostic est ouverte. Charge relative : très élevée pour une solution générique ; un adaptateur métier limité peut d'abord tester le besoin.

Ces pistes ne constituent pas un calendrier ni une estimation de charge chiffrée. Un prototype et des usages réels sont nécessaires avant de choisir un périmètre définitif.

## Questions à trancher avant implémentation

- Quels événements peuvent réellement être calculés à partir d'un contexte de lecture cohérent, sans lire leurs propres effets immédiats ?
- Le jeu veut-il refuser tout un plan si une action est invalide, et peut-il garantir ce choix jusqu'à l'application ?
- Quelle identité, durée de validité et politique de dédoublonnage un plan doit-il avoir ?
