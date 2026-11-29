# Contrats des fonctions hôtes — delta

## ADDED Requirements

### Requirement: Vérifier les signatures hôtes déclarées

Une fonction nommée typée SHALL être appelée avec le contrat de la révision de callback choisie pour cette invocation. Resolver signale une arité ou un type certainement incompatible avant l’appel.

#### Scenario: Argument incompatible

- **WHEN** une invocation fournit un argument incompatible à une fonction typée
- **THEN** un diagnostic désigne le site d’appel et le callback n’est pas invoqué

#### Scenario: Fonction historique

- **WHEN** une règle utilise une fonction enregistrée sans contrat
- **THEN** l’appel conserve le comportement historique et le validateur ne suppose aucune signature
