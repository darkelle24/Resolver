# Conception — Tests de scénarios

## Context

Le cœur expose préparation et exécution, avec des budgets de VM. Le runner de tests actuel vérifie Resolver lui-même.

## Goals / Non-Goals

- **Objectif** — Rejouer des cas isolés avec un contexte simulé explicite.
- **Hors périmètre** — Objets du jeu et chargement de bibliothèques choisies par un scénario.

## Decisions

**Piste à valider.** Construire un processus local qui recrée le contexte par scénario. Utiliser les nœuds intégrés et les fonctions de simulation déclarées. Un runner hors du jeu rend les cas répétables.

## Risks / Trade-offs

Borner indépendamment les entrées, la collecte, les rapports et le délai d’exécution. Les capacités non représentables produisent un résultat incomplet ou refusé, selon le contrat à définir.

## Questions avant implémentation

Choisir le format, les plafonds, la simulation et la convention des codes de sortie.

[Proposition](proposal.md) · [Delta](specs/tests-scenarios/spec.md) · [Fiche détaillée](../../../docs/proposals/F02_TESTS_SCENARIOS.md)
