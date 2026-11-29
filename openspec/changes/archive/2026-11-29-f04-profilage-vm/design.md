# Conception — Profilage de la VM

## Context

La VM compte déjà les instructions et des unités d’allocation pour ses limites. Les traces relient les expressions compilées à leur évaluation.

## Goals / Non-Goals

- **Objectif** — Attribuer le coût VM aux invocations et aux expressions.
- **Hors périmètre** — Mesure de la mémoire CLR et des allocations natives.

## Decisions

Activer par `Profile` sur les options d’exécution. Le rapport suit la table compilée instruction → nœud et attribue chaque coût à un seul nœud. Compter l’instruction dès sa distribution, y compris celle qui échoue. Compter les entrées de nœud distribuées et les unités inscrites au budget, y compris la charge qui provoque le dépassement. Les unités sont celles de la VM.

Conserver les premiers nœuds rencontrés dans les limites de `MaxProfileNodes` (256 par défaut, de 0 à 1024) et des métadonnées de l’export de 8 Mio. Les compteurs des nœuds conservés continuent après troncature. Le rapport expose séparément les instructions et unités omises, et celles sans attribution dans le bytecode assemblé. Les totaux restent connus. Le rapport exporte l’identité de l’invocation et du script, la provenance, le statut et les compteurs. Il signale les champs d’identité abrégés et préserve les empreintes. Les valeurs du jeu restent hors du rapport dédié.

L’Inspector regroupe l’explorateur de projet, les inspections, les comparaisons et le profilage. Son onglet **VM profiling** charge un exemple produit par le moteur et lit un rapport local. Il présente les coûts, l’arbre des expressions mesurées et la carte des fichiers d’implémentation. Les actions sur les sources utilisent les fichiers indexés du projet ouvert. Spek publie les spécifications OpenSpec sur GitHub Pages.

## Risks / Trade-offs

Plafonner les métriques attachées aux expressions et mesurer le surcoût avec et sans collecte. Présenter les compteurs partiels en cas d’erreur ou de troncature.

## Vérification

Vérifier la neutralité des callbacks et du résultat, les boucles et branches, les rapports tronqués, les échecs de budgets, les invocations indépendantes, l’export et la façade Godot. Comparer les modes activé et désactivé sur une boucle et des branches de référence en Release.

[Proposition](proposal.md) · [Delta](specs/compilation-runtime/spec.md) · [Fiche détaillée](../../../../docs/proposals/F04_PROFILAGE_VM.md)
