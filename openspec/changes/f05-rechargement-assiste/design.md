# Conception — Rechargement assisté

## Context

La réception actuelle est en lecture seule côté Inspector et passe par un dossier de capture. Le jeu choisit son handle actif.

## Goals / Non-Goals

- **Objectif** — Préserver le contrôle du chargeur sur le remplacement de handle.
- **Hors périmètre** — Changer le format d’inspection ou la réception locale livrée.

## Decisions

**Piste à valider.** Placer l’autorisation, la sélection des sources et l’échange de handle dans l’adaptateur du jeu. Définir une réponse distincte pour succès, refus, conflit, échec ou déconnexion.

## Risks / Trade-offs

Vérifier l’autorisation et la révision au point où le jeu remplace le handle. Définir le transport et la révocation avant d’ouvrir un canal de commandes.

## Questions avant implémentation

Décider de l’appariement, du transport, de la révocation et du point de synchronisation.

[Proposition](proposal.md) · [Delta](specs/rechargement-assiste/spec.md) · [Fiche détaillée](../../../docs/proposals/F05_LIAISON_JEU_DIAGNOSTIC.md)
