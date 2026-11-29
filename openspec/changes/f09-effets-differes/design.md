# Conception — Effets différés

## Context

Les appels et écritures du moteur peuvent produire des effets pendant l’invocation. Le jeu choisit les capacités exposées.

## Goals / Non-Goals

- **Objectif** — Préparer un plan détaché que le jeu peut examiner et revalider.
- **Hors périmètre** — Fournir une transaction générique sur le monde du jeu.

## Decisions

**Piste à valider.** Définir un contexte de collecte dont les capacités se limitent à la lecture prévue et à l’enregistrement d’intentions. Détacher et borner les paramètres dès la collecte.

## Risks / Trade-offs

Le jeu revalide cibles et révisions avant toute application explicite. Définir avec lui les états d’application partielle et inconnue, ainsi que le traitement des nouvelles tentatives.

## Questions avant implémentation

Définir les actions du premier jeu, les données autorisées et les responsabilités en cas d’échec.

[Proposition](proposal.md) · [Delta](specs/effets-differes/spec.md) · [Fiche détaillée](../../../docs/proposals/F09_EFFETS_DIFFERES.md)
