# F03 — Sous-graphes paramétrés

**Statut du changement OpenSpec — Brouillon de feuille de route, à arbitrer.**

## Why

Réutiliser une formule JSON en conservant le contrôle du jeu sur les définitions.

## What Changes

- Étudier une résolution des définitions fournies explicitement par l’hôte pendant la préparation, avec portée locale, provenance et taille d’expansion bornées.

## Capabilities

### New Capabilities

Aucune.

### Modified Capabilities

- `compilation-runtime` — Compilation et exécution. Le delta ajoute une exigence candidate au contrat existant.

## Impact

Préparation, cache, provenance et langage. La forme JSON et le modèle de version restent à décider.

## Décisions ouvertes

Fixer la représentation des identifiants, la portée et l’identité des dépendances du cache.

[Fiche détaillée et exemples](../../../docs/proposals/F03_SOUS_GRAPHES_REUTILISABLES.md)
