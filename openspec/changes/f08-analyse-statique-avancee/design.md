# Conception — Analyse statique avancée

## Context

Le validateur ne calcule pas les valeurs et conserve les sorties opaques à any.

## Goals / Non-Goals

- **Objectif** — Signaler des défauts de valeur ou de flux sur un domaine explicite.
- **Hors périmètre** — Évaluer les extensions ou changer l’acceptation par les API en place.

## Decisions

**Piste à valider.** Ajouter une analyse séparée à résultats certains, possibles ou inconnus. Suivre d’abord les locales dans les séquences et branches simples, avec un domaine d’opérations intégrées explicite.

## Risks / Trade-offs

Limiter les états de flux et les diagnostics. Les chemins inconnus élargissent l’incertitude. Vérifier les règles Int32 et Float32 avec les cas du moteur.

## Questions avant implémentation

Choisir les règles, le format, les niveaux de certitude et les plafonds.

[Proposition](proposal.md) · [Delta](specs/validation-statique/spec.md) · [Fiche détaillée](../../../docs/proposals/F08_ANALYSE_STATIQUE_AVANCEE.md)
