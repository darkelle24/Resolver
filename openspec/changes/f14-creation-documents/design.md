# Conception — Création guidée

## Context

L’Atelier crée déjà des brouillons de session via trois modèles et confirme le chemin de sauvegarde côté bureau.

## Goals / Non-Goals

- **Objectif** — Présenter le modèle et la destination prévue avant écriture.
- **Hors périmètre** — Créer un fichier sur disque lors de la simple création d’un brouillon.

## Decisions

**Piste à valider.** Réutiliser le choix de modèle et le dialogue d’enregistrement. Enrichir le formulaire avec un exemple et une destination quand elle est connue, sans écrire lors de la création du brouillon.

## Risks / Trade-offs

Le précontrôle de conflit s’applique à une destination de bureau connue et autorisée. Garder les protections finales du parcours de sauvegarde, car le dossier peut changer après ce contrôle. Dans le navigateur, le téléchargement propose un nom sans confirmer le chemin local.

## Questions avant implémentation

Choisir les exemples de modèles et décider si l’ajout dans un mod existant entre dans ce lot.

[Proposition](proposal.md) · [Delta](specs/atelier-inspector/spec.md) · [Fiche détaillée](../../../docs/proposals/F14_CREATION_DOCUMENTS.md)
