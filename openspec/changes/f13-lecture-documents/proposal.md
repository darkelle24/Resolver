# F13 — Lecture des documents

**Statut du changement OpenSpec — Brouillon de feuille de route, à arbitrer.**

## Why

Relier la source capturée d’une inspection à son fichier courant lorsqu’il est identifiable.

## What Changes

- Compléter les aperçus et l’import livrés avec une ouverture explicite du fichier courant et une association manuelle en cas d’ambiguïté.

## Capabilities

### New Capabilities

Aucune.

### Modified Capabilities

- `atelier-inspector` — Atelier de l’Inspector. Le delta ajoute une exigence candidate au contrat existant.

## Impact

Lecteurs et modèle de confiance du dossier choisi. Les autres formats de lecture restent à prioriser.

## Décisions ouvertes

Décider des formats à prioriser et de la persistance éventuelle des associations.

[Fiche détaillée et exemples](../../../docs/proposals/F13_LECTURE_DOCUMENTS.md) · [Comportement déjà livré](../../specs/atelier-inspector/spec.md)
