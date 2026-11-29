# Nomenclature de Resolver

Ce glossaire explique les termes techniques, abréviations et noms d’API utilisés dans la documentation de Resolver. Les noms de code gardent leur orthographe exacte ; les synonymes français et anglais renvoient à la même définition.

Les guides relient la première occurrence utile d’une notion à sa définition. Ces liens visent des ancres plutôt qu’un numéro de ligne, qui changerait à chaque ajout. Une définition explique un mot ; le guide indiqué reste la référence pour son contrat complet. Les exemples de code et les fichiers générés conservent leur syntaxe. Les anciens rapports de revue restent des preuves datées, sans réécriture de leur contenu.

## Repères de lecture

- [Langage et données](#langage-et-donnees) : JSON, expression, nœud, types et variables.
- [Compilation et exécution](#compilation-et-execution) : VM, handles, cache et budgets.
- [Extensions et objets du jeu](#extensions-et-objets-du-jeu) : registre, callbacks et capacités hôtes.
- [Validation et diagnostic](#validation-et-diagnostic) : schéma, inférence, traces et provenance.
- [Resolver Atelier et interface](#inspector-et-interface) · Inspections, comparaisons et application locale.
- [Distribution et travail sur le dépôt](#distribution-et-travail-sur-le-depot) : paquets, outils et revues.
- [Termes des propositions](#termes-des-propositions) : concepts envisagés, avec leur statut.

<a id="langage-et-donnees"></a>
## Langage et données

<a id="resolver"></a>
### Resolver

Moteur .NET qui compile des expressions JSON choisies par le jeu, puis les exécute avec les valeurs fournies par celui-ci. Le chargement et la fusion des mods restent à la charge du jeu. Voir [l’architecture](ARCHITECTURE.md).

<a id="godot-gdscript"></a>
### Godot, GDScript et res://

Godot est le moteur de jeu auquel l’adaptateur Resolver peut se raccorder. GDScript est son langage de script ; la version .NET de Godot permet aussi d’utiliser C#. Le préfixe `res://` désigne un chemin de ressource à partir de la racine du projet Godot. `Variant` est la représentation des valeurs de Godot ; `StringName` est son type de nom, converti en chaîne par Resolver. Voir [l’intégration](INTEGRATION.md).

<a id="csharp-lua"></a>
### C# et Lua

C# est le langage .NET dans lequel le cœur et l’adaptateur sont écrits. Lua est un autre langage de script qu’un jeu peut raccorder via une fonction hôte ; Resolver n’embarque pas d’interpréteur Lua. Voir [les fonctions hôtes](EXTENSIONS.md#objets-godot-et-fonctions-clua).

<a id="json"></a>
### JSON, parsing et sérialisation

JSON (*JavaScript Object Notation*) est le format textuel des expressions et exports. Le parsing, ou analyse syntaxique, transforme le texte en données ; la sérialisation fait le trajet inverse. `JsonNode` et `JsonElement` sont deux représentations .NET de données JSON déjà analysées. Voir [le langage](LANGUAGE.md#json-accepté).

<a id="mod"></a>
### Mod, chargeur et fusionneur

Un mod fournit des données ou règles qui modifient le jeu. Le chargeur (*loader*) les lit ; le fusionneur (*merger*) combine leurs données et peut enregistrer leur origine. Resolver reçoit le fragment sélectionné après ces étapes. Voir [l’intégration](INTEGRATION.md).

<a id="fragment"></a>
### Fragment, événement et expression

Une expression produit une valeur : constante, lecture de variable ou opération avec ses expressions enfants. Un fragment est l’expression sélectionnée dans un document plus grand. Un événement, tel que `onAttack`, est le point du jeu auquel ce fragment est associé ; le jeu décide quand l’exécuter. Voir [l’intégration](INTEGRATION.md).

<a id="noeud"></a>
### Nœud et opération

Un nœud (*node*) représente une expression dans le langage ou l’éditeur. Son opération, par exemple `multiply`, choisit le calcul ou le contrôle de flux à effectuer. Un nœud compilé peut être visité plusieurs fois lors d’une boucle. Voir [les opérations intégrées](LANGUAGE.md#opérations-intégrées).

<a id="entrees-parametres"></a>
### Entrées, paramètres et sortie

Les entrées (*inputs*) sont les expressions enfants à évaluer. Les paramètres (*parameters*) sont des valeurs fixes lues lors de la compilation, comme le nom d’une fonction. La sortie (*output*) est la valeur produite. La définition du nœud distingue ces rôles, même si le JSON autorise plusieurs placements des champs. Voir [le catalogue](EXTENSIONS.md).

<a id="constante"></a>
### Constante et littéral

Un littéral écrit directement une donnée : nombre, texte, booléen, `null` ou tableau constant. Le nœud `constant` permet notamment d’écrire un dictionnaire constant explicitement. Un tableau JSON littéral n’évalue pas ses éléments comme des expressions ; le nœud `array` le fait. Voir [le langage](LANGUAGE.md#json-accepté).

<a id="alias"></a>
### Alias et nom canonique

Un alias est un autre nom accepté pour une même opération. Le nom canonique est le nom de référence conservé dans l’explication, même si le script utilise un alias. Voir [les définitions de nœuds](EXTENSIONS.md).

<a id="dynvalue"></a>
### DynValue et types VM

`DynValue` est la représentation d’une valeur dans le cœur du moteur. Elle porte son type et sa donnée : nombre, booléen, chaîne, collection, vecteur, couleur, objet ou valeur nulle. Les accesseurs `AsInt`, `AsFloat`, etc. exigent le type attendu. Voir [les types du langage](LANGUAGE.md).

<a id="nombres"></a>
### Int32, Float32, Int64 et IEEE 754

`Int32` est l’entier signé sur 32 bits utilisé par la VM ; Godot peut fournir des entiers `Int64` sur 64 bits, dont la conversion doit être représentable. `Float32` est le flottant sur 32 bits de la VM. IEEE 754 désigne les règles de calcul flottant, avec notamment l’infini, `NaN` et le zéro signé. Les littéraux flottants JSON de Resolver doivent être finis. Voir [la politique numérique](LANGUAGE.md).

<a id="null-any-unavailable"></a>
### null, any et unavailable

`null` est une vraie valeur nulle ; `any` est un type statique inconnu ou non restreint ; `unavailable` désigne une valeur absente ou non évaluée dans un diagnostic. Aucun de ces trois états ne permet de déduire les deux autres. Voir [la validation](STATIC_VALIDATION.md) et [les diagnostics](DIAGNOSTICS.md).

<a id="collections"></a>
### Collection, tableau, dictionnaire et scalaire

Une collection regroupe des valeurs. Un tableau (*array*) les range par index ; un dictionnaire (*dictionary*) les associe à des clés. Une valeur scalaire est une valeur unique, par opposition à une liste d’entrées. Voir [les opérations du langage](LANGUAGE.md#opérations-intégrées).

<a id="variables"></a>
### Variables injectées et variables locales

Les variables injectées sont les entrées nommées fournies par le jeu à `Execute`, lues avec `read_variable` ou la forme `variable`. Les locales sont créées par `set_local` et lues par `get_local` pendant cette invocation uniquement. Ces deux espaces sont séparés et les noms sont sensibles à la casse. Voir [les variables locales](LANGUAGE.md#variables-locales-à-une-exécution).

<a id="conversion"></a>
### Conversion, cast et promotion numérique

Une conversion change la représentation ou le type d’une valeur. Un cast est une opération qui exige ou transforme un type ; un cast impossible produit une erreur. La promotion choisit les types de calcul compatibles pour les opérateurs, selon `ConversionTable`. Les accesseurs stricts ne sont pas des conversions automatiques. Voir [le langage](LANGUAGE.md).

<a id="shim"></a>
### Shim et types vectoriels

Un shim est ici un type de remplacement du cœur, utilisable sans dépendance Godot. Les types `vector2`, `vector2i`, `vector3`, `vector3i` et `color` peuvent s’écrire avec un tag JSON `$type`. Les conversions `ToScript()` et `ToGodot()` font le lien avec les types Godot. Voir [les extensions](EXTENSIONS.md#objets-godot-et-fonctions-clua).

<a id="evaluation"></a>
### eager, court-circuit et contrôle de flux

`eager` signifie que les entrées sont évaluées avant le callback. Un court-circuit (*short circuit*) évite une entrée devenue inutile, comme la partie droite de `and` si la gauche est fausse. Le contrôle de flux choisit l’ordre et les branches d’exécution : condition, boucle ou séquence. Voir [les extensions de compilation](EXTENSIONS.md#ajouter-un-nœud-de-contrôle-de-flux-en-c).

<a id="variadique"></a>
### Variadique / variadic

Une entrée variadique accepte une liste d’expressions plutôt qu’une seule. Leur ordre est celui du JSON. Ce terme décrit le nombre d’entrées, pas leur type. Voir [le contrat du catalogue](EXTENSIONS.md#contrat-du-catalogue-format_version--1).

<a id="compilation-et-execution"></a>
## Compilation et exécution

<a id="vm"></a>
### VM et runtime

VM signifie *machine virtuelle* : le composant qui exécute les instructions compilées. Le runtime est l’ensemble du dispositif d’exécution, avec valeurs, contexte, limites et accès hôtes. Le cœur crée une VM par appel à `Execute`. Voir [l’architecture](ARCHITECTURE.md).

<a id="compilation"></a>
### Compilation et VmJsonCompiler

La compilation transforme une expression JSON en instructions pour la VM. `VmJsonCompiler` réalise cette transformation ; `CompileFragment` et `CompileFragmentJson` l’exposent pour un fragment. Compiler ne déclenche pas l’événement, mais un compilateur d’extension natif peut exécuter son propre code pendant cette étape. Voir [l’intégration](INTEGRATION.md).

`CompileJson` compile une expression fournie comme texte ; `LoadAndCompile` lit une source à compiler depuis un fichier. Voir [le cache et le chargement](RUNTIME.md#cache-et-changement-du-json).

<a id="bytecode"></a>
### Bytecode, instruction, opcode et dispatch

Le bytecode est la suite d’instructions du programme compilé. L’opcode indique l’action d’une instruction ; ses opérandes fournissent ses données ou index. Le dispatch choisit l’implémentation de cet opcode. `ExportProgramJson` expose une vue de diagnostic du programme, sans fournir un format de bytecode externe à recharger. Voir [l’export du programme](DIAGNOSTICS.md#export-du-programme-et-correspondance-source).

<a id="pile"></a>
### Pile et assembleur

La pile (*stack*) conserve les valeurs intermédiaires de la VM. L’assembleur construit des instructions ; un compilateur de nœud doit laisser exactement une valeur de sortie sur chaque chemin. Voir [le contexte de compilation](EXTENSIONS.md#ajouter-un-nœud-de-contrôle-de-flux-en-c).

<a id="handle"></a>
### Handle, script compilé et CompiledScript

Un handle est la référence au script compilé que le jeu conserve pour le réutiliser. `CompiledScript` est son type C# ; `VmCompiledScriptObject` est sa façade Godot. Il garde notamment son programme et les définitions de nœuds de sa compilation. Vider le cache ne retire pas les handles déjà conservés. Voir [le cache](RUNTIME.md#cache-et-changement-du-json).

<a id="moteur"></a>
### VmEngine, VmEngineNode et CoreEngine

`VmEngine` est l’API du cœur .NET pour compiler, valider, préparer, enregistrer des extensions et exécuter. `VmEngineNode` l’expose à Godot. Sa propriété C# `CoreEngine` donne accès au moteur sous-jacent. Voir [les points d’entrée](INTEGRATION.md#projets-et-points-dentrée).

<a id="preparation"></a>
### Préparation et VmPreparationResult

`PrepareFragment` et `PrepareFragmentJson` valident un fragment puis le compilent si la validation réussit. `VmPreparationResult` contient la validation, une éventuelle erreur de compilation et le script en cas de réussite. La préparation n’exécute pas l’événement ; conserver l’ancien script après un échec relève du jeu. Voir [le contrat de préparation](EVENT_INSPECTION.md#core-contract).

<a id="invocation"></a>
### Invocation, Execute et VmExecutionResult

Une invocation est un appel d’exécution du script avec un contexte donné. `Execute` retourne un `VmExecutionResult` contenant la valeur ou l’erreur, et une explication si elle a été demandée. Les piles et variables locales sont propres à l’appel. Voir [l’exécution](RUNTIME.md).

<a id="cache"></a>
### Cache et invalidation

Le cache réutilise un script quand les éléments qui définissent sa compilation sont inchangés : source, identité, métadonnées et révision du registre selon l’API. L’invalidation empêche une réutilisation devenue inadaptée. `ClearCache` vide le cache sans invalider les références déjà détenues par le jeu. Voir [les règles exactes](RUNTIME.md#cache-et-changement-du-json).

<a id="empreinte"></a>
### Empreinte, hash et SHA-256

Une empreinte (*hash*) résume un contenu pour le comparer. SHA-256 est l’algorithme utilisé pour l’empreinte du texte source. Une mise en forme différente peut changer cette empreinte. Elle ne prouve ni l’auteur ni la fiabilité d’un fichier. Voir [les sources et empreintes](DIAGNOSTICS.md).

<a id="snapshot"></a>
### Snapshot, copie superficielle et référence partagée

Un snapshot est une photographie d’un état à un moment donné. Sa profondeur dépend du contrat : copier la table des variables ne copie pas forcément les collections et objets qu’elle référence. Une copie superficielle garde ces références partagées ; la conversion des collections à la frontière GDScript suit un autre contrat. Voir [les références par invocation](RUNTIME.md#tables-par-invocation-références-et-concurrence).

<a id="budgets"></a>
### Budget, plafond et VmExecutionOptions

Un budget borne une consommation suivie par la VM. `VmExecutionOptions` définit notamment `MaxInstructions`, `MaxAllocatedValues`, `MaxCollectionItems` et `MaxStringLength`. Ces limites ne contrôlent pas toutes les allocations ou la durée du code natif du jeu. Voir [les valeurs et limites](RUNTIME.md#budgets-par-défaut).

<a id="allocation"></a>
### Allocation et unité d’allocation VM

Une allocation réserve de la place pour des données. Le budget VM compte des unités sur les chemins contrôlés par ses opérations ; il ne mesure pas la totalité des octets mémoire du processus ou du CLR. Voir [les budgets](RUNTIME.md#budgets-par-défaut).

<a id="concurrence"></a>
### Concurrence, thread et synchronisation

Un thread est un fil d’exécution du programme. La concurrence permet à plusieurs tâches de progresser simultanément ; la synchronisation organise leurs accès à l’état partagé. Des variables locales séparées ne rendent pas les objets et callbacks du jeu automatiquement sûrs en concurrence. Les accès Godot doivent respecter les threads autorisés par Godot. Voir [le runtime](RUNTIME.md#tables-par-invocation-références-et-concurrence).

<a id="effet-transaction"></a>
### Effet de bord, transaction, rollback et idempotence

Un effet de bord modifie un état extérieur au résultat calculé : objet du jeu, collection partagée ou appel natif. Une transaction organise une application cohérente de changements ; un rollback en annule les effets. Resolver n’annule pas les effets déjà produits après une erreur. Une opération idempotente peut être répétée sans ajouter d’effet au-delà de sa première application. Voir [les effets en cas d’échec](RUNTIME.md#effets-déjà-produits-en-cas-déchec).

<a id="extensions-et-objets-du-jeu"></a>
## Extensions et objets du jeu

<a id="registre"></a>
### Registre et VmNodeRegistry

Le registre contient les définitions et implémentations des nœuds disponibles pour un moteur. `VmNodeRegistry` sert à la compilation et au catalogue. Une modification du registre affecte les compilations suivantes ; les scripts déjà compilés gardent leurs nœuds liés. Voir [registre et cache](EXTENSIONS.md#registre-cache-et-explication).

<a id="catalogue"></a>
### Catalogue, VmNodeCatalog et VmNodeDefinition

Le catalogue est la description exportable des nœuds du registre. `VmNodeCatalog` rassemble les définitions `VmNodeDefinition`, leurs entrées, paramètres, sorties, alias et exemples. `docs/node_catalog.json` est le catalogue intégré, tandis que le catalogue d’un moteur peut inclure les extensions du jeu. Voir [le contrat complet](EXTENSIONS.md).

`GetNodeCatalog` retourne l’objet catalogue ; `GetNodeCatalogJson` en retourne le texte JSON.

<a id="versions-registre"></a>
### registry_version, registry_hash et version de nœud

`registry_version` est la révision du registre d’une instance. `registry_hash` résume ses contrats exportés ; remplacer une implémentation sans changer sa définition peut donc changer la révision sans changer cette empreinte. La propriété `version` d’un nœud décrit son contrat propre. Les formes C# sont notamment `RegistryVersion` et `RegistryHash`. Voir [les règles du registre](EXTENSIONS.md#registre-cache-et-explication).

<a id="callback"></a>
### Callback, Callable et délégué

Un callback est une fonction fournie au moteur pour être rappelée. En C#, il peut être représenté par un délégué ; en GDScript, par un `Callable`. Un callback natif reste du code de confiance du jeu, dont la VM ne contrôle pas tout le travail interne. Voir [les extensions](EXTENSIONS.md).

<a id="register-function"></a>
### RegisterFunction et fonction hôte nommée

`RegisterFunction` enregistre un callback accessible par le nœud `call`. Les fonctions sont photographiées au début de chaque invocation : remplacer une fonction affecte le prochain `Execute`, y compris pour un ancien script. Voir [les deux types de callbacks](RUNTIME.md#deux-types-de-callbacks).

<a id="register-node"></a>
### RegisterNode, IVmJsonNode et VmNodeArguments

`RegisterNode` enregistre un nœud documenté avec une implémentation ordinaire. `IVmJsonNode` associe sa définition et sa méthode `Execute` ; `VmNodeArguments` donne accès aux entrées évaluées et paramètres fixes. Le callback est lié à la compilation du script. Voir [l’ajout d’un nœud](EXTENSIONS.md#ajouter-un-nœud-en-c).

<a id="register-compiler-node"></a>
### RegisterCompilerNode et IVmJsonNodeCompiler

`RegisterCompilerNode` enregistre un compilateur de nœud personnalisé, par exemple pour choisir les branches à évaluer. `IVmJsonNodeCompiler` reçoit un `VmNodeCompilationContext` qui permet de compiler des entrées, émettre des instructions et ajuster les sauts. Ce code natif s’exécute à la compilation. Voir [les contrôles de flux](EXTENSIONS.md#ajouter-un-nœud-de-contrôle-de-flux-en-c).

<a id="hote"></a>
### Hôte, objet hôte et IVmHostObjects

L’hôte est le jeu ou l’application qui intègre Resolver. Un objet hôte est un objet exposé aux scripts. `IVmHostObjects` définit la frontière d’accès aux objets du cœur ; `GodotHostObjects` est l’adaptateur fourni pour Godot. Voir [les pouvoirs hôtes](SECURITY.md).

<a id="facade"></a>
### Façade, adaptateur et wrapper

Une façade expose une interface plus adaptée à un utilisateur ; un wrapper enveloppe un objet pour le rendre utilisable à une autre frontière ; un adaptateur traduit entre deux interfaces. Les classes Godot comme `VmPreparationResultObject` rendent les résultats du cœur accessibles à GDScript. Voir [l’intégration](INTEGRATION.md).

<a id="capacite"></a>
### Capacité, liste d’autorisation et confinement

Une capacité est un pouvoir accordé au script, par exemple appeler une méthode sur un objet injecté. Une liste d’autorisation (*allowlist*) énumère les accès permis. Le confinement (*sandboxing*) vise à limiter les pouvoirs d’un programme ; les budgets VM et le filtrage de méthodes Godot ne constituent pas à eux seuls une isolation complète. Voir [le modèle de confiance](SECURITY.md).

<a id="exposed-method-registry"></a>
### ExposedMethodRegistry

Registre qui filtre les appels de méthodes de l’adaptateur Godot fourni. Il est global au processus ; ses exclusions sont prioritaires. Les accès aux propriétés suivent un autre contrat et ne sont pas limités par cette seule liste. Voir [la frontière Godot](SECURITY.md#contrat-du-cœur-et-adaptateur-choisi-par-le-jeu).

<a id="legacy"></a>
### Legacy et RuleNodeProcessor

*Legacy* signifie historique. `RuleNodeProcessor` est une voie de compatibilité distincte du registre actuel ; ses nœuds ne sont pas automatiquement enregistrés dans la nouvelle API. Voir [les points d’intervention](ARCHITECTURE.md#où-intervenir).

<a id="validation-et-diagnostic"></a>
## Validation et diagnostic

<a id="validation"></a>
### Validation statique et ValidateFragment

La validation statique analyse le fragment sans exécuter l’événement ni ses callbacks. `ValidateFragment` et `ValidateFragmentJson` retournent diagnostics et types inférés. Une réussite ne garantit ni la compilation des extensions ni l’absence d’erreur ou d’effet à l’exécution. Voir [le contrat de validation](STATIC_VALIDATION.md).

`VmValidationResult` et sa façade `VmValidationResultObject` portent ce résultat, dont `InferredTypes` pour les types déduits. `LocatedJson` analyse le JSON avec ses positions ; `VmJsonSyntax` fournit les règles syntaxiques partagées par le compilateur et le validateur.

<a id="schema"></a>
### Schéma de contexte et VmContextSchema

Le schéma de contexte décrit les variables que le jeu promet de fournir et les types attendus du résultat. `VmContextSchema` porte ce contrat ; il ne vérifie pas les futures valeurs réellement injectées. Les noms sont sensibles à la casse. Voir [la validation](STATIC_VALIDATION.md#purpose-and-contract).

<a id="inference"></a>
### Inférence, union de types et analyse conservatrice

L’inférence déduit les types possibles d’une expression. Une union représente plusieurs types possibles. L’analyse conservatrice garde l’incertitude quand elle ne peut pas conclure : `any` ou un recouvrement partiel des types peut rester valide sans prouver que tous les cas réussiront. Voir [les règles d’analyse](STATIC_VALIDATION.md#analysis-and-error-handling).

<a id="diagnostic"></a>
### Diagnostic, VmError et INVALID_ARGUMENT

Un diagnostic décrit un problème avec son code, son message et son contexte source. `VmError` est la base des erreurs typées ; `VmCompilationError` et `VmExecutionError` distinguent compilation et exécution. Les contrats C# invalides peuvent lever une exception d’argument ; la façade Godot les retourne sous `INVALID_ARGUMENT`. Voir [les erreurs typées](DIAGNOSTICS.md#erreurs-typées).

Les types spécialisés, comme `VmVariableNotFoundError`, `VmTypeMismatchError`, `VmDivisionByZeroError` et `VmHostCallError`, précisent la cause. Les méthodes `ToJson` des résultats et diagnostics en fournissent une représentation JSON.

<a id="metadonnees"></a>
### Métadonnées / metadata

Les métadonnées sont des informations qui décrivent une donnée. Selon le contexte, il peut s’agir des champs descriptifs d’un mod, des paramètres et types d’un nœud compilé, ou des informations de provenance `VmCompilationMetadata`. Ces usages ne désignent pas le même objet. Voir [la provenance](DIAGNOSTICS.md#métadonnées-et-provenance-après-fusion) et [le catalogue](EXTENSIONS.md).

<a id="provenance"></a>
### Provenance, métadonnées et VmCompilationMetadata

La provenance décrit d’où vient une expression, notamment après fusion des mods. `VmCompilationMetadata` porte les informations fournies par le jeu : `ScriptId`, `SourceFile`, `RootPath`, `SourceMap` et `Tags`. Elles accompagnent les diagnostics ; elles ne sont pas des opérations du langage JSON. Voir [la provenance après fusion](DIAGNOSTICS.md#métadonnées-et-provenance-après-fusion).

<a id="json-pointer"></a>
### JSON Pointer, RootPath et chemin logique

Un JSON Pointer repère une valeur dans un document JSON : `""` désigne la racine ; `~0` et `~1` représentent `~` et `/` dans les clés. `RootPath` situe le fragment dans le document fusionné. Le chemin logique d’un nœud y repère l’expression ; le chemin de source originale peut être différent. Voir [les diagnostics](DIAGNOSTICS.md).

<a id="source-map"></a>
### SourceMap, SourceFile et Source.Path

`SourceMap` relie les chemins relatifs du fragment à leurs origines. `SourceFile` fournit un identifiant ou fichier de repli ; `Source.Path` situe l’expression dans son fichier original. Une origine d’ancêtre ne suffit pas à inventer les lignes de ses descendants. Les positions inconnues valent zéro. Voir [les métadonnées](DIAGNOSTICS.md#métadonnées-et-provenance-après-fusion).

`VmSourceOriginObject` représente une origine éditable à la frontière Godot ; elle est convertie en `VmSourceLocation` dans le cœur. `SourceMap` y contient directement des `VmSourceLocation`. `HasPosition` indique si les informations de ligne et colonne sont connues.

<a id="identite-source"></a>
### source_hash, metadata_hash et identité d’inspection

`source_hash` identifie le texte du fragment compilé ; `metadata_hash` identifie ses métadonnées. Les formes C# sont `SourceHash` et `MetadataHash`. L’identité d’une inspection associe aussi le script, le chemin racine et le registre ; l’export contrôle que l’exécution jointe correspond au bon script préparé. Voir [le contrat d’inspection](EVENT_INSPECTION.md#inspection-document-version-1).

<a id="utf8"></a>
### UTF-8 et ByteColumn

UTF-8 encode les caractères sous forme d’octets. `ByteColumn` est une colonne en octets UTF-8, pas un index de caractère JavaScript. Les positions connues commencent à 1 ; les positions inconnues valent 0. Voir [les diagnostics](DIAGNOSTICS.md#erreurs-typées).

<a id="explain"></a>
### Explain, explication et trace

`Explain` active l’enregistrement de l’exécution réelle. L’explication (*explanation*) décrit l’arbre des expressions visitées, leurs entrées, sorties et erreurs. Elle ne rejoue pas l’événement. Une branche ignorée ne figure pas comme une exécution. Voir [la trace](DIAGNOSTICS.md#explication-et-visualiseur-existant).

<a id="occurrence"></a>
### Occurrence, node_id et execution_id

Une occurrence est un passage réel dans une expression. `node_id` identifie le nœud compilé ; `execution_id` identifie son passage dans la trace. Une boucle peut donc produire plusieurs occurrences pour un même nœud. Voir [l’explication](DIAGNOSTICS.md#explication-et-visualiseur-existant).

<a id="trace-types"></a>
### VmTraceNode et VmTraceInput

`VmTraceNode` représente une expression visitée dans l’explication. Ses entrées `VmTraceInput` peuvent être un paramètre littéral (`VmTraceLiteral`), un enfant (`VmTraceChild`) ou plusieurs passages (`VmTraceOccurrences`). L’export JSON retire ces enveloppes de classes pour produire l’arbre imbriqué décrit par le guide. Voir [les traces](DIAGNOSTICS.md#explication-et-visualiseur-existant).

<a id="troncature"></a>
### Troncature, truncated et MaxTraceSteps

Une troncature indique qu’une partie de l’information a été omise à cause d’un plafond. `MaxTraceSteps` limite l’historique enregistré sans arrêter le calcul ; le chemin actif d’une erreur peut dépasser ce plafond. La troncature d’un instantané de valeur est une autre limite. Une absence dans une trace partielle ne prouve pas une absence d’exécution. Voir [les diagnostics](DIAGNOSTICS.md).

<a id="instantane-valeur"></a>
### Instantané de valeur et VmValueSnapshot

Un instantané de valeur est une représentation détachée et bornée destinée au diagnostic, portée par `VmValueSnapshot`. Il peut omettre des données profondes, longues ou nombreuses et le signale. Les objets hôtes sont décrits par leur type, sans explorer leurs propriétés. Voir [les limites d’instantané](DIAGNOSTICS.md#explication-et-visualiseur-existant).

<a id="inspector-et-interface"></a>
## Resolver Atelier et interface

<a id="inspector"></a>
### Resolver Atelier

Application locale d’exploration, d’édition JSON et de visualisation des exports de Resolver. Anciennement appelée Resolver Inspector, elle rassemble l’inspection, la comparaison et le profilage des exécutions. Le moteur compile et exécute les événements modifiés. [Guide de Resolver Atelier](../tools/trace-viewer/README.md).

<a id="inspection"></a>
### Inspection, bundle et ExportInspectionJson

Une inspection est un document JSON portable produit par `ExportInspectionJson`, de type `resolver_inspection`. Ce bundle, ou document regroupé, peut rassembler fragment, schéma, validation, programme, erreur de compilation, exécution et textes originaux fournis par l’hôte. Tous les éléments ne sont pas présents dans chaque export. Voir [le format](EVENT_INSPECTION.md#inspection-document-version-1).

<a id="format-version"></a>
### format_version

Numéro de version du contrat d’un format exporté, à distinguer de la version du paquet et des révisions du registre. Les formats de catalogue et d’inspection décrits dans les guides ont leur propre contrat. Voir [l’inspection](EVENT_INSPECTION.md#inspection-document-version-1) et [le catalogue](EXTENSIONS.md#contrat-du-catalogue-format_version--1).

<a id="source-documents"></a>
### source_json, source_documents et GetSourceJson

`source_json` conserve le texte exact du fragment compilé, accessible par `GetSourceJson`. `source_documents` associe des noms de fichiers originaux à leur texte fourni par l’hôte. L’exporteur n’ouvre pas ces fichiers ; l’empreinte du fragment n’authentifie pas les originaux joints. Voir [le document d’inspection](EVENT_INSPECTION.md#inspection-document-version-1).

<a id="before-after"></a>
### Before / After, baseline et Unknown

Before est l’inspection gardée comme référence (*baseline*) ; After est celle à comparer. Les expressions sont rapprochées par chemin logique et ordre d’occurrence. Les statuts de diagnostics incluent New, Resolved, Unchanged et Unknown. Unknown signale une comparaison impossible ou incomplète, sans conclure à l’égalité ni à une résolution. Voir [la comparaison](../tools/trace-viewer/README.md#compare-two-inspections).

<a id="workspace"></a>
### Workspace, draft et undo/redo

Le workspace est l’espace de travail de l’éditeur, avec ses fichiers et onglets. Un draft est un brouillon en mémoire avant sauvegarde. Undo/redo désigne annuler/rétablir les modifications, avec un historique borné. Voir [l’édition des fichiers](../tools/trace-viewer/README.md#tabbed-workspace-and-authoring).

<a id="angular-electron"></a>
### Angular, Electron, renderer et preload bridge

Angular construit l’interface web de l’Inspector ; Electron la distribue dans une application de bureau. Le renderer affiche cette interface sans accès général à Node ou au système de fichiers. Le preload bridge est le pont limité qui permet au processus principal de réaliser les ouvertures et sauvegardes choisies par l’utilisateur. Voir [le lancement de l’application](EVENT_INSPECTION.md#angular-application-and-desktop-launch).

<a id="csp-dom"></a>
### DOM, CSP et loopback

Le DOM est la structure des éléments d’une page web. La CSP (*Content Security Policy*) limite les ressources et scripts que l’application peut charger. Loopback désigne une connexion locale à la machine, utilisée pour servir la version navigateur en développement ; l’application Electron portable ne démarre pas ce serveur. Voir [le contrat de l’application](EVENT_INSPECTION.md#angular-application-and-desktop-launch).

HTML décrit les éléments d’une page ; CSS leur présentation. UI (*User Interface*) désigne l’interface visible de l’application. Web Crypto est l’API du navigateur utilisée par l’Inspector pour vérifier l’empreinte du fragment lorsqu’elle est disponible.

<a id="distribution-et-travail-sur-le-depot"></a>
## Distribution et travail sur le dépôt

<a id="nodejs"></a>
### Node.js et npm

Node.js exécute JavaScript hors du navigateur ; npm gère ses dépendances et commandes de projet. Ils servent au développement et à la construction de l’Inspector. L’application Windows portable embarque ce qui lui est nécessaire et ne demande pas leur installation. Le prérequis « Node » désigne ici Node.js, distinct d’un nœud du langage Resolver. Voir [la construction de l’Inspector](../tools/trace-viewer/README.md#develop-and-build).

<a id="mib"></a>
### MiB et octet

Un octet contient huit bits. Un MiB (*mébioctet*) vaut 1 048 576 octets. Les limites de taille exprimées en MiB concernent le volume de données, distinct du nombre de caractères ou d’éléments. Voir [les plafonds de l’Inspector](EVENT_INSPECTION.md#angular-application-and-desktop-launch).

<a id="http"></a>
### HTTP

HTTP est un protocole d’échange entre un client et un serveur, utilisé notamment pour servir une application web. Sa mention dans une alternative ou un mode de développement n’implique pas qu’un service réseau de compilation existe dans Resolver. Voir [les modes de lancement](EVENT_INSPECTION.md#angular-application-and-desktop-launch).

<a id="dotnet-clr"></a>
### .NET, CLR et SDK

.NET est la plateforme d’exécution du cœur. Le CLR (*Common Language Runtime*) exécute le code managé .NET. Un SDK est l’ensemble d’outils nécessaire pour construire un projet, à distinguer du runtime nécessaire à son exécution. Voir [les prérequis](DISTRIBUTION.md#paquets-et-prérequis).

<a id="api"></a>
### API et contrat

Une API (*Application Programming Interface*) est l’interface par laquelle le jeu utilise le moteur. Un contrat précise les entrées, résultats, erreurs et garanties de cette interface ou d’un format. Une proposition de contrat n’est pas une API disponible. Voir [l’intégration](INTEGRATION.md).

<a id="nuget"></a>
### NuGet, paquet, DLL et assembly

NuGet distribue les paquets .NET. `Darkelle.Resolver.Core` contient le cœur ; `Darkelle.Resolver.Godot` dépend de celui-ci et livre l’adaptateur en sources. Un assembly est une unité de code .NET compilé, souvent stockée dans une DLL. Les sources Godot sont compilées dans l’assembly du jeu. Voir [la distribution](DISTRIBUTION.md).

Le cache NuGet conserve les paquets restaurés sur la machine. Un cache neuf évite de réutiliser un ancien paquet de même version pendant les vérifications ; il est distinct du cache des scripts de `VmEngine`.

<a id="build-msbuild"></a>
### Build, restauration, MSBuild et packaging

Le build construit les binaires. La restauration récupère les dépendances ; les cibles MSBuild du paquet Godot recopient aussi ses sources dans `addons/resolver/`. Le packaging fabrique les paquets à distribuer. Ces étapes ne prouvent pas qu’une version a été publiée. Voir [les contrôles locaux](DISTRIBUTION.md#construire-et-contrôler-les-paquets-locaux).

<a id="roslyn"></a>
### Roslyn et générateur de sources

Roslyn fournit les outils de compilation et d’analyse C#. Le générateur du dépôt produit le dispatch des opcodes et des méthodes d’assembleur pendant la construction du cœur. Il n’est pas une dépendance d’exécution à installer dans le jeu. Voir [l’architecture](ARCHITECTURE.md#frontières).

<a id="ci-smoke"></a>
### CI, régression, smoke et headless

La CI (*Continuous Integration*) lance les vérifications automatisées du dépôt. Un test de régression vérifie qu’un comportement attendu reste correct. Un smoke test vérifie les principaux chemins d’intégration. Headless signifie sans interface graphique, comme le lancement de vérification Godot. Voir [la contribution](CONTRIBUTING.md).

<a id="artefact"></a>
### Artefact généré, export et catalogue intégré

Un artefact est un fichier produit par un outil : paquet, catalogue ou exemple exporté. Le catalogue et les exemples intégrés doivent correspondre au registre réel du moteur. Les modifier ne remplace pas leur régénération et leur comparaison à un export frais. Voir [les commandes](CONTRIBUTING.md#régénérer-les-contrats-et-exemples).

<a id="openspec"></a>
### OpenSpec

OpenSpec organise les exigences et scénarios des capacités dans `openspec/specs/`. Un changement dans `openspec/changes/` décrit un delta à appliquer à ces contrats après implémentation et vérification. [OpenSpec dans Resolver](../openspec/README.md)

<a id="graphify"></a>
### graphify, AST et graphe de connaissances

graphify cartographie les symboles et relations du projet dans `graphify-out/`. AST signifie *Abstract Syntax Tree*, ou arbre syntaxique abstrait : une représentation structurée du code utilisée pour son extraction. Le graphe aide à localiser les sources ; les contrats doivent toujours être vérifiés sur les éléments qu’il désigne. Voir [les instructions du dépôt](../AGENTS.md).

<a id="egm"></a>
### EGM, Elephant et Goldfish

EGM signifie *Elephant-and-Goldfish Model*. Dans les revues, l’Elephant conserve le contexte du travail et traite les constats ; un Goldfish relit dans une conversation fraîche pour relever des hypothèses implicites. Les rapports datés conservent le périmètre et les limites de chaque contrôle. Voir [les archives de revue](reviews/README.md).

<a id="drift"></a>
### Drift, dérive documentaire et findings

Une dérive documentaire est un écart entre ce qu’un document affirme et ce que fait le code. Un finding est un constat de revue. Les niveaux Blocker, Major et Nit indiquent respectivement un problème bloquant, important ou mineur dans le périmètre examiné. Un ancien rapport ne remplace pas la documentation actuelle. Voir [les revues](reviews/README.md).

<a id="termes-des-propositions"></a>
## Termes des propositions

Les entrées suivantes regroupent le vocabulaire des [propositions](proposals/README.md). Les mots généraux, comme scénario, instrumentation ou migration, gardent leur sens habituel. Chaque fiche indique l'état de la fonctionnalité.

<a id="profil-projet"></a>
### Profil de projet

Description envisagée des contrats du jeu pour adapter la palette et les formulaires de l’Inspector. Importer ces descriptions ne suffirait pas à exécuter les compilateurs natifs du jeu. Voir [F01](proposals/F01_PROFIL_PROJET.md).

<a id="runner-scenario"></a>
### Runner, scénario, fixture et mock

Un runner est un programme qui lance des tests. Un scénario décrit un cas avec ses entrées et ses résultats attendus ; une fixture en prépare les données ; un mock simule un comportement externe. F02 propose un atelier dédié aux événements Resolver ; ces simulations ne reproduiraient pas automatiquement tout le jeu. Voir [F02](proposals/F02_TESTS_SCENARIOS.md).

<a id="sous-graphe"></a>
### Sous-graphe paramétré, expansion et récursion

Un sous-graphe paramétré serait une formule réutilisable avec des paramètres. L’expansion la déploierait dans le programme appelant ; la récursion désigne un appel qui revient à sa propre définition, directement ou indirectement. Les règles de portée, d’expansion et de provenance restent à concevoir. Voir [F03](proposals/F03_SOUS_GRAPHES_REUTILISABLES.md).

<a id="profilage"></a>
### Profilage, instrumentation et coût inclusif

Le profilage mesure la consommation d’une exécution. L’instrumentation ajoute les points de mesure. Le coût propre concerne uniquement le nœud auquel le bytecode attribue l’instruction ou la charge. Le coût inclusif comprend aussi ses enfants. F04 expose les coûts propres et les passages par nœud, en instructions et unités VM. [Profilage de la VM](RUNTIME.md#profilage-de-la-vm).

<a id="liaison-locale"></a>
### Liaison locale, appariement et rechargement assisté

La première livraison de F05 transmet volontairement une inspection depuis un dossier choisi dans l’Inspector de bureau. L’appariement serait nécessaire pour autoriser d’éventuelles commandes de rechargement. Voir [F05](proposals/F05_LIAISON_JEU_DIAGNOSTIC.md).

<a id="contrat-fonction"></a>
### Signature et contrat de fonction hôte

Une signature décrit les arguments et le résultat d’une fonction. F06 propose d’enrichir les fonctions nommées avec des contrats exploitables par les outils. Déclarer une signature ou une indication d’effet ne prouverait pas la pureté du callback natif. Voir [F06](proposals/F06_CONTRATS_FONCTIONS_HOTES.md).

<a id="noeuds-utilitaires"></a>
### Nœuds utilitaires et déterminisme

Les nœuds utilitaires envisagés en F07 étendraient progressivement les primitives génériques du langage. Le déterminisme signifie qu’un calcul reproduit le même résultat pour les mêmes entrées et conditions définies ; il exige de préciser notamment l’ordre des parcours et les sources d’aléatoire. La liste de F07 n’est pas le catalogue actuel. Voir [F07](proposals/F07_NOEUDS_UTILITAIRES.md).

<a id="lint"></a>
### Lint, analyse de flux et interprétation abstraite

Un lint signale des problèmes probables sans lancer le programme. L’analyse de flux suit les chemins possibles et les affectations ; l’interprétation abstraite calcule sur des ensembles ou approximations de valeurs. F08 envisage des analyses plus poussées que le validateur actuel, avec incertitude explicite. Voir [F08](proposals/F08_ANALYSE_STATIQUE_AVANCEE.md).

<a id="effets-differes"></a>
### Effets différés, intention et plan d’actions

Une intention décrit une action souhaitée sans l’appliquer immédiatement. F09 propose de calculer un plan que le jeu pourrait examiner puis appliquer. Sa stabilité, la validité des cibles et la gestion des échecs demanderaient un contrat métier ; un tel plan ne garantirait pas une transaction universelle. Voir [F09](proposals/F09_EFFETS_DIFFERES.md).

<a id="migration"></a>
### Compatibilité, migration et dry-run

La compatibilité exprime les usages qui restent acceptés après une évolution. Une migration adapte les données à un nouveau contrat ; un dry-run en simule les changements sans les appliquer. F10 propose un diagnostic et des corrections assistées dans des copies de mods, sans garantir l’équivalence de tous les comportements. Voir [F10](proposals/F10_MIGRATION_MODS.md).
