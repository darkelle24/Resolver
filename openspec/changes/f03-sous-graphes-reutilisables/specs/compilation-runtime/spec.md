# Sous-graphes paramétrés — delta

## ADDED Requirements

### Requirement: Résoudre des sous-graphes paramétrés

La préparation SHALL résoudre les définitions fournies par l’hôte, refuser les cycles et isoler les locales de chaque utilisation. Chaque argument est évalué une fois dans l’ordre déclaré.

#### Scenario: Deux appels à une même formule

- **WHEN** deux appels utilisent la même définition avec des arguments observables
- **THEN** les arguments de chacun sont évalués une seule fois, dans l’ordre, et leurs locales internes sont isolées

#### Scenario: Cycle de définitions

- **WHEN** une définition dépend d’elle-même directement ou indirectement
- **THEN** la préparation échoue avec une localisation exploitable et ne remplace aucun handle du jeu
