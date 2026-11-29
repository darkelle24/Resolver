# Exécution, cache et limites

[Nomenclature des termes](<NOMENCLATURE.md>)

[Sommaire](README.md) · [Intégration](INTEGRATION.md)

## Cache et changement du JSON

[CompileJson](NOMENCLATURE.md#compilation) et LoadAndCompile réutilisent le même [handle](NOMENCLATURE.md#handle) si le [SHA-256](NOMENCLATURE.md#empreinte) des octets
[UTF-8](NOMENCLATURE.md#utf8), le nom source, l'identifiant et la révision du [registre](NOMENCLATURE.md#registre) sont inchangés. Un nouvel appel de chargement
après modification recompile la source. Il n'y a pas de surveillance de fichiers
en arrière-plan : le jeu choisit le moment du rechargement des mods.

La [réception par dossier](EVENT_INSPECTION.md#receive-an-inspection-from-the-game)
se déroule dans l'Inspector de bureau. Le chargeur Godot d'exemple publie
l'export d'une invocation existante et conserve la maîtrise du rechargement.

CompileFragment ne calcule son empreinte que sur le [fragment](NOMENCLATURE.md#fragment) sélectionné :
changer name, price ou un autre événement de l'item ne le recompile pas.
Le [cache](NOMENCLATURE.md#cache) distingue les chemins et identifiants de fragments. Il tient aussi
compte d'une [MetadataHash](NOMENCLATURE.md#identite-source) : une modification de [provenance](NOMENCLATURE.md#provenance) ou de Tags produit
un nouveau handle avec les bons [diagnostics](NOMENCLATURE.md#diagnostic), même si le calcul est identique.
La révision du registre de [nœuds](NOMENCLATURE.md#noeud) participe aussi à la validité du cache.
L'ordre d'insertion des entrées [SourceMap](NOMENCLATURE.md#source-map) et Tags n'invalide pas le cache.

Un ancien handle reste valide ; le jeu remplace explicitement son handle par le
nouveau résultat de compilation réussi. [Execute](NOMENCLATURE.md#invocation) ne fait aucune vérification de
fichier. ClearCache n'invalide pas les handles déjà conservés.

## Tables par invocation, références et concurrence

`Execute` copie la table de noms des variables d'entrée et crée une [pile](NOMENCLATURE.md#pile) et des [variables locales](NOMENCLATURE.md#variables) par invocation. Dans le cœur [C#](NOMENCLATURE.md#csharp-lua), cette copie reste superficielle : les [tableaux](NOMENCLATURE.md#collections), dictionnaires et objets contenus dans les [`DynValue`](NOMENCLATURE.md#dynvalue) peuvent rester partagés. Une affectation locale ne remplace pas une entrée du jeu, mais muter une collection qu'elle référence peut être visible ailleurs.

La frontière [GDScript](NOMENCLATURE.md#godot-gdscript) convertit récursivement les tableaux et dictionnaires en collections du cœur, puis reconvertit les résultats en collections Godot. Ne pas déduire du comportement C# que modifier une collection [VM](NOMENCLATURE.md#vm) modifie le tableau GDScript initial. Les références aux objets Godot restent des références hôtes.

Les tables locales indépendantes ne rendent pas automatiquement les objets injectés, [callbacks](NOMENCLATURE.md#callback), adaptateurs et loggers sûrs pour des accès simultanés. Le jeu doit organiser leur [synchronisation](NOMENCLATURE.md#concurrence) et respecter les règles de thread Godot.

## Deux types de callbacks

Les callbacks des nœuds enregistrés par [`RegisterNode`](NOMENCLATURE.md#register-node) sont liés au script compilé ; remplacer le nœud ne modifie pas un ancien handle. En revanche, les [fonctions nommées](NOMENCLATURE.md#register-function) enregistrées par `RegisterFunction` sont photographiées au début de chaque `Execute`. Remplacer une fonction affecte donc l'invocation suivante d'un ancien script utilisant `call`, sans le recompiler.

## Budgets par défaut

| Option de [`VmExecutionOptions`](NOMENCLATURE.md#budgets) | Valeur par défaut | Effet |
| --- | --- | --- |
| [`Explain`](NOMENCLATURE.md#explain) | `false` | Activer l'enregistrement de la trace réelle. |
| [`MaxTraceSteps`](NOMENCLATURE.md#troncature) | 10 000 | Limiter l'historique enregistré ; le calcul continue. Zéro est autorisé. |
| `MaxInstructions` | 1 000 000 | Arrêter une invocation qui dépasse le nombre d'instructions VM. |
| `MaxAllocatedValues` | 1 000 000 | Borner les unités cumulées d'[allocation](NOMENCLATURE.md#allocation) contrôlées par la VM. |
| `MaxCollectionItems` | 16 384 | Borner les collections sur les chemins contrôlés par la VM. |
| `MaxStringLength` | 65 536 | Borner les chaînes sur les chemins contrôlés par la VM. |

Les quatre limites d'exécution doivent être strictement positives. En C#, des options invalides lèvent une erreur d'argument ; la [façade](NOMENCLATURE.md#facade) Godot renvoie un diagnostic `INVALID_ARGUMENT`.

Les budgets ne contrôlent pas les allocations internes d'un callback natif, n'interrompent pas un callback bloquant et ne valident pas systématiquement la taille des valeurs injectées ou retournées par l'hôte. Ce sont des limites VM, pas un [confinement](NOMENCLATURE.md#capacite) complet. Voir [sécurité](SECURITY.md) et [diagnostics](DIAGNOSTICS.md) pour les distinctions entre limite d'exécution, limite de trace et [instantané](NOMENCLATURE.md#instantane-valeur) tronqué.

## Sources du contrat

- [VmEngine.Execute, cache et RegisterFunction](../src/central/runtime/VmEngine.cs).
- [Options et frontière hôte](../src/central/runtime/VmContracts.cs).
- [Conversions Godot](../src/central/value/DynValueConverter.cs).
- [Langage et variables locales](LANGUAGE.md#variables-locales-à-une-exécution).

## Effets déjà produits en cas d'échec

L'exécution n'est pas transactionnelle. Une affectation à un [objet hôte](NOMENCLATURE.md#hote), un callback ou une mutation d'une collection C# partagée peut avoir eu lieu avant qu'une instruction suivante échoue. La VM renvoie l'erreur et nettoie son état d'invocation ; elle n'annule pas ces effets externes. Les copies de collections à la frontière GDScript ne rendent pas pour autant les callbacks ou objets Godot transactionnels.

Le jeu doit décider s'il faut éviter une nouvelle tentative, employer des opérations idempotentes ou fournir sa propre transaction. Conserver l'ancien handle après un échec de [préparation](NOMENCLATURE.md#preparation) concerne le chargement du script, pas l'annulation des effets d'une invocation déjà commencée.

La limite de trace peut être dépassée pour conserver le chemin actif d'une erreur. `MaxTraceSteps` n'est donc pas une borne stricte sur le nombre final de nœuds exportés dans ce cas.
