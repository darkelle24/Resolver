# F15 — Modification et conservation des brouillons

**Statut — Proposition à discuter.** 29 novembre 2026.

[Sommaire](README.md) · [Interface de l'Atelier](F12_INTERFACE_ATELIER.md)

## Besoin et situation actuelle

Pouvoir lire un document, le corriger et revenir au brouillon après avoir consulté un outil. Depuis F12, **Edit** ouvre les vues **Nodes** et **JSON** en édition. L'historique, la protection des modifications et la vérification des changements sur disque s'appliquent au brouillon. Les onglets conservent les brouillons de la session, y compris les paramètres saisis avant leur application. [Guide de l'éditeur actuel](../../tools/trace-viewer/README.md#tabbed-workspace-and-authoring)

## Première version proposée

- **Modifier** ouvre l'édition du document actif. Pour un format éditable, les vues structurée et JSON manipulent le même brouillon, avec un état **Modifié** visible dans la liste et le document. Les changements de vue ou d'outil conservent la sélection et le brouillon. Si une saisie invalide bloque le changement de vue, expliquer l'erreur et garder le texte.
- Limiter une modification structurée à la portion concernée. Les champs inconnus restent lisibles en JSON et les tokens numériques voisins sont préservés. Une inspection garde ses données capturées. L'action **Éditer une copie** crée un brouillon à partir d'une source capturée disponible.
- Distinguer **Vérification de la syntaxe** et **Validation par le jeu**. Une vérification officielle dépend des contrats et du moteur. Un brouillon qui contient une erreur peut être récupéré en tant que brouillon avec un état explicite.
- Afficher **Enregistrer** ou **Enregistrer sous** côté bureau et **Télécharger le JSON** côté navigateur. Conserver les modifications si la destination est annulée ou modifiée par ailleurs. Demander une confirmation à la fermeture d'un document modifié.

## Options et compromis

Le premier lot garde la conservation en mémoire et la sortie explicite. Reprendre un brouillon après fermeture complète demanderait une politique de stockage local, avec accord, durée et effacement. Le premier lot doit préciser « brouillon de cette session » dans les endroits où cette nuance affecte une action.

## Exemples et vérification

1. Passer d'un événement modifié à **Inspections**, puis revenir et retrouver la même valeur saisie.
2. Après une erreur de syntaxe, retrouver l'état et le texte exact du brouillon. Corriger puis repasser en vue structurée.
3. Modifier le fichier ouvert depuis un autre programme. L'enregistrement de bureau signale le conflit et propose une copie, avec le brouillon toujours disponible.

À préciser avant développement, le besoin de reprise après fermeture et la présentation des éventuels contrôles issus de [F01](F01_PROFIL_PROJET.md) ou [F02](F02_TESTS_SCENARIOS.md).
