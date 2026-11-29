# F07 — Nœuds utilitaires

**Statut du changement OpenSpec — Brouillon de feuille de route, à arbitrer.**

## Why

Fournir des opérations génériques de dictionnaire comme premier lot candidat.

## What Changes

- Étudier dictionary_has, dictionary_get, dictionary_get_or, dictionary_set et dictionary_keys avec des clés texte. Les autres familles restent à sélectionner.

## Capabilities

### New Capabilities

Aucune.

### Modified Capabilities

- `catalogue-extensions` — Catalogue et extensions. Le delta ajoute une exigence candidate au contrat existant.

## Impact

Langage, registre, catalogue intégré, exemples d’inspection et assertions Godot. Vérifier les collisions avec les extensions du jeu.

## Décisions ouvertes

Choisir les nœuds, décider des sémantiques par nœud et vérifier les collisions de noms.

[Fiche détaillée et exemples](../../../docs/proposals/F07_NOEUDS_UTILITAIRES.md)
