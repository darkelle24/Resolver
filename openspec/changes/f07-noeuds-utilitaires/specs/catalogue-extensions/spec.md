# Nœuds utilitaires — delta

## ADDED Requirements

### Requirement: Documenter les opérations candidates de dictionnaire

Les opérations de dictionnaire retenues SHALL distinguer une clé absente d’une clé présente dont la valeur est `null`. Le premier lot accepte des clés texte et signale une erreur de type pour les autres clés. Le catalogue et la trace documentent le contrat et la validation en vérifie les propriétés statiquement disponibles.

#### Scenario: Présence d’une clé associée à null

- **WHEN** une règle vérifie la présence d’une clé associée à `null` puis celle d’une clé absente
- **THEN** la première clé est présente et la seconde est absente

#### Scenario: Remplacement paresseux, si l’opération est retenue

- **WHEN** `dictionary_get_or` lit une clé présente dont la valeur est `null`, puis une clé absente
- **THEN** la première lecture retourne `null` sans évaluer le remplacement et la seconde évalue le remplacement une fois
- **AND** une erreur de type reste une erreur et ne déclenche pas le remplacement
