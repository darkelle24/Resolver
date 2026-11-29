# Sécurité et pouvoirs des scripts

[Nomenclature des termes](<NOMENCLATURE.md>)

[Sommaire](README.md) · [Budgets de la VM](RUNTIME.md#budgets-par-défaut) · [Extensions hôtes](EXTENSIONS.md)

## Contrat du cœur et adaptateur choisi par le jeu

Le cœur délègue les opérations sur objets à `IVmHostObjects`. Un [adaptateur](NOMENCLATURE.md#facade) personnalisé définit ses propres règles d'autorisation ; la [VM](NOMENCLATURE.md#vm) n'impose pas automatiquement le [registre](NOMENCLATURE.md#exposed-method-registry) des méthodes [Godot](NOMENCLATURE.md#godot-gdscript) à cette implémentation.

Avec l'adaptateur Godot fourni, `object_call` est filtré par `ExposedMethodRegistry`. Ce registre est global au processus : autorisations et exclusions affectent toutes les instances qui l'utilisent. Les exclusions sont prioritaires dans la hiérarchie des types.

Les propriétés de cet adaptateur suivent un autre [contrat](NOMENCLATURE.md#api) : `object_get` et `object_set` acceptent les propriétés présentes dans `GetPropertyList`, sans liste d'autorisation dédiée. Une propriété peut retourner une référence utilisable comme nouvelle cible. Injecter un objet brut du jeu accorde donc des [capacités](NOMENCLATURE.md#capacite) qui dépassent la seule liste de méthodes.

L'interface hôte comporte aussi `Free`, et un [opcode](NOMENCLATURE.md#bytecode) de bas niveau peut l'appeler. Cela ne signifie pas qu'un [nœud](NOMENCLATURE.md#noeud) [JSON](NOMENCLATURE.md#json) `object_free` est disponible : il n'est pas enregistré dans le [catalogue](NOMENCLATURE.md#catalogue) intégré actuel. Une extension ou un programme assemblé qui donne accès à cette capacité doit la contrôler explicitement.

## Limites et code de confiance

Les [callbacks](NOMENCLATURE.md#callback) et compilateurs natifs sont du code de confiance. [`MaxInstructions`](NOMENCLATURE.md#budgets) compte les instructions VM et ne peut pas interrompre un callback bloquant. Les accès Godot doivent respecter les [threads](NOMENCLATURE.md#concurrence) autorisés par le moteur.

La [compilation](NOMENCLATURE.md#compilation) limite le texte JSON à 16 [MiB](NOMENCLATURE.md#mib), sa profondeur à 128 et le nombre d'opérations à 100 000. Ces plafonds sont distincts des budgets d'exécution. Les limites de [collections](NOMENCLATURE.md#collections), de chaînes et d'[allocation](NOMENCLATURE.md#allocation) ne constituent pas une limite globale sur les valeurs et allocations internes du jeu.

## Règle pour le projet consommateur

Choisir explicitement les objets, propriétés et fonctions accessibles. Fournir des façades ou un adaptateur `IVmHostObjects` restreint quand un [mod](NOMENCLATURE.md#mod) ne doit pas disposer des capacités d'un objet brut du jeu. Le registre des méthodes Godot seul ne constitue pas un confinement complet et les budgets VM ne fournissent pas une isolation de processus.

Une [validation statique](NOMENCLATURE.md#validation) réussie ne prouve pas qu'un script est sans effet de bord. Une erreur d'exécution ne revient pas sur les effets déjà produits par un callback, une propriété hôte ou une référence de collection partagée ; le jeu doit fournir une transaction s'il a besoin de cette garantie. L'[Inspector](NOMENCLATURE.md#inspector) affiche les exports et édite des fichiers, mais n'exécute pas les scripts importés.

Sources : [interface hôte](../src/central/runtime/VmContracts.cs), [registre global des méthodes](../src/central/security/ExposedMethodRegistry.cs), [adaptateur Godot](../src/godot/GodotHostObjects.cs), [catalogue JSON intégré](node_catalog.json), [exécution de la VM](../src/central/runtime/VM.cs).

## Dossier d'échange de l'Inspector

Activer l'[échange local](EVENT_INSPECTION.md#receive-an-inspection-from-the-game)
uniquement dans un environnement de développement et utiliser un dossier
`user://` local réservé au compte de développement. Les permissions du dossier
déterminent qui peut lire ou modifier les données d'inspection. La sélection
explicite autorise la lecture du fichier de capture attendu. Le nom de session
sert à distinguer les captures, sans authentifier le processus qui les écrit.
Le contenu réutilise l'export du chargeur d'exemple, avec le fragment, ses
métadonnées et les données d'exécution, sans filtrage supplémentaire.
Le [suivi en direct](EVENT_INSPECTION.md#follow-a-live-inspection-session) utilise les mêmes contrôles et conserve un seul fichier de capture. Le jeu doit fermer sa session pour retirer ce fichier du dossier.
