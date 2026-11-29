# Validation statique

## Purpose

Vérifier la forme et les types d'un fragment en contexte avant son exécution. [Visiteur](../../../src/central/compiler/VmFragmentValidator.cs) · [Contrat de validation](../../../docs/STATIC_VALIDATION.md)

## Requirements

### Requirement: Vérifier sans exécuter

`ValidateFragment` et `ValidateFragmentJson` SHALL vérifier le fragment avec le registre et le schéma de contexte fourni, sans compiler ni invoquer de code hôte. Les erreurs statiques bloquent la compilation dans `PrepareFragment`.

#### Scenario: Variable absente du schéma

- **WHEN** un fragment fait référence à une variable absente du schéma de contexte
- **THEN** la validation retourne un diagnostic localisé
- **AND** la préparation ne fournit pas de handle pour ce fragment

### Requirement: Conserver l'incertitude des valeurs opaques

Le validateur SHALL laisser ouvertes les valeurs que les contrats ne permettent pas de déterminer. Il vérifie les branches sans calculer leurs valeurs et ne prouve pas l'affectation des locales sur tous les chemins.

#### Scenario: Fonction hôte non typée

- **WHEN** le fragment appelle une fonction hôte nommée et que ses arguments sont valides au regard du nœud `call`
- **THEN** le validateur laisse le résultat à `any` et n'invoque pas la fonction
