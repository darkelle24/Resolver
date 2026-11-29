# Rechargement assisté — delta

## Purpose

Demander au chargeur du jeu de préparer et remplacer un handle d’événement dans une session autorisée.

## ADDED Requirements

### Requirement: Soumettre un rechargement autorisé au chargeur

Le jeu SHALL accepter une demande uniquement pour un événement annoncé et une session autorisée. Le chargeur décide des sources, du thread et du moment de remplacement. Il contrôle encore l’autorisation et la révision au point d’échange et ne remplace le handle actif que si la préparation a réussi.

#### Scenario: Remplacement autorisé

- **WHEN** le candidat est prêt et que l’autorisation et la révision attendue restent valides au point d’échange
- **THEN** le chargeur remplace le handle actif au point de synchronisation et rapporte le succès

#### Scenario: Révision concurrente

- **WHEN** la révision attendue est différente au point d’échange, y compris après une préparation commencée sur une révision compatible
- **THEN** le jeu rapporte un conflit et conserve le handle actif

#### Scenario: Autorisation retirée

- **WHEN** la session est déjà non autorisée ou perd son autorisation avant l’échange
- **THEN** le jeu refuse le remplacement et conserve le handle actif

#### Scenario: Préparation candidate en échec

- **WHEN** une demande autorisée désigne la révision en cours mais le candidat ne se prépare pas
- **THEN** le chargeur retourne l’échec et conserve le handle actif
