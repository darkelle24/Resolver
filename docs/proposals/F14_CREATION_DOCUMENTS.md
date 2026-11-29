# F14 — Création guidée de documents

[Proposition OpenSpec](../../openspec/changes/f14-creation-documents/proposal.md)

**Statut — Proposition à discuter.** 29 novembre 2026.

[Sommaire](README.md) · [Interface de l'Atelier](F12_INTERFACE_ATELIER.md)

## Besoin et situation actuelle

Créer un événement ou un objet de [mod](../NOMENCLATURE.md#mod) sans chercher la commande dans l'éditeur. Depuis F12, **Create** ouvre le formulaire de création avec les modèles d'événement, d'objet de mod et d'objet JSON vide. Les documents créés commencent en [brouillon](../NOMENCLATURE.md#workspace). [Guide de l'éditeur actuel](../../tools/trace-viewer/README.md#tabbed-workspace-and-authoring)

## Première version proposée

Ajouter un exemple à chaque type du formulaire existant. Lorsqu’une destination de bureau est connue et autorisée, afficher le chemin prévu et signaler un nom déjà utilisé avant l’écriture. L’enregistrement confirme la destination et applique ses propres contrôles. Dans le navigateur, le téléchargement propose un nom de fichier.

- **Événement** crée un fragment à partir d'un exemple minimal.
- **Objet de mod** initialise les champs du modèle livré.
- **JSON vide** ouvre un objet libre et laisse l'utilisateur définir sa structure.

Les modèles connus peuvent être réutilisés immédiatement. Des modèles propres au jeu pourraient ensuite provenir d'un [profil de projet F01](F01_PROFIL_PROJET.md), avec identification de son contrat.

## Options et compromis

Un menu qui crée instantanément le brouillon favorise les utilisateurs réguliers. Un petit formulaire avant l'édition rend le type, le nom et la destination plus explicites. Le formulaire est proposé pour les modèles livrés, avec un chemin court pour le JSON vide si ce besoin se confirme.

## Exemples et vérification

1. Afficher l’exemple du modèle d’événement lors de la création de `onDefend.json` sans projet ouvert. Indiquer que la destination sera choisie lors de la sortie.
2. Saisir un nom qui correspond à un fichier existant dans le dossier choisi. Afficher le conflit et laisser corriger le nom avant toute écriture.
3. Fermer le formulaire de création avant validation. La sélection et les brouillons de la session restent disponibles.

À préciser avant développement, les premiers modèles propres aux jeux et la possibilité d'ajouter un événement dans un fichier de mod déjà ouvert. L'édition et la sauvegarde suivent le contrat de [F15](F15_MODIFICATION_BROUILLONS.md).
