# Conception — Nœuds utilitaires

## Context

Les dictionnaires existent comme valeurs. Les extensions du jeu peuvent déjà déclarer leurs propres opérations.

## Goals / Non-Goals

- **Objectif** — Définir un petit ensemble cohérent de nœuds de dictionnaire.
- **Hors périmètre** — Livrer en même temps parcours, hasard et opérations vectorielles.

## Decisions

**Piste à valider.** Traiter un premier lot de dictionnaire avec clés texte. Décider pour chaque nœud la mutation éventuelle, le coût et le traitement d’une clé absente avant de fixer sa définition.

## Risks / Trade-offs

Comparer la palette candidate aux extensions de jeux connues. Régénérer le catalogue, les exemples et vérifier les assertions Godot si les définitions changent.

## Questions avant implémentation

Choisir les nœuds, décider des sémantiques par nœud et vérifier les collisions de noms.

[Proposition](proposal.md) · [Delta](specs/catalogue-extensions/spec.md) · [Fiche détaillée](../../../docs/proposals/F07_NOEUDS_UTILITAIRES.md)
