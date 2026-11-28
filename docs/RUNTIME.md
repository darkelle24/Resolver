# Exécution, cache et limites

[Sommaire](README.md) · [Intégration](INTEGRATION.md)

## Cache et changement du JSON

CompileJson et LoadAndCompile réutilisent le même handle si le SHA-256 des octets
UTF-8, le nom source, l'identifiant et la révision du registre sont inchangés. Un nouvel appel de chargement
après modification recompile la source. Il n'y a pas de surveillance de fichiers
en arrière-plan : le jeu choisit le moment du rechargement des mods.

CompileFragment ne calcule son empreinte que sur le fragment sélectionné :
changer name, price ou un autre événement de l'item ne le recompile pas.
Le cache distingue les chemins et identifiants de fragments. Il tient aussi
compte d'une MetadataHash : une modification de provenance ou de Tags produit
un nouveau handle avec les bons diagnostics, même si le calcul est identique.
La révision du registre de nœuds participe aussi à la validité du cache.
L'ordre d'insertion des entrées SourceMap et Tags n'invalide pas le cache.

Un ancien handle reste valide ; le jeu remplace explicitement son handle par le
nouveau résultat de compilation réussi. Execute ne fait aucune vérification de
fichier. ClearCache n'invalide pas les handles déjà conservés.

## Tables par invocation, références et concurrence

`Execute` copie la table de noms des variables d'entrée et crée une pile et des variables locales par invocation. Dans le cœur C#, cette copie reste superficielle : les tableaux, dictionnaires et objets contenus dans les `DynValue` peuvent rester partagés. Une affectation locale ne remplace pas une entrée du jeu, mais muter une collection qu'elle référence peut être visible ailleurs.

La frontière GDScript convertit récursivement les tableaux et dictionnaires en collections du cœur, puis reconvertit les résultats en collections Godot. Ne pas déduire du comportement C# que modifier une collection VM modifie le tableau GDScript initial. Les références aux objets Godot restent des références hôtes.

Les tables locales indépendantes ne rendent pas automatiquement les objets injectés, callbacks, adaptateurs et loggers sûrs pour des accès simultanés. Le jeu doit organiser leur synchronisation et respecter les règles de thread Godot.

## Deux types de callbacks

Les callbacks des nœuds enregistrés par `RegisterNode` sont liés au script compilé ; remplacer le nœud ne modifie pas un ancien handle. En revanche, les fonctions nommées enregistrées par `RegisterFunction` sont photographiées au début de chaque `Execute`. Remplacer une fonction affecte donc l'invocation suivante d'un ancien script utilisant `call`, sans le recompiler.

## Budgets par défaut

| Option de `VmExecutionOptions` | Valeur par défaut | Effet |
| --- | --- | --- |
| `Explain` | `false` | Activer l'enregistrement de la trace réelle. |
| `MaxTraceSteps` | 10 000 | Limiter l'historique enregistré ; le calcul continue. Zéro est autorisé. |
| `MaxInstructions` | 1 000 000 | Arrêter une invocation qui dépasse le nombre d'instructions VM. |
| `MaxAllocatedValues` | 1 000 000 | Borner les unités cumulées d'allocation contrôlées par la VM. |
| `MaxCollectionItems` | 16 384 | Borner les collections sur les chemins contrôlés par la VM. |
| `MaxStringLength` | 65 536 | Borner les chaînes sur les chemins contrôlés par la VM. |

Les quatre limites d'exécution doivent être strictement positives. En C#, des options invalides lèvent une erreur d'argument ; la façade Godot renvoie un diagnostic `INVALID_ARGUMENT`.

Les budgets ne contrôlent pas les allocations internes d'un callback natif, n'interrompent pas un callback bloquant et ne valident pas systématiquement la taille des valeurs injectées ou retournées par l'hôte. Ce sont des limites VM, pas un confinement complet. Voir [sécurité](SECURITY.md) et [diagnostics](DIAGNOSTICS.md) pour les distinctions entre limite d'exécution, limite de trace et instantané tronqué.

## Sources du contrat

- [VmEngine.Execute, cache et RegisterFunction](../src/central/runtime/VmEngine.cs).
- [Options et frontière hôte](../src/central/runtime/VmContracts.cs).
- [Conversions Godot](../src/central/value/DynValueConverter.cs).
- [Langage et variables locales](LANGUAGE.md#variables-locales-à-une-exécution).

## Effets déjà produits en cas d'échec

L'exécution n'est pas transactionnelle. Une affectation à un objet hôte, un callback ou une mutation d'une collection C# partagée peut avoir eu lieu avant qu'une instruction suivante échoue. La VM renvoie l'erreur et nettoie son état d'invocation ; elle n'annule pas ces effets externes. Les copies de collections à la frontière GDScript ne rendent pas pour autant les callbacks ou objets Godot transactionnels.

Le jeu doit décider s'il faut éviter une nouvelle tentative, employer des opérations idempotentes ou fournir sa propre transaction. Conserver l'ancien handle après un échec de préparation concerne le chargement du script, pas l'annulation des effets d'une invocation déjà commencée.

La limite de trace peut être dépassée pour conserver le chemin actif d'une erreur. `MaxTraceSteps` n'est donc pas une borne stricte sur le nombre final de nœuds exportés dans ce cas.
