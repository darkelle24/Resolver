# Changelog de Resolver

[Nomenclature des termes](<docs/NOMENCLATURE.md>)

Ce journal s'adresse aux jeux et bibliothèques qui utilisent Resolver. Il décrit les possibilités nouvelles, les changements de comportement, les corrections et les adaptations à prévoir. L'historique technique complet reste dans Git.

**Non publié** désigne l'état des sources en préparation, pas un paquet déjà disponible. La version de développement `0.1.0` n'établit ni une date de sortie ni une publication. Les éléments ci-dessous recensent le socle actuel sans reconstituer de versions historiques non vérifiées.

## Non publié

### Ajouts

- **Suivi en direct dans Resolver Atelier pour Windows.** Appeler `start_live_inspection_exchange()` sur le chargeur Godot d’exemple en mode débogage, puis sélectionner le dossier retourné avec **Open → Follow game live**. La vue s’actualise avec la dernière exécution publiée. La session produit au plus une capture de 8 Mio toutes les 250 ms dans un fichier unique. [Guide du suivi en direct](tools/trace-viewer/README.md#follow-the-game-live).
- **F04 — Profilage de la VM.** Activer `Profile` dans les options C# ou GDScript pour recueillir les instructions, les unités d’allocation VM et les passages par nœud. Le détail est borné à 256 nœuds par défaut et l’export dédié à 8 Mio. Les compteurs complets restent disponibles si les métadonnées limitent le détail. Les appels existants gardent le profilage désactivé. Pour explorer une invocation dans Resolver Atelier, exporter `result.Profile.ToJson()` ou `result.GetProfileJson()` et ouvrir le JSON de profil version 1 dans **VM profiling**. [Guide de profilage](docs/RUNTIME.md#profilage-de-la-vm).
- **F12 — Explorateur de projet dans Resolver Atelier.** Choisir **Open → Project folder** pour ouvrir le dossier local d'un dépôt. **Ctrl+P** ou **⌘P** recherche les fichiers par nom ou chemin relatif. L'index affiche jusqu'à 5 000 fichiers et les aperçus texte/JSON jusqu'à 2 Mio sont chargés à la demande. **Edit** ouvre un brouillon JSON, conservé pendant les changements de fichier ou d'outil. Les formats d'export et les API du jeu restent identiques. [Guide de l’atelier](tools/trace-viewer/README.md#tabbed-workspace-and-authoring).
- **F05 — Réception locale d'une inspection dans Resolver Atelier pour Windows.** Le chargeur Godot d'exemple peut armer une capture en build de débogage. La prochaine invocation éligible produit un export existant limité à 8 Mio pour l'échange. Pour l'utiliser, appeler `start_inspection_exchange()` et sélectionner le dossier retourné avec **Receive from game**. Les intégrations qui utilisent l'import manuel continuent à l'utiliser. [Mode d'emploi](tools/trace-viewer/README.md#receive-the-next-game-inspection).

### Changements

- **Resolver Atelier** est le nouveau nom de Resolver Inspector sur le bureau et dans le navigateur. Sous Windows, ouvrir `Resolver-Atelier-0.1.0-Windows-x64.exe` après le build et actualiser les raccourcis vers l’ancien exécutable. [Guide de lancement](tools/trace-viewer/README.md#run-as-a-windows-application).

### Documentation

- [RTK](tools/external/rtk.md) peut être installé dans le dépôt pour condenser les sorties de commandes de développement sur Windows x64 et Linux x64 ou ARM64. **Maintenance — aucune action requise pour les projets consommateurs**.

- [Outils de développement du dépôt](tools/external/README.md) sur Windows et Linux, avec rapports de consommation ccusage et consultation des spécifications via [Spek](https://darkelle24.github.io/Resolver/). Les liens du site ouvrent les fichiers dans la révision publiée. **Maintenance — aucune action requise pour les projets consommateurs**.
- [OpenSpec](openspec/README.md) regroupe les contrats actuels du moteur, de l’adaptateur Godot et de Resolver Atelier, ainsi que les changements proposés F01 à F16. L’architecture relie chaque capacité à ses sources. **Maintenance — aucune action requise pour les projets consommateurs**.
- Les [propositions de l'Atelier Resolver](docs/proposals/F12_INTERFACE_ATELIER.md) présentent trois maquettes d'interface et détaillent les parcours pour lire, créer, modifier et utiliser les outils. Aucune action requise pour les projets consommateurs.
- Ajout de la [nomenclature des termes](docs/NOMENCLATURE.md), dans le fichier `NOMENCLATURE.md`, avec définitions françaises des noms techniques et liens directs depuis les guides, les contrats et les propositions. Les API, formats JSON et paquets restent inchangés. **Action :** utiliser les liens de définition pour lire la documentation ; aucune adaptation des projets consommateurs.
- Les [fiches de propositions](docs/proposals/README.md), dont une bibliothèque de [nœuds utilitaires](docs/NOMENCLATURE.md#noeuds-utilitaires), détaillent les possibilités, bénéfices, coûts et conditions d'adoption et indiquent leur état. Elles couvrent aussi l'analyse statique avancée, les [effets différés](docs/NOMENCLATURE.md#effets-differes) et la [migration](docs/NOMENCLATURE.md#migration) assistée des mods.
- Documentation répartie par besoin dans [`docs/`](docs/README.md) : installation, intégration C#/GDScript, langage [JSON](docs/NOMENCLATURE.md#json), exécution, extensions, [diagnostics](docs/NOMENCLATURE.md#diagnostic), sécurité et contribution. Les nuances de références, de [callbacks](docs/NOMENCLATURE.md#callback) et de validation y sont explicites. **Action :** utiliser ces guides pour intégrer Resolver et vérifier un changement de version.
- Mise en place de ce changelog et d'une [vérification documentaire par commit](docs/MAINTENANCE.md), imposée aux agents par `AGENTS.md`. Les revues sont archivées dans `docs/reviews/`. **Action :** consulter ce fichier avant d'adopter une évolution ; aucune modification du JSON ou de l'API n'est introduite par cette réorganisation.

### Fonctionnalités présentes dans le socle actuel

- **[Compiler](docs/NOMENCLATURE.md#compilation) un [événement](docs/NOMENCLATURE.md#fragment) sélectionné** avec `CompileFragment`/`CompileFragmentJson`, conserver le [`CompiledScript`](docs/NOMENCLATURE.md#handle) et l'exécuter avec différents contextes. Modifier un champ de [métadonnées](docs/NOMENCLATURE.md#metadonnees) de l'item hors du fragment ne recompile pas cet événement. **Intégration :** le jeu fournit le fragment et choisit quand remplacer son handle.
- **Valider puis préparer un événement** avec `ValidateFragment*` et `PrepareFragment*`, un [`VmContextSchema`](docs/NOMENCLATURE.md#schema) et le [registre](docs/NOMENCLATURE.md#registre) réel des nœuds. Une préparation invalide ne fournit aucun script. **Intégration :** conserver explicitement l'ancien événement si un rechargement échoue ; continuer à traiter les erreurs d'exécution après une validation réussie.
- **Partager des calculs dans une [invocation](docs/NOMENCLATURE.md#invocation)** avec [`set_local`](docs/NOMENCLATURE.md#variables) et `get_local`. Les locales sont sensibles à la casse, séparées des variables injectées et remises à zéro au prochain `Execute`. Une lecture avant affectation produit `LOCAL_VARIABLE_NOT_FOUND`. **Intégration :** aucun ajout au schéma de contexte ; ne pas les utiliser comme état persistant du jeu.
- **Étendre le langage** via [`RegisterFunction`](docs/NOMENCLATURE.md#register-function), [`RegisterNode`](docs/NOMENCLATURE.md#register-node) et [`RegisterCompilerNode`](docs/NOMENCLATURE.md#register-compiler-node), avec [catalogue](docs/NOMENCLATURE.md#catalogue) exportable pour les nœuds documentés. **Intégration :** enregistrer les extensions nécessaires ; distinguer les callbacks de nœuds liés au script des fonctions nommées choisies à chaque invocation.
- **Inspecter une vraie exécution** avec [`Explain`](docs/NOMENCLATURE.md#explain), ses erreurs typées, sa provenance et `ExportInspectionJson`. Les sources originales peuvent être jointes par le jeu. **Intégration :** activer l'explication pour l'invocation à exporter ; ne pas réexécuter l'événement seulement pour reconstruire sa trace.
- **Éditer et comparer dans [Resolver Atelier](docs/NOMENCLATURE.md#inspector)**. L’application Windows portable offre l’édition JSON/nœuds, l’annulation, le rétablissement, les ouvertures et sauvegardes natives, et les comparaisons de résultats et de diagnostics Before/After. Produire les inspections depuis le moteur. Les nœuds spécifiques au projet sont éditables en JSON.
- **Adopter les paquets séparés** : cœur [.NET](docs/NOMENCLATURE.md#dotnet-clr) autonome et [adaptateur](docs/NOMENCLATURE.md#facade) [Godot](docs/NOMENCLATURE.md#godot-gdscript) livré en sources. **Intégration :** reconstruire le jeu après la [restauration](docs/NOMENCLATURE.md#build-msbuild) et ignorer son dossier généré `addons/resolver/`.

### Repères de compatibilité pour l'adoption

Ces points décrivent les contrats existants ; ils ne revendiquent pas une rupture nouvelle par rapport à une version publiée :

- Le dépôt cible .NET 10 ; son adaptateur utilise Godot 4.7.2 .NET. Vérifier la version exacte des paquets et les prérequis du jeu.
- Les nombres [VM](docs/NOMENCLATURE.md#vm) sont [`Int32`](docs/NOMENCLATURE.md#nombres) et `Float32`. Les [littéraux](docs/NOMENCLATURE.md#constante) JSON hors plage et les [conversions](docs/NOMENCLATURE.md#conversion) Godot non représentables sont refusés ; une [validation statique](docs/NOMENCLATURE.md#validation) n'annule pas ces contraintes.
- Les [budgets](docs/NOMENCLATURE.md#budgets) d'exécution ne bornent pas tout le code natif du jeu. Les [objets hôtes](docs/NOMENCLATURE.md#hote) restent des [capacités](docs/NOMENCLATURE.md#capacite) accordées au script, et la politique de méthodes Godot est globale au processus.
- Une trace ou un [instantané](docs/NOMENCLATURE.md#instantane-valeur) [tronqué](docs/NOMENCLATURE.md#troncature) n'est pas une preuve d'absence d'exécution ou d'égalité. Les comparaisons incomplètes restent explicitement inconnues.
- Les exports de programme et d'inspection servent au diagnostic ; ils ne constituent pas un format de chargement de [bytecode](docs/NOMENCLATURE.md#bytecode) externe.

Pour une mise à jour, suivre la [procédure du projet consommateur](docs/DISTRIBUTION.md#mettre-à-jour-un-jeu-existant), puis rejouer les événements et extensions propres au jeu.
