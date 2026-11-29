# F13 — Ouverture et lecture des documents

**Statut — Proposition à discuter.** 29 novembre 2026.

[Sommaire](README.md) · [Interface de l'Atelier](F12_INTERFACE_ATELIER.md)

## Besoin et situation actuelle

Consulter depuis un point d'entrée unique un fichier de mod, un [fragment](../NOMENCLATURE.md#fragment) d'événement ou un export d'[inspection](../NOMENCLATURE.md#inspection), puis retrouver son origine. La première livraison de F12 regroupe les ouvertures dans **Open** et ajoute un aperçu du fichier de projet avec accès à **Open in Inspect** pour un export reconnu. L'inspection affiche la source enregistrée et les sources originales lorsqu'elles sont fournies. [Guide de l'Inspector](../../tools/trace-viewer/README.md#tabbed-workspace-and-authoring) · [Contrat d'inspection](../EVENT_INSPECTION.md)

## Première version proposée

- **Ouvrir** permet de choisir un fichier ou un dossier autorisé. L'explorateur charge le contenu d'un fichier lorsqu'il est sélectionné. La recherche utilise le nom et le chemin relatifs. Elle indique si les limites de parcours rendent la liste partielle.
- Un format reconnu peut proposer une vue structurée et le JSON d'origine. Un JSON inconnu reste lisible en brut. Pour un JSON invalide ou une version non prise en charge, afficher la cause et le texte quand le fichier est lisible et sous la limite applicable. La première version vise les JSON de projet et les exports Resolver pris en charge. Les autres formats seront ajoutés avec un lecteur adapté.
- Afficher le chemin, l'origine et les actions permises. Une capture porte l'état de la source au moment de l'exécution. L'action **Ouvrir le fichier actuel** apparaît si un fichier autorisé a été identifié sans ambiguïté. Une source manquante peut être associée par choix explicite.

## Options et compromis

Conserver deux boutons d'ouverture spécialisés économise une étape de reconnaissance, avec un choix initial que l'utilisateur doit comprendre. Une ouverture commune simplifie l'entrée et doit proposer un choix explicite en cas d'ambiguïté. La détection peut s'appuyer sur les marqueurs de format et les contrôles existants, avec un affichage brut comme retour.

## Exemples et vérification

1. Ouvrir deux fichiers `sword.json` dans des dossiers différents et les distinguer par leur chemin.
2. Ouvrir une inspection ancienne, voir la source capturée, puis ouvrir le fichier courant autorisé via une action distincte. Une capture avec un chemin externe ne lance aucune lecture implicite.
3. Ouvrir un JSON valide inconnu et un JSON invalide. Les deux restent lisibles sous les bornes applicables et l'erreur de syntaxe est visible dans le second cas.

À préciser avant développement, les formats de lecture supplémentaires que le projet doit prioriser et la réutilisation de la sélection entre sessions. La lecture s'appuie sur les formats d'export existants et le [cadre de confiance](../SECURITY.md).
