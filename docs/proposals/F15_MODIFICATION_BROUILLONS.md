# F15 — Modification et conservation des brouillons

[Proposition OpenSpec](../../openspec/changes/f15-modification-brouillons/proposal.md)

**Statut — Proposition à discuter.** 29 novembre 2026.

[Sommaire](README.md) · [Interface de l'Atelier](F12_INTERFACE_ATELIER.md)

## Besoin et situation actuelle

Pouvoir lire un document, le corriger et revenir au brouillon après avoir consulté un outil. Depuis F12, **Edit** ouvre les vues **Nodes** et **JSON** en édition. L'historique, la protection des modifications et la vérification des changements sur disque s'appliquent au brouillon. Les onglets conservent les brouillons de la session, y compris les paramètres saisis avant leur application. [Guide de l'éditeur actuel](../../tools/trace-viewer/README.md#tabbed-workspace-and-authoring)

## Parcours livré

L’éditeur montre déjà l’état modifié, vérifie la syntaxe et conserve le texte invalide. Ses vues structurée et JSON utilisent le même brouillon. Une modification de nœud préserve les champs et tokens voisins. L’action **Edit a copy in Project** copie le fragment fusionné d’une inspection. L’enregistrement ordinaire vérifie les modifications externes et le navigateur propose le téléchargement.

## Premier prolongement proposé

Permettre de récupérer le texte invalide dans une copie identifiée comme brouillon. Préciser le nom ou le format de cette copie au moment de la conception. Une validation officielle du jeu demanderait un raccordement ultérieur à ses contrats et à son moteur.

## Options et compromis

Le premier lot garde la conservation en mémoire et la sortie explicite. Reprendre un brouillon après fermeture complète demanderait une politique de stockage local, avec accord, durée et effacement. Le premier lot doit préciser « brouillon de cette session » dans les endroits où cette nuance affecte une action.

## Exemples et vérification

1. Après une erreur de syntaxe, demander une copie de récupération et vérifier qu’elle est identifiée comme brouillon.
2. Rouvrir la copie et vérifier que le texte est identique à la saisie.
3. Annuler l’enregistrement de la copie et retrouver le brouillon actif et le fichier original intact.

À préciser avant développement, le besoin de reprise après fermeture et la présentation des éventuels contrôles issus de [F01](F01_PROFIL_PROJET.md) ou [F02](F02_TESTS_SCENARIOS.md).
