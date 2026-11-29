# Lecture des documents — delta

## ADDED Requirements

### Requirement: Ouvrir explicitement une source courante depuis une capture

Le lecteur SHALL distinguer la source capturée du fichier courant. L’ouverture du fichier courant requiert une action explicite et une cible autorisée et non ambiguë. Si le rapprochement échoue, l’utilisateur peut sélectionner explicitement un fichier parmi les cibles autorisées.

#### Scenario: Source capturée ancienne

- **WHEN** l’auteur choisit l’action d’ouverture pour une source identifiable dans le dossier autorisé
- **THEN** l’Atelier ouvre le fichier courant et la capture garde son texte enregistré

#### Scenario: Chemin externe ou ambigu

- **WHEN** la capture référence un chemin externe ou plusieurs fichiers candidats
- **THEN** aucune lecture implicite n’est lancée et l’utilisateur peut choisir explicitement un fichier autorisé
