# Création guidée — delta

## ADDED Requirements

### Requirement: Prévisualiser le modèle et la destination d’un nouveau brouillon

Le formulaire SHALL afficher le type et un exemple. Pour une destination de bureau connue et autorisée, il affiche le chemin prévu et signale un nom déjà utilisé à cette destination avant toute écriture.

#### Scenario: Nom déjà utilisé

- **WHEN** l’auteur choisit un dossier et un nom qui y existe déjà
- **THEN** le formulaire signale le conflit avant toute écriture et permet de corriger le nom

#### Scenario: Exemple de modèle sans destination

- **WHEN** l’auteur choisit un modèle valide sans projet ouvert
- **THEN** le formulaire affiche l’exemple du modèle et indique que la destination sera confirmée à la sortie
