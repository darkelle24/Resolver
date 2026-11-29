# Resolver Atelier

## Purpose

Décrire l'explorateur livré dans F12 et les parcours déjà disponibles de F13 à F16. [Atelier Angular](../../../tools/trace-viewer/src/app/app.component.ts) · [Éditeur](../../../tools/trace-viewer/src/app/editor.component.ts) · [Guide](../../../tools/trace-viewer/README.md#tabbed-workspace-and-authoring)

## Requirements

### Requirement: Explorer et lire un projet

L’Atelier SHALL indexer le dossier sélectionné, permettre la recherche par nom et chemin relatif et charger les aperçus texte et JSON à la demande. Il signale un index partiel. L’index est borné à 5 000 fichiers et la lecture à 2 Mio par aperçu. Le bureau visite au plus 10 000 entrées du système de fichiers et limite la profondeur de parcours à 12. Le navigateur traite au plus 10 000 fichiers fournis par son sélecteur et applique la même limite de profondeur aux chemins de ces fichiers.

#### Scenario: Fichiers homonymes

- **WHEN** le projet contient deux fichiers `sword.json` dans des dossiers différents
- **THEN** leurs chemins relatifs permettent de les distinguer et de choisir l'aperçu voulu
- **AND** la consultation de l'aperçu n'ouvre pas de brouillon d'édition

#### Scenario: JSON invalide dans l’aperçu

- **WHEN** l’auteur prévisualise un fichier JSON lisible dans la limite de taille, avec une erreur de syntaxe
- **THEN** l’Atelier affiche l’erreur et permet de lire le texte d’origine

### Requirement: Créer et conserver des brouillons de session

L'Atelier SHALL créer un brouillon depuis les modèles événement, objet de mod et objet JSON vide. Les onglets gardent les brouillons et les paramètres non appliqués en mémoire lors d’un changement d’onglet, d’aperçu ou d’outil. Ouvrir un nouveau document en édition, créer un brouillon ou enregistrer depuis l’éditeur courant peut demander d’appliquer ou d’abandonner les paramètres en attente.

#### Scenario: De la création à l'inspection et retour

- **WHEN** un auteur crée un événement, modifie un paramètre puis consulte une inspection
- **THEN** le brouillon du document et son paramètre sont encore disponibles au retour

### Requirement: Garder explicites les sorties de l'éditeur

L'éditeur SHALL modifier la plage JSON ciblée pour une édition de nœud et préserver les champs voisins. Sur le bureau, un enregistrement ordinaire vérifie les modifications externes. Le navigateur propose le téléchargement du JSON.

#### Scenario: Brouillon JSON invalide

- **WHEN** l’auteur saisit un JSON invalide puis ouvre la vue des nœuds
- **THEN** l’éditeur indique l’erreur, conserve le texte et permet de rouvrir la vue JSON
- **AND** il signale l’état modifié et permet de sauvegarder ou télécharger le texte du brouillon

#### Scenario: Modification externe

- **WHEN** l'auteur tente un enregistrement ordinaire après une modification du fichier sur disque
- **THEN** l'enregistrement est refusé et le brouillon reste disponible

### Requirement: Rendre les outils accessibles depuis l'atelier

L'Atelier SHALL proposer les outils disponibles dans **All tools** et indiquer leur usage. Une inspection permet d’ouvrir **Compare** et de consulter son profil VM quand il est présent. Un rapport reconnu dans **Project** est ouvrable dans **VM profiling**. Les modes **Receive from game** et **Follow game live** appartiennent à l’application de bureau.

#### Scenario: Choisir le parcours d'inspection dans le navigateur

- **WHEN** un auteur utilise la version navigateur
- **THEN** il peut ouvrir une inspection par le sélecteur de fichiers
