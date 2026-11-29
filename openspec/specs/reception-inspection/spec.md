# Réception locale d'une inspection

## Purpose

Décrire le premier lot F05, fondé sur un dossier choisi explicitement. [Chargeur Godot d'exemple](../../../examples/on_attack_loader.gd) · [Réception Electron](../../../tools/trace-viewer/desktop/inspection-exchange.cjs) · [Contrat d'import](../../../docs/EVENT_INSPECTION.md#receive-an-inspection-from-the-game)

## Requirements

### Requirement: Capturer la prochaine invocation éligible

Le chargeur Godot d'exemple SHALL permettre en mode débogage d'armer une capture unique pendant deux minutes à compter de l’armement. Il publie le fichier final `inspection.v1.json` par renommage dans un dossier de session `resolver-inspection-<32 hexadécimaux minuscules>`, sous une limite de 8 Mio.

#### Scenario: Invocation déjà armée

- **GIVEN** une session armée dans le chargeur et une préparation valide
- **WHEN** la prochaine invocation démarre dans la fenêtre d'armement
- **THEN** elle consomme l'armement et peut publier un export existant, y compris une erreur d'exécution
- **AND** un échec de publication laisse le résultat de l'invocation disponible

### Requirement: Attendre et ouvrir une capture depuis le bureau

L’Inspector de bureau SHALL vérifier le dossier choisi et lire uniquement le fichier final attendu. Sa fenêtre de deux minutes commence après validation du dossier et peut être annulée. Une capture déjà publiée est recevable.

#### Scenario: Capture reçue pendant une comparaison

- **GIVEN** une comparaison et un brouillon ouverts
- **WHEN** le fichier final est reçu mais que l'utilisateur ne l'a pas encore ouvert
- **THEN** les inspections affichées et le brouillon restent disponibles
- **AND** l'ouverture explicite d'une capture valide remplace After et conserve Before et le brouillon

#### Scenario: Fichier final refusé

- **WHEN** le fichier final est lié, non ordinaire, trop grand ou invalide en UTF-8
- **THEN** l'attente prend fin avec une erreur et l'import manuel reste accessible

#### Scenario: Capture lisible au format non pris en charge

- **GIVEN** un fichier ordinaire recevable dont le texte UTF-8 ne respecte pas le format d’export
- **WHEN** l’utilisateur ouvre la capture reçue
- **THEN** le contrôle appliqué à l’import manuel refuse son ouverture et conserve l’inspection affichée

#### Scenario: Export autonome après échec de conversion

- **WHEN** le chargeur capture une erreur survenue avant de produire une explication d’exécution
- **THEN** son export d’exécution autonome peut être ouvert et consulté
- **AND** l’Inspector signale l’absence d’identité nécessaire à une comparaison si cet export en est dépourvu
