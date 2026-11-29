# Diagnostics, inspection et comparaison

## Purpose

Conserver les données nécessaires à l'explication d'un événement et à la comparaison de deux captures. [Diagnostics](../../../docs/DIAGNOSTICS.md) · [Format d'inspection](../../../docs/EVENT_INSPECTION.md) · [Tests du moteur](../../../tests/InspectionTests.cs) · [Comparateur](../../../tools/trace-viewer/comparison.js)

## Requirements

### Requirement: Localiser et exporter les résultats

Resolver SHALL conserver la localisation logique du fragment et utiliser la provenance originale disponible fournie par le jeu. L'export d'inspection version 1 rapproche préparation et résultat d'exécution quand la capture est associée. Un export d'exécution autonome peut être ouvert dans l'Inspector.

#### Scenario: Échec de préparation

- **WHEN** un auteur inspecte un export d'une préparation qui a échoué
- **THEN** l'Inspector affiche les diagnostics disponibles sans exécuter le fragment

### Requirement: Comparer les données enregistrées

L’Inspector SHALL afficher côte à côte les valeurs globales enregistrées et comparer les diagnostics des inspections compatibles. Le calcul des différences d’expressions exige deux traces et tient compte des indicateurs de troncature et de données non disponibles présents dans les captures.

#### Scenario: Exports sans deux traces

- **WHEN** l’auteur compare deux inspections compatibles dont l’une ne contient aucune trace d’expression
- **THEN** l’Inspector compare les diagnostics disponibles et explique pourquoi la comparaison d’expressions est indisponible

#### Scenario: Capture partielle

- **WHEN** une valeur ou une trace nécessaire à la comparaison a été tronquée
- **THEN** l'Inspector signale la limite et ne conclut pas à l'égalité ou à l'absence sur cette seule base

Une trace autonome peut omettre le champ `output` d’un nœud indiqué comme terminé. Si le champ est absent des deux côtés, le comparateur actuel peut classer la paire inchangée. Cette classification ne prouve pas l’égalité des valeurs omises.
