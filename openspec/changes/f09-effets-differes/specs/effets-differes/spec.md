# Effets différés — delta

## Purpose

Collecter et examiner des intentions d’action avant une éventuelle application par le jeu.

## ADDED Requirements

### Requirement: Collecter un plan d’actions borné

Le mode de collecte SHALL capturer des intentions détachées avec des capacités de collecte explicites et fournir un plan complet à valider par l’hôte. Un calcul échoué ou une capture incomplète ne produit aucun plan applicable.

#### Scenario: Collection modifiée après la collecte

- **WHEN** une collection d’origine est modifiée après la collecte d’une intention
- **THEN** les données déjà capturées restent identiques et la prévisualisation n’applique aucune action

#### Scenario: Révision devenue obsolète

- **WHEN** le jeu examine un plan pour une révision ou cible devenue invalide
- **THEN** la revalidation du jeu refuse l’application
