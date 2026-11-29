# F12 — Interface de l'Atelier Resolver

**Statut — Proposition à discuter.** 29 novembre 2026.

[Sommaire des propositions](README.md) · [Nomenclature](../NOMENCLATURE.md)

## Besoin

L'[Inspector](../NOMENCLATURE.md#inspector) doit devenir un point d'entrée pour lire, créer et modifier les documents du projet et utiliser plusieurs outils spécialisés. L'interface doit rester lisible à mesure que ces outils s'ajoutent. Aujourd'hui, les parcours passent par **Overview**, **Files & nodes**, **Inspect** et **Compare**. L'ouverture d'une inspection dispose de son propre bouton, tandis que l'ouverture et la création de fichiers JSON se trouvent dans **Files & nodes**. [Guide de l'Inspector actuel](../../tools/trace-viewer/README.md#tabbed-workspace-and-authoring)

## Trois propositions illustrées

| Proposition | Écran d'entrée | Avantage | Compromis |
| --- | --- | --- | --- |
| [Explorateur de projet](interface/EXPLORATEUR_DE_PROJET.md) | Liste des fichiers et aperçu du document sélectionné | Le projet et le document restent visibles pendant une lecture | Deux panneaux latéraux prennent de la place pendant l'édition |
| [Accueil par actions](interface/ACCUEIL_PAR_ACTIONS.md) | Ouvrir, créer ou consulter une inspection, puis reprendre un document | Évident pour une première visite ou un fichier isolé | Le projet est à une étape de l'accueil |
| [Document au centre](interface/DOCUMENT_AU_CENTRE.md) | Dernier document actif, avec onglets et actions selon le contexte | La plus grande surface est consacrée à la lecture et à l'édition | La navigation entre fichiers dépend davantage du sélecteur |

Je recommande **Explorateur de projet** pour commencer. On peut emprunter à **Accueil par actions** l'état d'accueil quand aucun projet n'est ouvert, et à **Document au centre** un mode qui replie les panneaux en édition. Le choix de la présentation est à valider sur un projet qui contient plusieurs fichiers et plusieurs inspections.

## Règles communes

- Garder **Ouvrir** et **Créer** accessibles depuis chaque espace. Commencer en lecture et rendre l'entrée en édition explicite.
- Afficher le chemin, le type et l'état du document actif. Distinguer le fichier de travail, la copie de brouillon et la source enregistrée dans une [inspection](../NOMENCLATURE.md#inspection).
- Conserver le brouillon lorsqu'on part consulter une inspection ou une comparaison. Sur petit écran, afficher la liste puis le document avec un retour direct. Chaque action essentielle doit rester utilisable au clavier.
- Donner une entrée dans **Tous les outils** à chaque outil disponible. Afficher dans le contexte du document les actions pertinentes et garder la navigation principale stable.

## Première livraison proposée

Brancher la navigation sur les éditeurs et lecteurs actuels. Mettre en place le parcours [ouverture et lecture](F13_LECTURE_DOCUMENTS.md), les entrées [création](F14_CREATION_DOCUMENTS.md) et [modification](F15_MODIFICATION_BROUILLONS.md), puis regrouper les outils disponibles dans le [catalogue](F16_CATALOGUE_OUTILS.md). Le navigateur conserve l'import et le téléchargement explicites. La réception d'une capture par dossier conserve son accès dans l'application de bureau. [Contrat F05](F05_LIAISON_JEU_DIAGNOSTIC.md)

## Vérifier avant de retenir une variante

1. Ouvrir un projet, retrouver `onAttack` et expliquer d'où vient la valeur lue.
2. Créer un événement, en modifier un paramètre, ouvrir une inspection puis revenir au brouillon intact.
3. Retrouver **Comparer** depuis un document compatible et depuis le catalogue, puis vérifier le même parcours au clavier et sur un petit écran.

Les maquettes sont des illustrations avec des données de démonstration. Les choix de vocabulaire français servent la comparaison et la langue de l'application reste à définir dans la conception.
