# Catalogue et accès aux outils — delta

## ADDED Requirements

### Requirement: Expliquer les entrées et conditions d’accès des outils

Les parcours d’inspection SHALL indiquer la prochaine entrée à sélectionner quand l’utilisateur souhaite comparer une capture à une autre. Le catalogue SHALL rendre explicite le prérequis de bureau de la réception avec un accès à l’import manuel dans le navigateur.

#### Scenario: Comparaison sans deux captures

- **GIVEN** une inspection ouverte sans deuxième export distinct
- **WHEN** l’auteur veut la comparer à une autre capture
- **THEN** l’interface propose de retenir la première comme Before et d’ouvrir le fichier destiné à After

#### Scenario: Outil réservé au bureau

- **WHEN** l’auteur consulte les outils d’inspection depuis le navigateur
- **THEN** l’outil de réception indique son prérequis de bureau et propose l’import manuel
