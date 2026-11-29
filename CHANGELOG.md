# Changelog de Resolver

Ce journal s'adresse aux jeux et bibliothèques qui utilisent Resolver. Il décrit les possibilités nouvelles, les changements de comportement, les corrections et les adaptations à prévoir. L'historique technique complet reste dans Git.

**Non publié** désigne l'état des sources en préparation, pas un paquet déjà disponible. La version de développement `0.1.0` n'établit ni une date de sortie ni une publication. Les éléments ci-dessous recensent le socle actuel sans reconstituer de versions historiques non vérifiées.

## Non publié

### Documentation

- Dix [fiches de propositions](docs/proposals/README.md), dont une bibliothèque de nœuds utilitaires, détaillent les possibilités, bénéfices, coûts et conditions d'adoption. Elles couvrent aussi l'analyse statique avancée, les effets différés et la migration assistée des mods. Ce sont des pistes non implémentées, sans nouvelle API ni modification de paquet. **Action :** aucune adaptation des projets consommateurs ; ces fiches servent à choisir les futurs chantiers.
- Documentation répartie par besoin dans [`docs/`](docs/README.md) : installation, intégration C#/GDScript, langage JSON, exécution, extensions, diagnostics, sécurité et contribution. Les nuances de références, de callbacks et de validation y sont explicites. **Action :** utiliser ces guides pour intégrer Resolver et vérifier un changement de version.
- Mise en place de ce changelog et d'une [vérification documentaire par commit](docs/MAINTENANCE.md), imposée aux agents par `AGENTS.md`. Les revues sont archivées dans `docs/reviews/`. **Action :** consulter ce fichier avant d'adopter une évolution ; aucune modification du JSON ou de l'API n'est introduite par cette réorganisation.

### Fonctionnalités présentes dans le socle actuel

- **Compiler un événement sélectionné** avec `CompileFragment`/`CompileFragmentJson`, conserver le `CompiledScript` et l'exécuter avec différents contextes. Modifier un champ de métadonnées de l'item hors du fragment ne recompile pas cet événement. **Intégration :** le jeu fournit le fragment et choisit quand remplacer son handle.
- **Valider puis préparer un événement** avec `ValidateFragment*` et `PrepareFragment*`, un `VmContextSchema` et le registre réel des nœuds. Une préparation invalide ne fournit aucun script. **Intégration :** conserver explicitement l'ancien événement si un rechargement échoue ; continuer à traiter les erreurs d'exécution après une validation réussie.
- **Partager des calculs dans une invocation** avec `set_local` et `get_local`. Les locales sont sensibles à la casse, séparées des variables injectées et remises à zéro au prochain `Execute`. Une lecture avant affectation produit `LOCAL_VARIABLE_NOT_FOUND`. **Intégration :** aucun ajout au schéma de contexte ; ne pas les utiliser comme état persistant du jeu.
- **Étendre le langage** via `RegisterFunction`, `RegisterNode` et `RegisterCompilerNode`, avec catalogue exportable pour les nœuds documentés. **Intégration :** enregistrer les extensions nécessaires ; distinguer les callbacks de nœuds liés au script des fonctions nommées choisies à chaque invocation.
- **Inspecter une vraie exécution** avec `Explain`, ses erreurs typées, sa provenance et `ExportInspectionJson`. Les sources originales peuvent être jointes par le jeu. **Intégration :** activer l'explication pour l'invocation à exporter ; ne pas réexécuter l'événement seulement pour reconstruire sa trace.
- **Éditer et comparer dans Resolver Inspector** : application Windows portable hors ligne, édition JSON/nœuds, annulation/rétablissement, ouvertures et sauvegardes natives, comparaisons de résultats et de diagnostics Before/After. **Intégration :** produire les inspections depuis le moteur ; l'éditeur ne compile ni n'exécute les scripts modifiés et les nœuds de projet inconnus restent éditables en JSON.
- **Adopter les paquets séparés** : cœur .NET autonome et adaptateur Godot livré en sources. **Intégration :** reconstruire le jeu après la restauration et ignorer son dossier généré `addons/resolver/`.

### Repères de compatibilité pour l'adoption

Ces points décrivent les contrats existants ; ils ne revendiquent pas une rupture nouvelle par rapport à une version publiée :

- Le dépôt cible .NET 10 ; son adaptateur utilise Godot 4.7.2 .NET. Vérifier la version exacte des paquets et les prérequis du jeu.
- Les nombres VM sont `Int32` et `Float32`. Les littéraux JSON hors plage et les conversions Godot non représentables sont refusés ; une validation statique n'annule pas ces contraintes.
- Les budgets d'exécution ne bornent pas tout le code natif du jeu. Les objets hôtes restent des capacités accordées au script, et la politique de méthodes Godot est globale au processus.
- Une trace ou un instantané tronqué n'est pas une preuve d'absence d'exécution ou d'égalité. Les comparaisons incomplètes restent explicitement inconnues.
- Les exports de programme et d'inspection servent au diagnostic ; ils ne constituent pas un format de chargement de bytecode externe.

Pour une mise à jour, suivre la [procédure du projet consommateur](docs/DISTRIBUTION.md#mettre-à-jour-un-jeu-existant), puis rejouer les événements et extensions propres au jeu.
