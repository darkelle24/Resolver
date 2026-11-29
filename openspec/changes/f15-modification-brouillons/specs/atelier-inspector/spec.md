# Modification et brouillons — delta

## ADDED Requirements

### Requirement: Récupérer une copie identifiée d’un brouillon invalide

L’éditeur SHALL permettre de récupérer le texte exact d’un brouillon JSON invalide dans une copie explicitement présentée comme brouillon.

#### Scenario: Récupération d’un JSON invalide

- **WHEN** l’auteur choisit de récupérer une copie après une erreur de syntaxe
- **THEN** l’éditeur propose une sortie distincte identifiée comme brouillon avec le texte exact

#### Scenario: Annulation de la récupération côté bureau

- **WHEN** l’auteur annule le dialogue d’enregistrement de la copie
- **THEN** le fichier original reste intact et le brouillon est encore modifiable
