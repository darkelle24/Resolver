# F15 — Modification et brouillons

**Statut du changement OpenSpec — Brouillon de feuille de route, à arbitrer.**

## Why

Permettre d’identifier sans ambiguïté une copie de récupération contenant du JSON invalide.

## What Changes

- Ajouter une option explicite de récupération d’un brouillon invalide, avec une sortie identifiée comme brouillon. La reprise après fermeture reste à décider.

## Capabilities

### New Capabilities

Aucune.

### Modified Capabilities

- `atelier-inspector` — Atelier de l’Inspector. Le delta ajoute une exigence candidate au contrat existant.

## Impact

Éditeur, enregistrement de bureau et téléchargement. Les brouillons de session, l’état modifié, les diagnostics de syntaxe et les contrôles de sauvegarde sont déjà disponibles. Une validation du jeu dépend d’un futur raccordement à F01 ou F02.

## Décisions ouvertes

Décider si la reprise après fermeture est nécessaire et quels contrôles projet proposer.

[Fiche détaillée et exemples](../../../docs/proposals/F15_MODIFICATION_BROUILLONS.md) · [Comportement déjà livré](../../specs/atelier-inspector/spec.md)
