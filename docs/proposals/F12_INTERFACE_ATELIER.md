# F12 — Interface de l'Atelier Resolver

[Proposition OpenSpec](../../openspec/changes/f12-interface-atelier/proposal.md)

**Statut — Première livraison disponible dans les sources.** 29 novembre 2026.

[Sommaire des propositions](README.md) · [Nomenclature](../NOMENCLATURE.md)

## Besoin

L'[Inspector](../NOMENCLATURE.md#inspector) doit devenir un point d'entrée pour lire, créer et modifier les documents du projet et utiliser plusieurs outils spécialisés. L'interface doit rester lisible à mesure que ces outils s'ajoutent. Avant F12, les parcours passaient par **Overview**, **Files & nodes**, **Inspect** et **Compare**, avec des points d'entrée séparés pour le projet et les inspections. [Guide de l'Inspector actuel](../../tools/trace-viewer/README.md#tabbed-workspace-and-authoring)

## Trois propositions illustrées

| Proposition | Écran d'entrée | Avantage | Compromis |
| --- | --- | --- | --- |
| [Explorateur de projet](interface/EXPLORATEUR_DE_PROJET.md) | Liste des fichiers et aperçu du document sélectionné | Le projet et le document restent visibles pendant une lecture | Deux panneaux latéraux prennent de la place pendant l'édition |
| [Accueil par actions](interface/ACCUEIL_PAR_ACTIONS.md) | Ouvrir, créer ou consulter une inspection, puis reprendre un document | Évident pour une première visite ou un fichier isolé | Le projet est à une étape de l'accueil |
| [Document au centre](interface/DOCUMENT_AU_CENTRE.md) | Dernier document actif, avec onglets et actions selon le contexte | La plus grande surface est consacrée à la lecture et à l'édition | La navigation entre fichiers dépend davantage du sélecteur |

**Explorateur de projet** convient à une navigation fréquente entre fichiers. Il emprunte à **Accueil par actions** l'état d'accueil sans dossier, et à **Document au centre** un panneau repliable. Les parcours de référence utilisent plusieurs fichiers et inspections.

## Règles communes

- Garder **Ouvrir** et **Créer** accessibles depuis chaque espace. Commencer en lecture et rendre l'entrée en édition explicite.
- Afficher le chemin, le type et l'état du document actif. Distinguer le fichier de travail, la copie de brouillon et la source enregistrée dans une [inspection](../NOMENCLATURE.md#inspection).
- Conserver le brouillon lorsqu'on part consulter une inspection ou une comparaison. Sur petit écran, afficher la liste puis le document avec un retour direct. Chaque action essentielle doit rester utilisable au clavier.
- Donner une entrée dans **Tous les outils** à chaque outil disponible. Afficher dans le contexte du document les actions pertinentes et garder la navigation principale stable.

## Première livraison et prolongements

L’Atelier donne déjà accès à l’ouverture et à la lecture, à la création et à la modification de brouillons et au catalogue d’outils. Les fiches [F13](F13_LECTURE_DOCUMENTS.md), [F14](F14_CREATION_DOCUMENTS.md), [F15](F15_MODIFICATION_BROUILLONS.md) et [F16](F16_CATALOGUE_OUTILS.md) précisent les évolutions possibles de ces parcours. Le navigateur conserve l’import et le téléchargement explicites. La réception par dossier est disponible dans l’application de bureau. [Contrat F05](F05_LIAISON_JEU_DIAGNOSTIC.md)

La première livraison retient **Explorateur de projet** et l'accueil par actions lorsqu'aucun dossier n'est ouvert. Elle indexe les fichiers du dossier choisi, avec aperçus texte et JSON à la demande. La recherche par nom ou chemin, les onglets des brouillons et le retour à la liste sur écran étroit permettent de passer d'un fichier à l'autre. Les parcours de création, d'édition, d'inspection et de comparaison réutilisent les outils existants. [Parcours et limites livrés](../../tools/trace-viewer/README.md#tabbed-workspace-and-authoring)

## Parcours de référence

1. Ouvrir un projet, retrouver `onAttack` et expliquer d'où vient la valeur lue.
2. Créer un événement, en modifier un paramètre, ouvrir une inspection puis revenir au brouillon intact.
3. Retrouver **Comparer** depuis un document compatible et depuis le catalogue, puis vérifier le même parcours au clavier et sur un petit écran.

Les maquettes sont des illustrations avec des données de démonstration. Les choix de vocabulaire français servent la comparaison et la langue de l'application reste à définir dans la conception.
