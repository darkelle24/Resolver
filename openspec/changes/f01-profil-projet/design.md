# Conception — Profil de projet

## Context

Le registre du moteur exporte le catalogue de l’instance. L’éditeur consomme aujourd’hui son catalogue embarqué.

## Goals / Non-Goals

- **Objectif** — Employer le catalogue et le schéma sélectionnés pour la saisie.
- **Hors périmètre** — Compilation ou exécution du jeu dans l’Inspector.

## Decisions

**Piste à valider.** Importer des données descriptives dans la palette et proposer le choix d’un schéma nommé. Un export d’instance fournit des définitions sans exposer le code des nœuds.

## Risks / Trade-offs

Comparer explicitement l’identité décrite du profil et les métadonnées de l’inspection. Une empreinte sert au rapprochement de contrats, sans authentifier le jeu.

## Questions avant implémentation

Choisir le format, les plafonds et les règles de rapprochement avec les inspections.

[Proposition](proposal.md) · [Delta](specs/atelier-inspector/spec.md) · [Fiche détaillée](../../../docs/proposals/F01_PROFIL_PROJET.md)
