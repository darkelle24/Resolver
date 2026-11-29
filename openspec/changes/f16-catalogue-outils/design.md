# Conception — Catalogue et accès aux outils

## Context

All tools décrit déjà les parcours et les formats attendus. Compare est accessible depuis Inspect. Le navigateur masque la réception quand aucun pont natif ne la fournit.

## Goals / Non-Goals

- **Objectif** — Orienter l’utilisateur vers la sélection des fichiers et l’import disponibles depuis l’outil.
- **Hors périmètre** — Mettre en œuvre les futurs outils F02, F04 et F10 dans ce lot.

## Decisions

**Piste à valider.** Relier le besoin d’une deuxième capture à son sélecteur dans Compare. Présenter la raison de l’indisponibilité de la réception dans le navigateur et proposer l’import manuel à cet endroit.

## Risks / Trade-offs

Vérifier chaque action au clavier et dans le navigateur. Un outil conditionné au pont natif peut être présenté avec son prérequis et l’équivalent d’import manuel lorsqu’il existe.

## Questions avant implémentation

Choisir la présentation des entrées et le premier cas d’ajout d’outil à vérifier au clavier.

[Proposition](proposal.md) · [Delta](specs/atelier-inspector/spec.md) · [Fiche détaillée](../../../docs/proposals/F16_CATALOGUE_OUTILS.md)
