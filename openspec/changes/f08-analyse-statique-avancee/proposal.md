# F08 — Analyse statique avancée

**Statut du changement OpenSpec — Brouillon de feuille de route, à arbitrer.**

## Why

Signaler certains risques de valeur et de flux avant l’exécution.

## What Changes

- Ajouter un rapport facultatif de lint, borné, sur des littéraux et nœuds intégrés connus. Garder l’incertitude des extensions et flux opaques.

## Capabilities

### New Capabilities

Aucune.

### Modified Capabilities

- `validation-statique` — Validation statique. Le delta ajoute une exigence candidate au contrat existant.

## Impact

Diagnostics et source logique. Le résultat de validation existant demeure indépendant du rapport de lint.

## Décisions ouvertes

Choisir les règles, le format, les niveaux de certitude et les plafonds.

[Fiche détaillée et exemples](../../../docs/proposals/F08_ANALYSE_STATIQUE_AVANCEE.md)
