# F05 — Rechargement assisté

**Statut du changement OpenSpec — Brouillon de feuille de route, à arbitrer.**

## Why

Explorer un rechargement déclenché depuis l’Inspector. La réception locale d’une inspection est déjà disponible.

## What Changes

- Définir une commande optionnelle, distincte de la réception actuelle, avec autorisation par session, révision attendue et décision du chargeur.

## Capabilities

### New Capabilities

- `rechargement-assiste` — Rechargement assisté.

### Modified Capabilities

Aucune.

## Impact

Adaptateur du chargeur, protocole et frontière de confiance. Le protocole doit être décidé avant implémentation.

## Décisions ouvertes

Décider de l’appariement, du transport, de la révocation et du point de synchronisation.

[Fiche détaillée et exemples](../../../docs/proposals/F05_LIAISON_JEU_DIAGNOSTIC.md) · [Comportement déjà livré](../../specs/reception-inspection/spec.md)
