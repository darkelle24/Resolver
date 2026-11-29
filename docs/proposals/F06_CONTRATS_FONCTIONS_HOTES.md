# F06 — Contrats typés pour les fonctions hôtes

[Proposition OpenSpec](../../openspec/changes/f06-contrats-fonctions-hotes/proposal.md)

[Nomenclature des termes](<../NOMENCLATURE.md>)

**Statut : proposition, non implémentée et non engagée.** Date : 29 novembre 2026.

[Sommaire des propositions](README.md) · [Documentation de l'existant](../README.md)

## Résumé

Permettre aux fonctions enregistrées par le jeu de décrire leurs arguments, leur résultat et leur documentation. Le validateur, les outils de test et l'éditeur pourraient alors détecter davantage d'erreurs avant l'[invocation](../NOMENCLATURE.md#invocation) d'un callback.

## Situation actuelle vérifiée

[RegisterFunction](../NOMENCLATURE.md#register-function) enregistre aujourd'hui un nom et un callback. La validation du [nœud](../NOMENCLATURE.md#noeud) call ne dispose pas d'un [contrat](../NOMENCLATURE.md#api) statique des arguments de chaque fonction hôte et ses résultats opaques restent any. Les nœuds documentés enregistrés par [RegisterNode](../NOMENCLATURE.md#register-node) possèdent déjà des contrats d'[entrées](../NOMENCLATURE.md#entrees-parametres) et de sortie. Les fonctions nommées sont choisies à chaque Execute, tandis qu'un callback de nœud est lié au script compilé.

- [RegisterFunction et Execute](../../src/central/runtime/VmEngine.cs).
- [Contrat actuel du validateur](../STATIC_VALIDATION.md).
- [Nœuds déjà documentés](../EXTENSIONS.md).
- [Liaison des callbacks](../RUNTIME.md#deux-types-de-callbacks).

## Pourquoi l'envisager et ce qu'elle apporterait

Cette fonction aiderait lorsque le jeu expose beaucoup de fonctions hôtes et que les erreurs d'arité ou de type arrivent trop tard. Elle donnerait aux auteurs de [mods](../NOMENCLATURE.md#mod) une documentation disponible depuis les outils. Pour quelques fonctions qui sont en réalité des opérations structurées, RegisterNode peut déjà répondre au besoin et doit être préféré à une API supplémentaire sans usage réel.

## Possibilités et alternatives

| Option | Avantage | Inconvénient | Position proposée |
| --- | --- | --- | --- |
| Conserver les callbacks non typés | Aucune [migration](../NOMENCLATURE.md#migration) et une API d'enregistrement minimale. | Les erreurs d'arguments restent souvent [runtime](../NOMENCLATURE.md#vm) et le résultat reste opaque au validateur. | Mode historique à conserver pour les intégrations existantes. |
| Utiliser exclusivement des nœuds documentés | Contrats et [catalogue](../NOMENCLATURE.md#catalogue) déjà disponibles pour des opérations structurées. | Peut demander de transformer un ensemble existant d'appels nommés. | Alternative suffisante pour un jeu encore peu dépendant de call. |
| Ajouter un contrat facultatif aux fonctions nommées | Meilleure validation et documentation sans abandonner call. | Nouveaux contrats, versionnement et remplacement dynamique à gérer. | Option privilégiée si un usage important des fonctions nommées est confirmé. |

Ces positions sont des recommandations de cette fiche, pas des décisions déjà prises par le mainteneur.

## Périmètre d'une première version

- Décrire arité, ordre, nom et types des arguments, type de résultat et documentation pour les fonctions qui choisissent ce nouveau contrat.
- Conserver les fonctions historiques non typées et signaler leur niveau de vérification, sans leur inventer une signature.
- Analyser les appels avec les mêmes règles prudentes d'[unions](../NOMENCLATURE.md#inference) et de any que les contrats existants ; une validation réussie reste partielle.
- Capturer ensemble le callback et son contrat au début d'une invocation pour éviter les mélanges pendant un remplacement.
- Vérifier les arguments avant d'appeler la fonction et le résultat après son retour, avec [diagnostics](../NOMENCLATURE.md#diagnostic) localisés.
- Exporter un catalogue de fonctions et une identité de contrats distincts du [registre](../NOMENCLATURE.md#registre) actuel des nœuds ; définir le format avant de nommer une nouvelle API.

## Fonctionnement envisagé

Le jeu pourrait enregistrer une fonction et son contrat optionnel. Une nouvelle [préparation](../NOMENCLATURE.md#preparation) analyserait les appels contre les contrats disponibles, dont l'identité serait conservée comme preuve de cette analyse. Lors d'Execute, la résolution dynamique resterait celle d'aujourd'hui : les fonctions de l'invocation seraient prises dans l'enregistrement courant. Les arguments seraient donc contrôlés avant l'appel selon le contrat capturé pour cette invocation, même pour un ancien handle ; le résultat serait contrôlé après le callback.

Le comportement décrit ici est une cible à concevoir et à valider ; aucun nom d'API, format nouveau ou résultat de performance n'est garanti par cette proposition.

## Avantages

- Détecter plus tôt les appels à une fonction avec une arité ou des types certainement incompatibles.
- Partager une documentation exploitable par F01 et par les simulations de F02.
- Rendre les remplacements de fonctions plus explicables sans modifier silencieusement la sémantique historique de call.

## Inconvénients et risques

| Risque ou coût | Limite ou mesure proposée |
| --- | --- |
| Ancienne préparation et fonction remplacée | Une validation passée n'autorise pas à ignorer le contrat courant : associer callback et contrat atomiquement par invocation et contrôler les arguments avant l'appel. |
| Validation trop prometteuse | Garder any et les unions partiellement connues comme incertitudes ; les valeurs et objets réels restent du ressort de l'exécution. |
| Résultat invalide après effet hôte | Retourner un diagnostic sans prétendre annuler les mutations déjà réalisées ; ne pas relancer le callback pour obtenir une autre valeur. |
| Déclarations trompeuses et optimisation dangereuse | Une déclaration d'absence d'effet serait seulement une promesse de l'hôte ; ne pas mémoriser ni éliminer des appels sur cette seule base dans la première version. |

## Compatibilité et impact pour les projets consommateurs

L'ajout serait facultatif et l'enregistrement actuel resterait disponible. Les fonctions sans contrat conserveraient leur comportement. Adopter un contrat pourrait révéler des usages jusque-là acceptés par le callback ; les diagnostics et la procédure de migration devraient être documentés. Une identité de contrat ne décrit pas le code natif et ne garantit pas son [déterminisme](../NOMENCLATURE.md#noeuds-utilitaires) ou sa sûreté.

## Exemples — trois au maximum

### Exemple 1 — Nombre d'arguments incorrect

Une fonction de soin déclarerait cible puis quantité. Un script qui ne fournit que la cible pourrait être rejeté à la validation, si l'appel et la signature sont suffisamment connus.

### Exemple 2 — Fonction remplacée pendant le développement

Un ancien script serait invoqué après changement du contrat de sa fonction. Le contrôle runtime refuserait des arguments incompatibles avant le callback, au lieu de se fier à l'ancienne préparation.

### Exemple 3 — Résultat de type inattendu

Un callback annoncé comme entier retourne une chaîne. Le résultat serait rejeté avec une erreur rattachée à call, tout en indiquant que les éventuels effets produits avant le retour ne sont pas annulés.

Les trois situations ci-dessus illustrent un comportement futur proposé ; elles ne sont pas des instructions utilisables avec les API actuelles.

## Critères d'acceptation proposés

- Les fonctions non typées continuent à fonctionner comme auparavant, sans fausse garantie de vérification statique.
- Une arité invalide ou des types certainement incompatibles sont signalés avant le callback lorsque le contrat s'applique.
- Une invocation ne mélange pas le callback d'une révision et la signature d'une autre.
- Un ancien handle reste compatible avec la résolution dynamique actuelle ; il n'est pas transformé silencieusement en liaison fixe.
- Une erreur de résultat conserve la position de l'appel et ne réexécute jamais le callback.
- Le contrat et ses incertitudes apparaissent dans le catalogue proposé et les diagnostics, sans réutiliser [registry_hash](../NOMENCLATURE.md#versions-registre) comme [empreinte](../NOMENCLATURE.md#empreinte) du code natif.

## Dépendances et étapes

Cette piste est autonome côté cœur et [façade](../NOMENCLATURE.md#facade) Godot. F01 et F02 en consommeraient ensuite les métadonnées. Elle n'est pas un prérequis aux premières versions de ces deux pistes. Charge relative : élevée, car elle touche validation, invocation, erreurs, export et compatibilité des remplacements de fonctions.

Ces pistes ne constituent pas un calendrier ni une estimation de charge chiffrée. Un prototype et des usages réels sont nécessaires avant de choisir un périmètre définitif.

## Questions à trancher avant implémentation

- Le besoin justifie-t-il un contrat de fonction distinct plutôt que convertir les opérations importantes en nœuds documentés ?
- Les arguments facultatifs et [variadiques](../NOMENCLATURE.md#variadique) sont-ils nécessaires dès la première version ou peuvent-ils attendre ?
- Quelle empreinte de signatures permet de repérer une analyse périmée sans prétendre identifier l'implémentation native ?
