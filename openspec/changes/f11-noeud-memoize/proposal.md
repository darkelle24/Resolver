# F11 — Nœud de mémoïsation

**Statut du changement OpenSpec — Brouillon de feuille de route, à arbitrer.**

## Why

Éviter les recalculs mesurés de sous-arbres déterministes.

## What Changes

- Évaluer un prototype à clés et résultats scalaires bornés, par occurrence, version compilée et instance du jeu.

## Capabilities

### New Capabilities

Aucune.

### Modified Capabilities

- `compilation-runtime` — Compilation et exécution. Le delta ajoute une exigence candidate au contrat existant.

## Impact

Compilateur, VM, budgets, concurrence, catalogue, traces et mesures sur un cas réel. La politique de rétention reste à évaluer.

## Décisions ouvertes

Mesurer la règle de référence, fixer les clés et comparer les politiques de rétention.

[Fiche détaillée et exemples](../../../docs/proposals/F11_NOEUD_MEMOIZE.md)
