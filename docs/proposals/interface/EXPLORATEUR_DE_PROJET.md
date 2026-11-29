# Explorateur de projet

**Statut — Variante d'interface proposée pour F12.**

![Maquette de l'explorateur de projet avec navigation, liste filtrable et lecture de l'événement onAttack](images/explorateur-de-projet.png)

## Parcours

La navigation principale reste à gauche. Le panneau suivant liste les documents choisis dans le projet. Un clic ouvre la vue lisible du document à droite, avec son chemin, l'accès au JSON et l'action **Modifier**. Sur petit écran, la liste et le document deviennent deux vues successives.

Cette disposition convient quand on passe régulièrement d'un mod à un événement, puis à l'inspection correspondante. Les fichiers et leur contexte restent visibles. En contrepartie, l'édition dispose de moins d'espace. Le panneau des fichiers doit pouvoir se replier, avec retour à la sélection précédente.

## Exemple

Chercher `onAttack`, ouvrir le fichier, lire le multiplicateur puis ouvrir l'inspection du même événement à partir de la liste. Revenir à l'événement et retrouver le même document sélectionné.

## À vérifier

Une personne découvre l'emplacement du fichier et ouvre la vue JSON sans tutoriel. Un projet avec des fichiers de même nom affiche des chemins assez distincts pour éviter une confusion. Le retour depuis une inspection conserve la sélection et la recherche du projet.

[Comparer les trois propositions](../F12_INTERFACE_ATELIER.md#trois-propositions-illustrées)
