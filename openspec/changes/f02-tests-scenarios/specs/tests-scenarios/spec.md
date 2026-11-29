# Tests de scénarios — delta

## Purpose

Rejouer des fragments Resolver en local avec des contextes contrôlés et des assertions reproductibles.

## ADDED Requirements

### Requirement: Exécuter un scénario avec des capacités simulées

Le runner SHALL isoler le contexte de chaque cas, appliquer ses propres plafonds et distinguer résultat, assertion échouée, erreur du script et cas non exécutable.

#### Scenario: Deux cas déterministes

- **WHEN** deux scénarios utilisent la même règle et des contextes simulés distincts
- **THEN** le runner rapporte le résultat typé de chacun sans réutiliser les locales du précédent

#### Scenario: Capacité indisponible

- **WHEN** un scénario demande une capacité non simulée ou un budget supérieur aux plafonds
- **THEN** le runner refuse le cas sans appeler le jeu et rapporte la cause
