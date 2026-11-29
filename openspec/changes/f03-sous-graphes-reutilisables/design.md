# Conception — Sous-graphes paramétrés

## Context

Le cache actuel se fonde sur le fragment, ses métadonnées et le registre. Le moteur ne gère pas une bibliothèque de définitions JSON.

## Goals / Non-Goals

- **Objectif** — Préserver l’ordre des arguments, la portée et la provenance après expansion.
- **Hors périmètre** — Récursion et résolution de fichiers par les expressions.

## Decisions

**Piste à valider.** Résoudre le graphe de dépendances lors de la préparation plutôt que d’introduire un chargement de fichiers à l’exécution. Préparer des emplacements locaux distincts et tracer le site d’appel et la définition.

## Risks / Trade-offs

Limiter l’expansion cumulée et intégrer l’identité des définitions utilisées au cache. Vérifier l’ordre des arguments et la compatibilité des scripts existants.

## Questions avant implémentation

Fixer la représentation des identifiants, la portée et l’identité des dépendances du cache.

[Proposition](proposal.md) · [Delta](specs/compilation-runtime/spec.md) · [Fiche détaillée](../../../docs/proposals/F03_SOUS_GRAPHES_REUTILISABLES.md)
