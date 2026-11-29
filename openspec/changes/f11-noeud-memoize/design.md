# Conception — Nœud de mémoïsation

## Context

Les handles existants partagent du bytecode réutilisable et les invocations ont des locales indépendantes.

## Goals / Non-Goals

- **Objectif** — Mesurer les recalculs évités avec un cache borné.
- **Hors périmètre** — Mémoriser les effets hôtes ou les collections mutables.

## Decisions

**Piste à valider.** Analyser les dépendances du sous-arbre compilé. Associer le cache borné à une occurrence, une version compilée et une instance de jeu. Examiner des clés scalaires avec type explicite.

## Risks / Trade-offs

Préserver la localisation des erreurs et toutes les limites par invocation. Comparer récence et fréquence récente sous charge et sur changement de phase avant de choisir la rétention.

## Questions avant implémentation

Mesurer la règle de référence, fixer les clés et comparer les politiques de rétention.

[Proposition](proposal.md) · [Delta](specs/compilation-runtime/spec.md) · [Fiche détaillée](../../../docs/proposals/F11_NOEUD_MEMOIZE.md)
