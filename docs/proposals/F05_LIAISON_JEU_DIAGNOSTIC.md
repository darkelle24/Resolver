# F05 — Liaison locale de diagnostic et rechargement assisté

[Nomenclature des termes](<../NOMENCLATURE.md>)

**Statut : proposition, non implémentée et non engagée.** Date : 29 novembre 2026.

[Sommaire des propositions](README.md) · [Documentation de l'existant](../README.md)

## Résumé

Relier volontairement un jeu en développement à l'[Inspector](../NOMENCLATURE.md#inspector) pour transmettre ses [inspections](../NOMENCLATURE.md#inspection) et demander un rechargement contrôlé d'événement. L'objectif serait de réduire les exports manuels tout en laissant au jeu le contrôle de ses fichiers, de son [thread](../NOMENCLATURE.md#concurrence) et de son état.

## Situation actuelle vérifiée

L'Inspector actuel est hors ligne, bloque les requêtes sortantes et travaille sur des fichiers sélectionnés. Le [chargeur](../NOMENCLATURE.md#mod) d'exemple peut préparer un événement, conserver l'ancien en cas d'échec et exporter une exécution, mais il n'existe pas de surveillance automatique de fichiers dans le moteur. Les effets déjà produits par une exécution ne sont pas annulés automatiquement.

- [Fonctionnement hors ligne de l'Inspector](../../tools/trace-viewer/README.md).
- [Chargeur livré avec l'adaptateur](../../examples/on_attack_loader.gd).
- [Rechargement et effets existants](../RUNTIME.md).
- [Pouvoirs hôtes](../SECURITY.md).

## Pourquoi l'envisager et ce qu'elle apporterait

Cette piste serait utile si les développeurs répètent souvent modifier un fichier, recharger le jeu, provoquer l'événement, exporter et rouvrir une inspection. Elle pourrait réduire ces manipulations. Pour un usage occasionnel ou un jeu distribué aux joueurs, l'échange manuel de fichiers est plus simple et limite la surface exposée ; une connexion active n'est pas un prérequis souhaitable pour utiliser Resolver.

## Possibilités et alternatives

| Option | Avantage | Inconvénient | Position proposée |
| --- | --- | --- | --- |
| Exports manuels actuels | Contrôle explicite et aucun canal de commande à maintenir. | Allers-retours de fichiers et capture parfois difficiles à synchroniser. | À conserver comme mode par défaut et solution de secours. |
| Boîte d'échange dans un dossier choisi | Import automatisé possible sans service réseau général. | Fichiers partiels, identité du producteur et conflits à gérer ; ne fournit pas à elle seule une autorisation de commande. | Alternative pour une première automatisation limitée à l'import. |
| Canal local avec [appariement](../NOMENCLATURE.md#liaison-locale) explicite | Réception d'inspections et commandes de [diagnostic](../NOMENCLATURE.md#diagnostic) clairement séparées. | Nouveau protocole, authentification locale et gestion des droits nécessaires. | Option envisagée pour une session interactive ; aucune ouverture réseau par défaut. |

Ces positions sont des recommandations de cette fiche, pas des décisions déjà prises par le mainteneur.

## Périmètre d'une première version

- Livrer uniquement la réception d'inspections ; aucune commande de rechargement ni d'exécution d'événement ne serait disponible dans cette livraison.
- Exiger une activation explicite côté jeu de développement et un appariement de la session, avec contrôle d'accès du système d'exploitation et preuve de session.
- Limiter le protocole à des messages versionnés et bornés ; ne pas transformer le canal en lecture de fichier, appel de méthode ou exécution de code arbitraire.
- Distinguer recevoir la prochaine vraie inspection d'une demande d'exécuter un événement : la première n'autorise pas la seconde.

## Fonctionnement envisagé

Le jeu annoncerait les [capacités](../NOMENCLATURE.md#capacite) de la session après appariement. Il pourrait transmettre une inspection lors d'une [invocation](../NOMENCLATURE.md#invocation) réelle déjà prévue ; le visualiseur ne rejouerait rien pour la recevoir. Fermer la session mettrait fin à la réception.

### Étape ultérieure facultative : commandes de rechargement

Cette étape demanderait une décision et une revue distinctes avant développement. Une commande autorisée utiliserait un identifiant d'événement fourni par le jeu et une révision attendue, jamais un chemin arbitraire envoyé par l'Inspector. Le chargeur relirait ses propres sources autorisées, préparerait un nouvel événement et remplacerait son [handle](../NOMENCLATURE.md#handle) seulement après réussite. Il conserverait son ordre de chargement et de fusion des mods. Les commandes seraient appliquées sur le thread et au moment décidés par le jeu, avec un résultat explicite de réussite, refus, conflit ou déconnexion. Fermer la session révoquerait aussi son droit de commande.

Le comportement décrit ici est une cible à concevoir et à valider ; aucun nom d'[API](../NOMENCLATURE.md#api), format nouveau ou résultat de performance n'est garanti par cette proposition.

## Avantages

- Accéder plus rapidement à l'inspection correspondant à une action observée en jeu.
- Distinguer les étapes source sauvegardée, événement préparé et invocation réellement exécutée.
- Éviter de quitter entièrement une session de développement pour chaque modification de formule.

## Inconvénients et risques

| Risque ou coût | Limite ou mesure proposée |
| --- | --- |
| Service de commande exposé par erreur | Fonction inactive par défaut, prévue pour le développement, capacité minimale, contrôle d'accès local et révocation explicite de session. |
| Confusion entre capture et exécution | Aucune commande implicite de lancement d'événement dans le périmètre initial ; l'utilisateur sait si l'outil attend une future invocation. |
| Thread [Godot](../NOMENCLATURE.md#godot-gdscript) et état concurrent | Mettre les requêtes en attente côté jeu et les appliquer sur son thread autorisé, au point de synchronisation qu'il choisit. |
| Sources périmées et pertes d'état | Comparer la révision attendue, refuser les conflits, préserver le handle précédent après échec de [préparation](../NOMENCLATURE.md#preparation) ; ne pas promettre un [rollback](../NOMENCLATURE.md#effet-transaction) du monde. |
| Volume de captures et données du jeu | Limiter fréquence, taille, durée et nombre de captures ; filtrer les données sensibles côté hôte et ne rien envoyer à un service externe par défaut. |

## Compatibilité et impact pour les projets consommateurs

Le fonctionnement sur fichiers resterait disponible et aucun jeu ne devrait embarquer automatiquement un service actif. La connexion interactive modifierait une frontière de sécurité aujourd'hui fermée : elle demanderait un choix de protocole et une revue dédiée avant implémentation. Le canal devrait annoncer ses versions et capacités, refuser les commandes incompatibles et permettre une déconnexion sans perdre les fichiers en cours d'édition.

## Exemples — trois au maximum

### Exemple 1 — Capturer une attaque réelle

Le développeur demande d'attendre la prochaine inspection de l'événement d'attaque. Le jeu produit cette inspection quand l'attaque se produit réellement, sans provoquer une attaque supplémentaire.

### Exemple 2 — Recharger une règle devenue invalide, étape ultérieure

Une demande autorisée arrive sur la révision attendue ; le chargeur trouve une variable inconnue. Il renvoie le diagnostic et conserve le dernier handle valide.

### Exemple 3 — Éditeur devenu périmé, étape ultérieure

Le jeu a déjà adopté une autre révision lorsque la requête arrive. Il refuse le remplacement et explique le conflit, plutôt que réinstaller silencieusement une ancienne règle.

Les trois situations ci-dessus illustrent un comportement futur proposé ; elles ne sont pas des instructions utilisables avec les API actuelles.

## Critères d'acceptation proposés

### Livraison initiale : réception seule

- Aucune session n'est ouverte sans activation et appariement ; la fermeture révoque ses capacités.
- Le protocole refuse chemins arbitraires, messages trop grands et toute commande de rechargement ou d'exécution.
- Recevoir une inspection ne déclenche aucune exécution supplémentaire ni appel hôte.
- Le mode fichiers continue à fonctionner quand le canal est absent, incompatible ou déconnecté.

### Conditions supplémentaires avant une étape de commande

- Aucune commande n'est acceptée sans une autorisation propre à cette capacité et à la session.
- Toute requête touchant Godot est appliquée sur le thread autorisé et au moment choisi par le jeu.
- Un échec de préparation ou un conflit de révision ne remplace pas le handle actif.

## Dépendances et étapes

Une première réception peut réutiliser les exports existants sans F01 ni F02. Le rechargement interactif requiert un [adaptateur](../NOMENCLATURE.md#facade) du chargeur du jeu ; il ne peut pas être fourni universellement par Resolver seul. F01 faciliterait l'échange de contrats et F04 les mesures. Charge relative : très élevée pour le protocole, les autorisations et la synchronisation ; à traiter après un besoin utilisateur confirmé.

Ces pistes ne constituent pas un calendrier ni une estimation de charge chiffrée. Un prototype et des usages réels sont nécessaires avant de choisir un périmètre définitif.

## Questions à trancher avant implémentation

- Un import automatique depuis un dossier autorisé suffit-il avant d'introduire un canal de commande ?
- Quel mécanisme local d'appariement et de contrôle d'accès est compatible avec les plateformes réellement ciblées ?
- À quel point du cycle du jeu un remplacement de handle est-il autorisé sans perturber ses propres invariants ?
