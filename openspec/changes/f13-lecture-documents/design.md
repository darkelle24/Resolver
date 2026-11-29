# Conception — Lecture des documents

## Context

L’Atelier affiche des aperçus à la demande et l’Inspector lit les sources capturées présentes dans les exports.

## Goals / Non-Goals

- **Objectif** — Ouvrir à la demande un fichier courant depuis une source capturée.
- **Hors périmètre** — Relire implicitement les chemins d’origine présents dans les exports.

## Decisions

**Piste à valider.** Réutiliser le dossier autorisé pour identifier une source courante et proposer une action distincte. Recueillir une association utilisateur lorsque la source ne correspond pas de manière unique.

## Risks / Trade-offs

Un chemin présent dans un export est une donnée de provenance. Vérifier l’autorisation du fichier courant au moment de l’ouverture. L’action actuelle **Attach this source file** relie du texte à la source d’une capture. Le lien proposé permet d’ouvrir un document courant distinct dans l’Atelier.

## Questions avant implémentation

Décider des formats à prioriser et de la persistance éventuelle des associations.

[Proposition](proposal.md) · [Delta](specs/atelier-inspector/spec.md) · [Fiche détaillée](../../../docs/proposals/F13_LECTURE_DOCUMENTS.md)
