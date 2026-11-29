# F04 — Profilage de la VM

**Statut du changement OpenSpec — Brouillon de feuille de route, à arbitrer.**

## Why

Localiser le coût des événements et dimensionner les budgets.

## What Changes

- Ajouter sur activation explicite des compteurs d’instructions et d’unités d’allocation VM, avec rapport partiel borné.

## Capabilities

### New Capabilities

Aucune.

### Modified Capabilities

- `compilation-runtime` — Compilation et exécution. Le delta ajoute une exigence candidate au contrat existant.

## Impact

Options et résultats d’exécution, attribution aux expressions et export. Les mesures de durée peuvent faire l’objet d’un lot ultérieur.

## Décisions ouvertes

Définir les compteurs inclusifs ou propres et mesurer le coût de collecte.

[Fiche détaillée et exemples](../../../docs/proposals/F04_PROFILAGE_VM.md)
