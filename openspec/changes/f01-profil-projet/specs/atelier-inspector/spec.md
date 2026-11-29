# Profil de projet — delta

## ADDED Requirements

### Requirement: Profil de projet explicite

L’Inspector SHALL accepter un profil compatible sélectionné par l’utilisateur et proposer les formulaires des nœuds déclarés sans exécuter le code du jeu.

#### Scenario: Application d’un catalogue de projet

- **WHEN** l’auteur ouvre un profil compatible contenant un nœud personnalisé
- **THEN** l’éditeur propose les paramètres déclarés et préserve les champs JSON non modifiés

#### Scenario: Profil incompatible

- **WHEN** le format ou les limites du profil sont incompatibles
- **THEN** l’éditeur conserve les brouillons et laisse le catalogue intégré disponible
