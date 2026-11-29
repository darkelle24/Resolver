# F13 — Ouverture et lecture des documents

[Proposition OpenSpec](../../openspec/changes/f13-lecture-documents/proposal.md)

**Statut — Proposition à discuter.** 29 novembre 2026.

[Sommaire](README.md) · [Interface de l'Atelier](F12_INTERFACE_ATELIER.md)

## Besoin et situation actuelle

Consulter depuis un point d'entrée unique un fichier de mod, un [fragment](../NOMENCLATURE.md#fragment) d'événement ou un export d'[inspection](../NOMENCLATURE.md#inspection), puis retrouver son origine. La première livraison de F12 regroupe les ouvertures dans **Open** et ajoute un aperçu du fichier de projet avec accès à **Open in Inspect** pour un export reconnu. L'inspection affiche la source enregistrée et les sources originales lorsqu'elles sont fournies. [Guide de l'Inspector](../../tools/trace-viewer/README.md#tabbed-workspace-and-authoring) · [Contrat d'inspection](../EVENT_INSPECTION.md)

## Acquisition et aperçu livrés

L’explorateur charge l’aperçu à la sélection, recherche par nom et chemin et indique si l’index est partiel. Un JSON lisible reste accessible en brut même si sa syntaxe échoue. **Open in Inspect** sert aux exports reconnus. **Attach this source file** permet d’attacher le texte d’un original à l’inspection en mémoire.

## Premier prolongement proposé

Une capture porte l’état de la source à l’exécution. Proposer **Ouvrir le fichier actuel** lorsqu’une cible autorisée est identifiée sans ambiguïté. Si la recherche échoue, permettre à l’utilisateur de choisir explicitement une cible autorisée. Définir le traitement des index partiels et des chemins externes avant l’implémentation.

## Options et compromis

Conserver deux boutons d'ouverture spécialisés économise une étape de reconnaissance, avec un choix initial que l'utilisateur doit comprendre. Une ouverture commune simplifie l'entrée et doit proposer un choix explicite en cas d'ambiguïté. La détection peut s'appuyer sur les marqueurs de format et les contrôles existants, avec un affichage brut comme retour.

## Exemples et vérification

1. Retrouver le bon `sword.json` depuis la capture en présence de deux fichiers homonymes.
2. Ouvrir une inspection ancienne, voir la source capturée, puis ouvrir le fichier courant autorisé via une action distincte. Une capture avec un chemin externe ne lance aucune lecture implicite.
3. Confirmer que l’aperçu actuel d’un JSON inconnu ou invalide reste disponible sous les bornes applicables.

À préciser avant développement, les formats de lecture supplémentaires que le projet doit prioriser et la réutilisation de la sélection entre sessions. La lecture s'appuie sur les formats d'export existants et le [cadre de confiance](../SECURITY.md).
