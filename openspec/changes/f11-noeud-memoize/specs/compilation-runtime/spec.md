# Nœud de mémoïsation — delta

## ADDED Requirements

### Requirement: Réutiliser un résultat déterministe avec une clé typée

Le nœud candidat SHALL limiter son domaine aux opérations déterministes et sans effets dont les dépendances sont analysables. La mémoire totale est bornée et les échecs ne remplissent pas le cache.

#### Scenario: Clé déjà calculée

- **WHEN** la même occurrence du même handle reçoit les mêmes dépendances typées dans la même instance et un résultat est encore retenu
- **THEN** la valeur typée est retrouvée en évitant les instructions du sous-arbre

#### Scenario: Calcul en échec

- **WHEN** un calcul à froid échoue par épuisement du budget
- **THEN** le résultat reste une erreur et le cache ne mémorise pas ce calcul
