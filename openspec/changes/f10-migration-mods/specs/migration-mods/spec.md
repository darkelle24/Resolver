# Migration assistée des mods — delta

## Purpose

Détecter les incompatibilités de contrats entre versions et produire des copies de mods avec des transformations explicables.

## ADDED Requirements

### Requirement: Prévisualiser et appliquer des transformations déclaratives à des copies

L’outil SHALL présenter les transformations et leurs préconditions, écarter les cas ambigus et réserver toute écriture aux copies dans le dossier autorisé.

#### Scenario: Transformation précise

- **WHEN** une règle correspond sans ambiguïté à un fragment sélectionné et la source est inchangée
- **THEN** une copie applique la transformation proposée et préserve les champs non ciblés

#### Scenario: Source modifiée après le diagnostic

- **WHEN** une source a changé depuis la prévisualisation
- **THEN** le plan de transformation est invalidé et l’original est conservé
