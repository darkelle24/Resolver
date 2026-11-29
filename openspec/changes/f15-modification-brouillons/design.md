# Conception — Modification et brouillons

## Context

Les onglets de session gardent le texte du brouillon, même si le JSON est invalide. Les vues Nodes et JSON, les indicateurs de modification et la sauvegarde brute sont disponibles.

## Goals / Non-Goals

- **Objectif** — Identifier une copie de récupération contenant la saisie exacte.
- **Hors périmètre** — Planifier la reprise automatique après fermeture dans ce lot.

## Decisions

**Piste à valider.** Réutiliser le texte et les diagnostics existants pour une action de récupération identifiée comme telle. Proposer une copie distincte via le dialogue du bureau ou le téléchargement du navigateur.

## Risks / Trade-offs

Préserver le texte invalide et les champs non ciblés. La convention de nom ou de format de la copie reste à choisir. Toute persistance au-delà de la session demande une décision sur stockage, durée et effacement.

## Questions avant implémentation

Décider si la reprise après fermeture est nécessaire et quels contrôles projet proposer.

[Proposition](proposal.md) · [Delta](specs/atelier-inspector/spec.md) · [Fiche détaillée](../../../docs/proposals/F15_MODIFICATION_BROUILLONS.md)
