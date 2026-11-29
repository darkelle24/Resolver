# Conception — Profilage de la VM

## Context

La VM compte déjà les instructions et des unités d’allocation pour ses limites. Les traces relient les expressions compilées à leur évaluation.

## Goals / Non-Goals

- **Objectif** — Attribuer le coût VM aux invocations et aux expressions.
- **Hors périmètre** — Mesure de la mémoire CLR et des allocations natives.

## Decisions

**Piste à valider.** Réutiliser les points de comptage et la correspondance source lorsqu’ils ont le même sens. Définir les compteurs agrégés et leur unité avant d’ajouter un coût temps.

## Risks / Trade-offs

Plafonner les métriques attachées aux expressions et mesurer le surcoût avec et sans collecte. Présenter les compteurs partiels en cas d’erreur ou de troncature.

## Questions avant implémentation

Définir les compteurs inclusifs ou propres et mesurer le coût de collecte.

[Proposition](proposal.md) · [Delta](specs/compilation-runtime/spec.md) · [Fiche détaillée](../../../docs/proposals/F04_PROFILAGE_VM.md)
