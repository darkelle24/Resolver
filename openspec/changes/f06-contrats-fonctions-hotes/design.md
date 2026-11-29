# Conception — Contrats des fonctions hôtes

## Context

Les nœuds possèdent déjà des contrats d’entrées et de sortie. Une fonction nommée est résolue avec la table du début de l’invocation.

## Goals / Non-Goals

- **Objectif** — Vérifier les signatures que les jeux décident de déclarer.
- **Hors périmètre** — Imposer une nouvelle signature aux fonctions historiques.

## Decisions

**Piste à valider.** Associer signature et callback dans le même enregistrement copié pour l’invocation. Réutiliser les règles prudentes de types du validateur et contrôler à l’exécution les valeurs disponibles.

## Risks / Trade-offs

Le nouveau contrat est volontaire. Un contrôle de résultat intervient après l’appel et doit rendre ses effets éventuels explicites. L’identité des signatures reste indépendante des nœuds.

## Questions avant implémentation

Décider de l’API, du catalogue, des conventions de type et du résultat d’un contrôle dynamique échoué.

[Proposition](proposal.md) · [Delta](specs/catalogue-extensions/spec.md) · [Fiche détaillée](../../../docs/proposals/F06_CONTRATS_FONCTIONS_HOTES.md)
