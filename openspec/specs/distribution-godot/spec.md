# Distribution et adaptateur Godot

## Purpose

Documenter la frontière des projets de construction et les points d'entrée du jeu. [Projet Core](../../../core/Resolver.Core.csproj) · [Paquet Godot](../../../packaging/Resolver.Godot.csproj) · [Distribution](../../../docs/DISTRIBUTION.md) · [Intégration](../../../docs/INTEGRATION.md)

## Requirements

### Requirement: Distribuer un cœur .NET autonome

`Darkelle.Resolver.Core` SHALL fournir le compilateur, la VM et les contrats sous .NET 10 sans dépendance Godot. Le générateur Roslyn intervient pendant la construction du cœur.

#### Scenario: Jeu .NET sans Godot

- **WHEN** un projet .NET 10 référence le paquet Core
- **THEN** il peut compiler et exécuter son fragment par l'API C# sans intégrer Godot

### Requirement: Compiler les façades dans le projet Godot du jeu

`Darkelle.Resolver.Godot` SHALL référencer Core et restaurer ses sources et UID sous `addons/resolver/`. Le projet Godot 4.7.2 .NET consommateur compile ces façades pour leurs chemins `res://`.

#### Scenario: Appel depuis GDScript

- **WHEN** un jeu Godot .NET restaure les sources de l'adaptateur et appelle `VmEngineNode`
- **THEN** la façade convertit les données Godot et expose les résultats de préparation, validation et exécution sous une forme utilisable depuis GDScript
