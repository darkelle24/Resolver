# Analyse statique avancée — delta

## ADDED Requirements

### Requirement: Signaler les constats de lint avec leur certitude

Le linter SHALL localiser les cas couverts, préserver l’incertitude et signaler un résultat partiel, sans exécuter les callbacks ou compilateurs du jeu.

#### Scenario: Division entière littérale par zéro

- **WHEN** le linter analyse une division Int32 intégrée par zéro littéral dans le domaine pris en charge
- **THEN** le rapport localise l’expression et indique un constat certain

#### Scenario: Chemin opaque

- **WHEN** une valeur dépend d’un callback du jeu ou d’un chemin hors du domaine analysé
- **THEN** le linter rapporte l’incertitude sans invoquer le callback ni inventer la valeur
