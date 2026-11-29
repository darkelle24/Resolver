# F05 — Liaison locale de diagnostic et rechargement assisté

[Proposition OpenSpec](../../openspec/changes/f05-rechargement-assiste/proposal.md)

[Nomenclature des termes](../NOMENCLATURE.md) · [Sommaire des propositions](README.md)

**Statut de la première livraison — réception d'inspections disponible dans les sources.** Décision du 29 novembre 2026. Les commandes de rechargement restent à concevoir.

## Besoin et décision

Pendant le développement, le jeu peut transmettre l'[inspection](../NOMENCLATURE.md#inspection) du prochain événement réellement joué. Le dossier d'échange sélectionné dans l'[Inspector](../NOMENCLATURE.md#inspector) évite l'export manuel à chaque essai et permet de garder une inspection Before et un brouillon ouverts. Le mode **Open inspection** reste accessible pour les exports manuels, y compris dans le navigateur.

La première livraison retient un dossier local pour automatiser une capture à la fois. Un canal interactif impliquerait un protocole, un appariement et des autorisations qui deviennent pertinents si un jeu doit recevoir des commandes. La VM, les contrats JSON et les callbacks du jeu n'ont pas de nouvelle dépendance.

## Réception d'une inspection

1. Appeler `start_inspection_exchange() -> String` sur le [chargeur d'exemple](../../examples/on_attack_loader.gd) dans un build Godot de débogage. Il crée un dossier `resolver-inspection-<32 hexadécimaux>` sous `user://` et retourne son chemin absolu. Une chaîne vide signale un échec. Un démarrage réussi ferme la session précédente.
2. Dans l'Inspector de bureau, sélectionner ce dossier avec **Receive from game**. L'Inspector accepte une capture pendant deux minutes à compter de la validation du dossier. Il vérifie le seul fichier attendu à environ 500 ms d'intervalle et peut recevoir un fichier déjà publié. **Stop waiting** annule l'attente dans l'Inspector. Un accès au disque déjà engagé peut se terminer ensuite et son résultat est ignoré. Le jeu garde la maîtrise de sa session.
3. Jouer normalement. La prochaine invocation de `execute_attack` avec une préparation valide consomme l'armement si elle commence dans les deux minutes suivant le démarrage côté jeu. Une invocation déjà entamée dans cette fenêtre peut publier à sa fin. Le chargeur utilise l'export qu'il produit déjà pour cette invocation. Une erreur VM expliquée est incluse dans l'inspection. Une erreur de conversion en amont de l'explication, comme `INVALID_ARGUMENT`, consomme aussi l'armement et produit l'export d'exécution autonome.
4. Sélectionner **Open received inspection** pour appliquer le même chargement que pour un export manuel. Une réception seule conserve l'onglet et les inspections affichées. Ouvrir une capture valide remplace After, avec conservation de Before et des brouillons. Un export invalide affiche une erreur et permet de continuer à examiner l'inspection courante.

## Frontière et durée de vie

- Le jeu publie `inspection.v1.json` par renommage dans le même dossier après fermeture de `inspection.tmp`. Le fichier contient un export `resolver_inspection` v1 ou un export d'exécution autonome en cas d'échec avant explication. Les deux formats suivent le [contrat d'import de l'Inspector](../EVENT_INSPECTION.md#user-workflow). La limite de 8 Mio UTF-8 borne le fichier publié et lu. La sérialisation et l'instrumentation existantes du chargeur restent soumises à leurs propres coûts et budgets. Un échec de publication laisse le résultat de jeu et l'export manuel disponibles.
- L'Inspector résout le dossier choisi, vérifie son nom puis son identité pendant la lecture. Il attend uniquement si le fichier final est absent. Un fichier final non ordinaire, lié, trop grand ou invalide en UTF-8 interrompt cette attente, comme un remplacement ou une modification détectés pendant la lecture. Un autre nom de version n'est pas lu. Le contenu JSON et sa version sont contrôlés lors de l'ouverture selon le format d'export.
- L'accès repose sur le choix explicite du dossier par l'utilisateur et les permissions du système de fichiers. Utiliser un `user://` local réservé au compte de développement. Le nom aléatoire isole les sessions. Un processus qui peut écrire dans le dossier appartient au périmètre de confiance. L'export peut contenir le fragment exact, ses métadonnées et les résultats de jeu. L'exemple ajoute zéro document source facultatif et applique les mêmes règles de données que son export manuel.
- `stop_inspection_exchange()`, un nouvel armement réussi ou `close()` côté jeu retirent le fichier publié et le dossier dans la mesure où le système de fichiers le permet. Une capture déjà reçue reste ouvrable dans l'Inspector. Après un arrêt brutal, retirer manuellement les anciens dossiers. Un ancien dossier explicitement sélectionné peut encore contenir une capture lisible.

## Critères de vérification

- Un jeu doit activer la capture explicitement. Le démarrage et l'attente ne déclenchent ni invocation, ni appel hôte. Le chargeur publie zéro ou une capture, et le mode de réception permet uniquement de lire le fichier attendu dans le dossier choisi.
- L'Inspector garde Before, After et le brouillon à l'arrivée d'une capture. Une annulation, une expiration ou un fichier refusé permettent de revenir à **Open inspection**.
- Les tests de l'Inspector vérifient les états de réception et l'import, les limites, les liens, les remplacements détectés, l'expiration et l'annulation. Le smoke Godot vérifie la capture unique, la conservation des résultats, l'erreur autonome, l'échec de publication et le nettoyage.

## Étape ultérieure — rechargement assisté

Un rechargement doit faire l'objet d'une décision et d'une revue distinctes. Le jeu annoncerait sa capacité après appariement et autoriserait la commande pour cette session. L'Inspector fournirait un identifiant d'événement annoncé par le jeu et une révision attendue. L'adaptateur du jeu choisirait ses propres sources dans son ordre habituel de fusion, préparerait le candidat sur le thread autorisé et remplacerait le handle juste au point de synchronisation qu'il contrôle. Un échec ou un conflit conserverait le handle actif. Une réponse distinguerait succès, refus, conflit et déconnexion. La fermeture de session révoquerait l'autorisation et les effets déjà produits par une invocation suivraient le [contrat runtime](../RUNTIME.md).

La réception est indépendante de F01 et F02. Un rechargement nécessite un adaptateur du chargeur du jeu. F01 apporterait un contrat de projet et F04 des mesures si ces chantiers sont retenus.
