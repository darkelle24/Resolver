# F02 — Atelier de scénarios et tests de régression

[Proposition OpenSpec](../../openspec/changes/f02-tests-scenarios/proposal.md)

[Nomenclature des termes](<../NOMENCLATURE.md>)

**Statut : proposition, non implémentée et non engagée.** Date : 29 novembre 2026.

[Sommaire des propositions](README.md) · [Documentation de l'existant](../README.md)

## Résumé

Ajouter un moyen de préparer et tester un [événement](../NOMENCLATURE.md#fragment) avec des contextes enregistrés, depuis un outil local et en ligne de commande. Les auteurs pourraient comparer des résultats attendus sans relancer tout le jeu, dans un périmètre explicitement simulé.

## Situation actuelle vérifiée

Le cœur fournit déjà [préparation](../NOMENCLATURE.md#preparation), exécution, [budgets](../NOMENCLATURE.md#budgets), [traces](../NOMENCLATURE.md#explain) et erreurs typées. L'[Inspector](../NOMENCLATURE.md#inspector) sait éditer puis comparer des [inspections](../NOMENCLATURE.md#inspection), mais il faut produire l'exécution dans le moteur pour inspecter une modification. Le dépôt possède des tests de son implémentation ; cela ne constitue pas encore un format et un atelier de [scénarios](../NOMENCLATURE.md#runner-scenario) destinés aux [mods](../NOMENCLATURE.md#mod) d'un projet consommateur.

- [API de préparation et d'exécution](../../src/central/runtime/VmEngine.cs).
- [Contrat actuel d'inspection](../EVENT_INSPECTION.md).
- [Fonctions hôtes et références](../RUNTIME.md).

## Pourquoi l'envisager et ce qu'elle apporterait

Cette piste raccourcirait la boucle modifier, exécuter, comparer et permettrait de conserver les cas qui ont déjà causé une [régression](../NOMENCLATURE.md#ci-smoke) dans les mods. Elle vaut surtout si le jeu possède des règles calculatoires nombreuses. Pour un petit projet dont les tests de jeu couvrent déjà ces règles, un simple outil console peut suffire avant de construire une interface.

## Possibilités et alternatives

| Option | Avantage | Inconvénient | Position proposée |
| --- | --- | --- | --- |
| Tests [C#](../NOMENCLATURE.md#csharp-lua) propres à chaque jeu | Réutilise les outils du projet et ses vrais composants. | Peu accessible aux auteurs de mods ; format et affichage non partagés. | Alternative suffisante si seuls les développeurs du jeu écrivent les tests. |
| Runner local fondé sur Resolver.Core, puis interface Inspector | Une seule sémantique de [VM](../NOMENCLATURE.md#vm) ; cas sauvegardables et utilisation en CI. | Nécessite distribution du runner, format de scénarios et simulations explicites. | Option privilégiée, en commençant par la ligne de commande. |
| Interpréteur des scripts dans le navigateur | Lancement sans processus [.NET](../NOMENCLATURE.md#dotnet-clr) séparé. | Dupliquerait types, [conversions](../NOMENCLATURE.md#conversion), budgets et extensions ; résultats susceptibles de diverger. | Non retenu dans ce périmètre pour éviter une seconde VM. |

Ces positions sont des recommandations de cette fiche, pas des décisions déjà prises par le mainteneur.

## Périmètre d'une première version

- Définir un scénario versionné associant fragment, [métadonnées](../NOMENCLATURE.md#metadonnees), schéma, variables sérialisables, budgets et assertions.
- Imposer des plafonds appartenant au runner sur la taille et la profondeur des [entrées](../NOMENCLATURE.md#entrees-parametres), le volume du contexte reconstruit, les budgets VM demandés et les rapports. Un scénario ne pourrait pas relever ces plafonds.
- Exécuter ce scénario dans un processus local utilisant le cœur réel de Resolver, avec contexte neuf pour chaque cas.
- Limiter la première version aux [nœuds](../NOMENCLATURE.md#noeud) intégrés et à des fonctions simulées déclarées comme telles ; refuser les [capacités](../NOMENCLATURE.md#capacite) non prises en charge.
- Ne pas exposer d'objets réels du jeu par défaut et ne pas charger de [DLL](../NOMENCLATURE.md#nuget) ou code choisi par un scénario.
- Produire un résultat distinguant réussite, assertion échouée, erreur du script et cas non exécutable avec les capacités disponibles.
- Exporter une inspection issue de l'[invocation](../NOMENCLATURE.md#invocation) réellement réalisée, puis ajouter une interface qui utilise le même runner.

## Fonctionnement envisagé

Le lanceur lirait un scénario et sa source autorisée avec des limites de taille et de profondeur, puis reconstruirait les variables dans les bornes du runner. Il refuserait les budgets demandés hors de sa politique, préparerait le fragment, puis l'exécuterait une fois avec les fonctions simulées disponibles. Le rapport conserverait les identités du moteur, du scénario et du [contrat](../NOMENCLATURE.md#api), ainsi que les limites effectivement appliquées. Les assertions porteraient sur les types et valeurs représentables, les [diagnostics](../NOMENCLATURE.md#diagnostic) ou les appels simulés observés. Une exécution avec simulations serait toujours étiquetée simulation ; elle ne prouverait pas le comportement du monde réel du jeu.

Le comportement décrit ici est une cible à concevoir et à valider ; aucun nom d'API, format nouveau ou résultat de performance n'est garanti par cette proposition.

## Avantages

- Reproduire un défaut de calcul avec un petit dossier partageable.
- Détecter des changements de résultats lors d'une mise à jour d'un mod ou du moteur.
- Réutiliser le même mécanisme en outil console, en CI et dans l'Inspector.

## Inconvénients et risques

| Risque ou coût | Limite ou mesure proposée |
| --- | --- |
| Simulation trompeuse | Afficher les fonctions simulées et les capacités absentes ; ne pas transformer un cas non exécutable en test réussi. |
| Effets hôtes dangereux | Ne fournir aucun objet du jeu par défaut ; isoler les simulations ; traiter une extension native future comme du code de confiance explicitement installé. |
| Entrées ou budgets excessifs | Borner la lecture et la reconstruction du contexte avant l'exécution, refuser les budgets supérieurs aux plafonds du runner et borner les rapports. Les budgets VM ne suffisent pas à protéger ces étapes. |
| Mémoire du processus ou [callback](../NOMENCLATURE.md#callback) bloquant | Définir une politique mémoire et une limite de temps externe adaptées aux plateformes ciblées. Une interruption donne un état explicite de limite de ressources ou de résultat incomplet, jamais une fausse inspection complète. |
| Comparaison numérique ou [snapshots](../NOMENCLATURE.md#snapshot) partiels | Exiger une politique explicite de tolérance [Float32](../NOMENCLATURE.md#nombres) ; ne pas déduire l'égalité d'un [instantané](../NOMENCLATURE.md#instantane-valeur) [tronqué](../NOMENCLATURE.md#troncature) et borner les assertions. |

## Compatibilité et impact pour les projets consommateurs

Les anciens scripts ne changeraient pas. Un jeu pourrait adopter les fichiers de scénarios progressivement, sans utiliser l'Inspector. Les objets, états externes et extensions sans équivalent disponible seraient marqués non pris en charge. L'outil devrait conserver le format versionné et annoncer ses différences de capacités ; aucune promesse de rejouer fidèlement tout l'état [Godot](../NOMENCLATURE.md#godot-gdscript) n'est proposée.

## Exemples — trois au maximum

### Exemple 1 — Formule de dégâts

Un cas utilise la formule « points de vie maximum × 10 », fournit 50 points de vie maximum et attend un résultat entier de 500. Modifier le multiplicateur en 7 devrait faire échouer l'assertion attendue à 500 et permettre une nouvelle référence à 350.

### Exemple 2 — Branche et fonction simulée

Un cas d'immunité attend zéro et aucun appel simulé d'application de dégâts. Il vérifierait aussi qu'une branche ignorée n'a pas produit cet appel.

### Exemple 3 — Erreur attendue

Un cas volontairement invalide attend un diagnostic de variable inconnue ou de division par zéro, au bon stade. Il ne serait pas classé réussi simplement parce qu'une autre erreur est survenue.

Les trois situations ci-dessus illustrent un comportement futur proposé ; elles ne sont pas des instructions utilisables avec les API actuelles.

## Critères d'acceptation proposés

- Le même scénario à fonctions [déterministes](../NOMENCLATURE.md#noeuds-utilitaires) donne le même résultat typé dans le runner et dans un test consommateur utilisant la même version de Core.
- Un cas réinitialise ses [variables locales](../NOMENCLATURE.md#variables) et ses [collections](../NOMENCLATURE.md#collections) simulées avant le suivant.
- Un callback absent, un objet non représentable ou une version incompatible produit un état explicite, jamais une réussite silencieuse.
- Un scénario dépassant les plafonds d'entrée, de contexte ou de budget est refusé avant l'exécution. La collecte et les rapports respectent aussi leurs limites ; une interruption pour ressources ne devient jamais un succès.
- Un délai externe dépassé produit un rapport incomplet ; aucun effet d'un vrai jeu n'est provoqué par les cas du périmètre initial.
- La ligne de commande distingue les erreurs d'usage des tests échoués et des cas incomplets, avec un code de sortie documenté.
- L'interface future et la CI consomment les mêmes rapports, sans réimplémenter l'exécution en JavaScript.

## Dépendances et étapes

Un runner autonome peut précéder F01 ; le [profil de projet](../NOMENCLATURE.md#profil-projet) serait une commodité d'édition, pas une dépendance d'exécution. F06 améliorerait ensuite les contrôles des fonctions simulées. F04 pourrait enrichir les assertions de consommation. Charge relative : élevée, principalement pour la frontière du processus, les formats, la distribution et la fidélité des simulations.

Ces pistes ne constituent pas un calendrier ni une estimation de charge chiffrée. Un prototype et des usages réels sont nécessaires avant de choisir un périmètre définitif.

## Questions à trancher avant implémentation

- Quel sous-ensemble de valeurs et d'assertions suffit à une première suite réelle de mods ?
- Quel mode de distribution du runner doit préserver le lancement portable actuel de l'Inspector ?
- Quels plafonds d'entrée, de contexte, de rapports et de mémoire du processus faut-il imposer sur chaque plateforme prise en charge ?
- Les jeux consommateurs veulent-ils seulement des simulations déclaratives, ou aussi un [adaptateur](../NOMENCLATURE.md#facade) natif de tests installé séparément ?
