# F06 — Contrats des fonctions hôtes

**Statut du changement OpenSpec — Brouillon de feuille de route, à arbitrer.**

## Why

Détecter les erreurs d’arguments des fonctions nommées qui choisissent un contrat.

## What Changes

- Décrire les signatures optionnelles et lier le contrat au callback de la même révision pendant l’invocation.

## Capabilities

### New Capabilities

Aucune.

### Modified Capabilities

- `catalogue-extensions` — Catalogue et extensions. Le delta ajoute une exigence candidate au contrat existant.

## Impact

RegisterFunction, validation, diagnostics et catalogue des fonctions. Les fonctions historiques restent utilisables.

## Décisions ouvertes

Décider de l’API, du catalogue, des conventions de type et du résultat d’un contrôle dynamique échoué.

[Fiche détaillée et exemples](../../../docs/proposals/F06_CONTRATS_FONCTIONS_HOTES.md)
