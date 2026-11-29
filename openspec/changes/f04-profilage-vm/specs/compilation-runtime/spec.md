# Profilage de la VM — delta

## ADDED Requirements

### Requirement: Collecter des compteurs de VM sur demande

La VM SHALL permettre un profilage désactivé par défaut. Le rapport distingue unités VM et octets mémoire, et indique les données omises.

#### Scenario: Profilage d’une invocation

- **WHEN** le jeu active le profilage pour une règle déterministe
- **THEN** les compteurs sont disponibles sans modifier le résultat ni l’ordre des callbacks

#### Scenario: Rapport borné

- **WHEN** la collecte dépasse son plafond ou s’interrompt avant d’être complète
- **THEN** le rapport indique son état partiel et les nœuds omis ne sont pas décrits comme ayant un coût nul
