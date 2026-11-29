# Compilation et exécution

## Purpose

Définir le passage du fragment JSON choisi par le jeu à un résultat d'exécution typé. [Code du moteur](../../../src/central/runtime/VmEngine.cs) · [Langage](../../../docs/LANGUAGE.md) · [Exécution](../../../docs/RUNTIME.md)

## Requirements

### Requirement: Préparer un fragment fourni par le jeu

`VmEngine` SHALL compiler le fragment sélectionné avec ses métadonnées. `PrepareFragment` et `PrepareFragmentJson` SHALL valider avant de compiler. Les API `CompileFragment` et `CompileFragmentJson` permettent la compilation directe.

#### Scenario: Sélection par le chargeur

- **GIVEN** un jeu qui a fusionné ses mods et sélectionné `onAttack`
- **WHEN** le jeu fournit le fragment seul et ses métadonnées
- **THEN** Resolver traite ce fragment et retourne un handle ou des diagnostics, sans traiter les champs voisins du mod
- **AND** le jeu décide quand conserver ou remplacer son handle actif

### Requirement: Réutiliser un handle compilé

Pour chaque identité de fragment, le cache d’une instance SHALL retenir la dernière compilation réussie. Il réutilise celle-ci quand le texte, les métadonnées et la version du registre correspondent. Un handle déjà retourné reste utilisable après l’effacement du cache.

#### Scenario: Nouvelle version invalide

- **GIVEN** un handle valide conservé par le jeu
- **WHEN** la préparation d'un nouveau texte échoue
- **THEN** l'échec ne retourne aucun nouveau handle et le jeu peut encore exécuter le précédent

#### Scenario: Retour à une version antérieure après compilation réussie

- **GIVEN** une première version compilée puis une deuxième version compilée avec succès pour la même identité
- **WHEN** le jeu demande de nouveau la compilation de la première version
- **THEN** cette version est recompilée, car seule la seconde compilation figure dans le cache pour cette identité

### Requirement: Isoler l'état d'une invocation

Chaque `Execute` SHALL créer une VM et des tables de variables fraîches et utiliser les budgets demandés. Les objets et collections injectés conservent leur sémantique de référence. Le résultat contient une valeur ou une erreur typée et peut inclure une trace.

#### Scenario: Deux invocations du même handle

- **WHEN** le jeu exécute deux fois le même handle avec des contextes différents
- **THEN** aucune locale de la première invocation ne devient une locale de la seconde
- **AND** les effets déjà produits sur les références hôtes restent soumis au comportement de l'hôte

#### Scenario: Budget dépassé

- **WHEN** une expression épuise un budget VM applicable
- **THEN** l'exécution retourne une erreur typée et ne rembobine pas les effets déjà provoqués
