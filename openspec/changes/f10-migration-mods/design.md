# Conception — Migration assistée des mods

## Context

Resolver peut exporter un catalogue et valider un fragment avec le registre actif. Le profil et les règles de migration restent à définir.

## Goals / Non-Goals

- **Objectif** — Produire des diagnostics et des copies justifiées.
- **Hors périmètre** — Écrire dans les fichiers originaux ou garantir l’équivalence d’exécution.

## Decisions

**Piste à valider.** Comparer les contrats identifiés, sélectionner les fragments et prévisualiser les plages à modifier. Utiliser des règles déclaratives avec préconditions avant d’écrire une copie.

## Risks / Trade-offs

Vérifier les sources au moment de copier et conserver les fichiers originaux. Signaler les contrats cibles indisponibles et les transformations ambiguës comme contrôles incomplets ou refusés.

## Questions avant implémentation

Choisir les premières différences couvertes, les règles déclaratives et la stratégie de validation cible.

[Proposition](proposal.md) · [Delta](specs/migration-mods/spec.md) · [Fiche détaillée](../../../docs/proposals/F10_MIGRATION_MODS.md)
