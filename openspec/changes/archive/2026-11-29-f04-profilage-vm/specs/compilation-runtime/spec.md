# Profilage de la VM — delta

## ADDED Requirements

### Requirement: Collecter des compteurs de VM sur demande

La VM SHALL permettre un profilage désactivé par défaut. Le rapport versionné identifie l’invocation et le script, et expose les totaux d’instructions distribuées et d’unités imputées au budget VM. Il agrège les coûts propres et les entrées par nœud compilé, indépendamment de la trace. Les unités VM sont distinctes des octets mémoire. L’export dédié est borné à 8 Mio.

#### Scenario: Profilage d’une invocation

- **WHEN** le jeu active le profilage pour une règle déterministe
- **THEN** les compteurs sont disponibles sans modifier le résultat, l’ordre ni le nombre de callbacks

#### Scenario: Boucles et branches conditionnelles

- **WHEN** une boucle réévalue un nœud et une branche conditionnelle reste inactive
- **THEN** les évaluations du même nœud sont agrégées et la branche inactive est absente

#### Scenario: Rapport borné

- **WHEN** la collecte atteint le plafond de nœuds ou de taille des métadonnées
- **THEN** le rapport signale la troncature et donne les totaux omis, tandis que les compteurs des nœuds conservés continuent

#### Scenario: Interruption par un budget VM

- **WHEN** la VM atteint la limite d’instructions ou rejette une charge d’allocation
- **THEN** le rapport porte le code d’erreur et conserve les mesures jusqu’à l’interruption, avec l’instruction distribuée qui échoue et la charge imputée au budget le cas échéant

### Requirement: Visualiser un rapport de profilage exporté

L’Inspector SHALL permettre de lire localement un rapport de profilage version 1 et présenter les coûts, la hiérarchie et la provenance des expressions mesurées.

#### Scenario: Ouvrir et explorer un rapport

- **WHEN** le développeur ouvre un rapport valide dans l’Inspector local
- **THEN** il peut choisir une métrique, sélectionner une expression et consulter sa provenance sans envoyer le rapport à un serveur

#### Scenario: Afficher les omissions

- **WHEN** le développeur ouvre un rapport dont les mesures par nœud ont été tronquées
- **THEN** l’Inspector signale la troncature et affiche le coût omis séparément des lignes mesurées
