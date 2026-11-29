# Catalogue et extensions

## Purpose

Spécifier la relation entre les définitions du moteur, les extensions déclarées par le jeu et le catalogue exporté. [Registre](../../../src/central/nodes/VmNodeRegistry.cs) · [Extensions](../../../docs/EXTENSIONS.md) · [Modèle de confiance](../../../docs/SECURITY.md)

## Requirements

### Requirement: Publier les contrats du registre de l'instance

Le moteur SHALL compiler et exporter le catalogue à partir du registre de son instance. Les définitions de nœuds décrivent leurs entrées et leurs résultats et le catalogue comprend une version et une empreinte du registre.

#### Scenario: Enregistrement d'un nœud du jeu

- **WHEN** le jeu enregistre un nouveau nœud pris en charge par le registre
- **THEN** la définition apparaît dans le catalogue de l'instance et devient disponible pour les compilations suivantes

### Requirement: Respecter les deux moments de liaison des callbacks

Les handles compilés SHALL garder les callbacks des nœuds auxquels ils ont été liés. Les fonctions nommées enregistrées par `RegisterFunction` SHALL être résolues depuis la table copiée au début de chaque `Execute`.

#### Scenario: Remplacement après compilation

- **WHEN** le jeu remplace un nœud du registre et une fonction nommée après avoir compilé un handle
- **THEN** ce handle garde son ancien callback de nœud et voit la nouvelle fonction nommée à la prochaine invocation

### Requirement: Déléguer les accès aux objets à l'hôte

Le moteur SHALL passer les accès aux objets hôtes à l'adaptateur fourni. Le jeu choisit les objets et callbacks exposés. Dans Godot, la politique des méthodes exposées est globale au processus.

#### Scenario: Lecture de propriété sans adaptateur d’objets

- **WHEN** une expression demande une propriété avec `object_get` sur une référence hôte et que le moteur a été construit sans adaptateur d’objets
- **THEN** la lecture échoue selon le contrat runtime
- **AND** le test `object_is_valid` peut encore distinguer une référence non nulle de `null`
