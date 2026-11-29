# Suite de l’interface de l’Atelier — delta

## ADDED Requirements

### Requirement: Rendre accessibles les nouveaux parcours de l’Atelier

Les nouveaux parcours de lecture de source et de récupération de brouillon de l’Atelier SHALL indiquer le document ou la capture visés et garder un chemin de retour utilisable au clavier sur écran étroit.

#### Scenario: Retour au document actif sur écran étroit

- **GIVEN** un écran étroit et un brouillon actif
- **WHEN** l’auteur ouvre au clavier une inspection puis son fichier courant avec le parcours F13 et revient au brouillon
- **THEN** il retrouve le même onglet de brouillon et le focus revient à son entrée de navigation

#### Scenario: Accès depuis un nouveau parcours

- **WHEN** l’auteur lance la récupération d’un brouillon avec le parcours F15
- **THEN** l’action identifie le brouillon actif et conserve sa distinction avec le fichier sur disque ou la capture
