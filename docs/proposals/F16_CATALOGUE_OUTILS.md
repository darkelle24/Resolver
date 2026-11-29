# F16 — Catalogue et accès contextuel aux outils

[Proposition OpenSpec](../../openspec/changes/f16-catalogue-outils/proposal.md)

**Statut — Proposition à discuter.** 29 novembre 2026.

[Sommaire](README.md) · [Interface de l'Atelier](F12_INTERFACE_ATELIER.md)

## Besoin et situation actuelle

Regrouper dans la même interface la lecture, l'édition et les outils d'analyse. F12 introduit **All tools** pour retrouver les parcours disponibles et ajoute **Compare** à l'inspection active. Le [catalogue de nœuds](../NOMENCLATURE.md#catalogue) sert à l'éditeur d'expressions. [Guide actuel](../../tools/trace-viewer/README.md#tabbed-workspace-and-authoring)

## Première version proposée

- Les cartes actuelles décrivent déjà leurs usages, dont les deux exports compatibles pour **Compare** et le dossier de session pour **Receive from game**. Ajouter un accès direct au sélecteur du second export depuis la comparaison.
- Dans le navigateur, expliquer que **Receive from game** nécessite l’application de bureau et proposer **Open inspection** depuis ce même point d’accès.
- Conserver l’identité du document ou de l’instantané réellement sélectionné pour toute nouvelle action contextuelle. Les accès propres aux événements dépendent des outils disponibles.

## Options et compromis

Afficher un onglet par outil donne un accès direct au début, puis fragmente la navigation. Le catalogue et les actions contextuelles gardent le menu stable. Un sélecteur de commandes et des favoris pourront aider si la liste rend la recherche manuelle lente. La première version privilégie les accès visibles.

## Exemples et vérification

1. Ouvrir **Compare** avec une seule capture distincte. Retenir la première comme Before et ouvrir la seconde depuis le parcours.
2. Dans le navigateur, suivre l’explication du prérequis de réception jusqu’à l’import manuel.
3. Ajouter un outil de démonstration dans le catalogue et confirmer qu'il peut être trouvé au clavier et associé à ses entrées sans ajouter d'onglet principal.

Les [scénarios F02](F02_TESTS_SCENARIOS.md), le [profilage F04](F04_PROFILAGE_VM.md) et la [migration F10](F10_MIGRATION_MODS.md) ont déjà leurs propres fiches. Ils entreraient dans le catalogue quand leurs parcours existent et que leurs prérequis sont connus.
