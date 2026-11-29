# F16 — Catalogue et accès contextuel aux outils

**Statut — Proposition à discuter.** 29 novembre 2026.

[Sommaire](README.md) · [Interface de l'Atelier](F12_INTERFACE_ATELIER.md)

## Besoin et situation actuelle

Regrouper dans la même interface la lecture, l'édition et les outils d'analyse sans multiplier les onglets principaux. Aujourd'hui la navigation expose séparément les fichiers, l'inspection et la comparaison. Le [catalogue de nœuds](../NOMENCLATURE.md#catalogue) sert déjà à l'éditeur. Le catalogue d'outils proposé décrit les fonctions disponibles dans l'application. [Guide actuel](../../tools/trace-viewer/README.md#tabbed-workspace-and-authoring)

## Première version proposée

- Donner à **Tous les outils** une entrée stable. Présenter les outils existants par usage, avec un nom, une phrase sur le résultat attendu et le type d'entrée requis. Au départ, une liste courte suffit.
- Montrer les actions pertinentes près du document. Une inspection propose **Comparer**. Un événement propose, selon les outils disponibles, le catalogue des nœuds ou l'ouverture de ses inspections associées. Une action qui exige un fichier ouvre directement le choix de fichier pertinent.
- Afficher les prérequis au point d'usage. **Recevoir du jeu** est une action de bureau. Dans le navigateur, **Ouvrir une inspection** reste utilisable. Le contexte transmis reflète le document ou l'instantané réellement sélectionné.

## Options et compromis

Afficher un onglet par outil donne un accès direct au début, puis fragmente la navigation. Le catalogue et les actions contextuelles gardent le menu stable. Un sélecteur de commandes et des favoris pourront aider si la liste rend la recherche manuelle lente. La première version privilégie les accès visibles.

## Exemples et vérification

1. Atteindre **Comparer** depuis une inspection ou depuis **Tous les outils**. Sans deux inspections, le parcours indique précisément les fichiers à choisir.
2. Dans le navigateur, accéder à l'import d'une inspection sans dépendre de la réception de bureau.
3. Ajouter un outil de démonstration dans le catalogue et confirmer qu'il peut être trouvé au clavier et associé à ses entrées sans ajouter d'onglet principal.

Les [scénarios F02](F02_TESTS_SCENARIOS.md), le [profilage F04](F04_PROFILAGE_VM.md) et la [migration F10](F10_MIGRATION_MODS.md) ont déjà leurs propres fiches. Ils entreraient dans le catalogue quand leurs parcours existent et que leurs prérequis sont connus.
