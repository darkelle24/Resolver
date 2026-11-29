# Architecture de Resolver

[Nomenclature](NOMENCLATURE.md) · [Contrats OpenSpec](../openspec/README.md#contrats-présents-dans-les-sources) · [Intégration](INTEGRATION.md) · [Vérification](CONTRIBUTING.md)

Le jeu charge et fusionne ses mods, sélectionne les [fragments](NOMENCLATURE.md#fragment) et choisit quand les exécuter. Resolver transforme un fragment en [handle](NOMENCLATURE.md#handle) réutilisable et exécute ce handle avec le contexte de l’appel. Resolver Atelier permet de consulter les données exportées et d’éditer des documents locaux.

## Frontières

| Composant | Responsabilité et point d’entrée | Contrat |
| --- | --- | --- |
| Jeu consommateur | Choix du fragment, du schéma et des variables. Gestion de la fusion, des effets et du remplacement des handles. [Intégration](INTEGRATION.md) | [Compilation et exécution](../openspec/specs/compilation-runtime/spec.md) |
| Cœur .NET | Préparation, validation, compilation/cache et exécution. [Projet Core](../core/Resolver.Core.csproj) · [VmEngine](../src/central/runtime/VmEngine.cs) · [VM](../src/central/runtime/VM.cs) | [Compilation et exécution](../openspec/specs/compilation-runtime/spec.md) · [Validation](../openspec/specs/validation-statique/spec.md) |
| Registre et hôte | Définitions des nœuds, catalogue, appels hôtes et adaptateur d’objets. [VmNodeRegistry](../src/central/nodes/VmNodeRegistry.cs) · [Modèle de confiance](SECURITY.md) | [Catalogue et extensions](../openspec/specs/catalogue-extensions/spec.md) |
| Générateur et distribution | Le [générateur Roslyn](NOMENCLATURE.md#roslyn) produit le dispatch des opcodes et les méthodes d’assemblage à la construction du cœur. Le paquet Godot dépend de Core et restaure les sources et UID sous `addons/resolver/`. [Projet générateur](../generator/Generator.csproj) · [Paquet Godot](../packaging/Resolver.Godot.csproj) | [Distribution et Godot](../openspec/specs/distribution-godot/spec.md) |
| Façade Godot | Convertit les entrées Godot et expose les résultats C#/GDScript. Le jeu compile les façades pour leurs chemins `res://`. [VmEngineNode](../src/godot/VmEngineNode.cs) · [Import de sources](../Resolver.Godot.props) | [Distribution et Godot](../openspec/specs/distribution-godot/spec.md) |
| Resolver Atelier | L’atelier local Angular affiche documents, nœuds, traces, comparaisons et profils VM. Electron fournit les accès natifs, notamment la lecture de la capture de session et l’enregistrement des fichiers. [Application](../tools/trace-viewer/src/app/app.component.ts) · [Pont natif](../tools/trace-viewer/desktop/preload.cjs) | [Diagnostics et inspection](../openspec/specs/diagnostics-inspection/spec.md) · [Atelier](../openspec/specs/atelier-inspector/spec.md) · [Réception](../openspec/specs/reception-inspection/spec.md) |

## Événement et outillage

```mermaid
flowchart LR
    Jeu["Jeu · fusion et sélection"] -->|"fragment, schéma, provenance"| Prepare["VmEngine · préparation"]
    Prepare --> Validation["Validation statique"]
    Validation -->|"succès"| Compilation["Compilateur · cache"]
    Compilation -->|"handle"| Jeu
    Jeu -->|"handle, variables, options"| Runtime["VM · une instance par appel"]
    Runtime -->|"résultat ou erreur, trace optionnelle"| Jeu
    Jeu -->|"export d’inspection"| Atelier["Resolver Atelier"]
    Jeu -->|"export des compteurs VM"| Atelier
```

1. Le jeu fournit le fragment et ses métadonnées. Avec `PrepareFragment`, le moteur valide puis compile à partir du même instantané de registre. Les API de compilation directe restent utilisables séparément. [Validation](STATIC_VALIDATION.md) · [Préparation](INTEGRATION.md)
2. Le compilateur et le catalogue partagent le registre de l’instance. Un handle garde les callbacks des nœuds liés à sa compilation. Les fonctions hôtes nommées sont choisies à chaque invocation. Un échec de préparation laisse le jeu libre de conserver l’ancien handle. [Exécution et cache](RUNTIME.md)
3. Chaque invocation crée ses propres tables et applique ses [budgets](NOMENCLATURE.md#budgets). Les objets et collections injectés gardent leurs références. La politique des méthodes Godot est globale au processus. [Objets hôtes](SECURITY.md)
4. Le jeu peut exporter la préparation, le résultat et la trace disponible. Electron lit le fichier attendu dans le dossier de session choisi pour une capture ponctuelle ou pour suivre les exécutions successives. Resolver Atelier applique les contrôles d’import avant affichage. L’éditeur s’appuie sur le catalogue intégré et permet d’éditer en JSON les nœuds spécifiques au jeu qui lui sont inconnus. [Contrat d’inspection](EVENT_INSPECTION.md) · [Guide de Resolver Atelier](../tools/trace-viewer/README.md)
5. Sur demande, `Execute` joint un rapport de compteurs par invocation. Le collecteur reprend les attributions du bytecode. Resolver Atelier lit le JSON local et visualise les coûts dans **VM profiling**. [Collecteur du profil](../src/central/diagnostics/VmExecutionProfile.cs) · [Contrat de profilage](RUNTIME.md#profilage-de-la-vm)

## Où intervenir

| Évolution | Point d’entrée |
| --- | --- |
| Fonction nommée du jeu | [RegisterFunction](NOMENCLATURE.md#register-function) |
| Nœud documenté à entrées évaluées immédiatement | [RegisterNode](NOMENCLATURE.md#register-node) |
| Contrôle de flux et génération d’instructions | [RegisterCompilerNode](NOMENCLATURE.md#register-compiler-node), puis [opcodes](NOMENCLATURE.md#bytecode) si nécessaire |
| Compatibilité historique | [RuleNodeProcessor](NOMENCLATURE.md#legacy), avec son registre distinct |
| Frontière Godot et packaging | Aligner les exclusions du [cœur](../core/Resolver.Core.csproj), les inclusions de [Resolver.Godot.props](../Resolver.Godot.props) et celles du [paquet](../packaging/Resolver.Godot.csproj) |
| Formats de traces ou expérience d’édition | [Contrat d’inspection](EVENT_INSPECTION.md) et [Resolver Atelier](../tools/trace-viewer/README.md) |

Un nouvel opcode demande de vérifier son dispatch et sa correspondance source. Le [guide de contribution](CONTRIBUTING.md#régénérer-les-contrats-et-exemples) indique comment régénérer le catalogue et les exemples lors d’un changement de nœud.

## Valider une modification

Pour une évolution de comportement, préciser le delta de capacité dans [OpenSpec](../openspec/README.md#faire-évoluer-une-capacité). Retenir les [vérifications de contribution](CONTRIBUTING.md) adaptées au composant et vérifier l’adaptateur dans un jeu consommateur si la frontière de distribution est touchée. Mettre à jour les guides et le journal selon la [matrice de maintenance](MAINTENANCE.md). Les [revues archivées](reviews/README.md) donnent les preuves datées des contrôles.
