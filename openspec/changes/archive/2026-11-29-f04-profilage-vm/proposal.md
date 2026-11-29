# F04 — Profilage de la VM

**Périmètre retenu — Compteurs déterministes par invocation.**

## Why

Localiser le coût des événements et dimensionner les budgets.

## What Changes

- Ajouter des compteurs d’instructions, d’unités d’allocation VM et d’entrées par nœud compilé, sur activation explicite en C# et Godot.
- Exporter un rapport JSON versionné et l’explorer dans l’Inspector local, avec les liens vers les fichiers du projet ouvert.

## Capabilities

### New Capabilities

Aucune.

### Modified Capabilities

- `compilation-runtime` — Compilation et exécution. Le delta ajoute une exigence candidate au contrat existant.

## Impact

Options et résultats d’exécution, attribution aux expressions et export. Les mesures de durée peuvent faire l’objet d’un lot ultérieur.

## Périmètre

Le premier lot agrège les coûts propres. La conception fixe les règles d’attribution et le plafond de collecte.

[Fiche détaillée et exemples](../../../../docs/proposals/F04_PROFILAGE_VM.md)
