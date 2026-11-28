# Sécurité et pouvoirs des scripts

[Sommaire](README.md) · [Budgets de la VM](RUNTIME.md#budgets-par-défaut) · [Extensions hôtes](EXTENSIONS.md)

## Contrat du cœur et adaptateur choisi par le jeu

Le cœur délègue les opérations sur objets à `IVmHostObjects`. Un adaptateur personnalisé définit ses propres règles d'autorisation ; la VM n'impose pas automatiquement le registre des méthodes Godot à cette implémentation.

Avec l'adaptateur Godot fourni, `object_call` est filtré par `ExposedMethodRegistry`. Ce registre est global au processus : autorisations et exclusions affectent toutes les instances qui l'utilisent. Les exclusions sont prioritaires dans la hiérarchie des types.

Les propriétés de cet adaptateur suivent un autre contrat : `object_get` et `object_set` acceptent les propriétés présentes dans `GetPropertyList`, sans liste d'autorisation dédiée. Une propriété peut retourner une référence utilisable comme nouvelle cible. Injecter un objet brut du jeu accorde donc des capacités qui dépassent la seule liste de méthodes.

L'interface hôte comporte aussi `Free`, et un opcode de bas niveau peut l'appeler. Cela ne signifie pas qu'un nœud JSON `object_free` est disponible : il n'est pas enregistré dans le catalogue intégré actuel. Une extension ou un programme assemblé qui donne accès à cette capacité doit la contrôler explicitement.

## Limites et code de confiance

Les callbacks et compilateurs natifs sont du code de confiance. `MaxInstructions` compte les instructions VM et ne peut pas interrompre un callback bloquant. Les accès Godot doivent respecter les threads autorisés par le moteur.

La compilation limite le texte JSON à 16 MiB, sa profondeur à 128 et le nombre d'opérations à 100 000. Ces plafonds sont distincts des budgets d'exécution. Les limites de collections, de chaînes et d'allocation ne constituent pas une limite globale sur les valeurs et allocations internes du jeu.

## Règle pour le projet consommateur

Choisir explicitement les objets, propriétés et fonctions accessibles. Fournir des façades ou un adaptateur `IVmHostObjects` restreint quand un mod ne doit pas disposer des capacités d'un objet brut du jeu. Le registre des méthodes Godot seul ne constitue pas un confinement complet et les budgets VM ne fournissent pas une isolation de processus.

Une validation statique réussie ne prouve pas qu'un script est sans effet de bord. Une erreur d'exécution ne revient pas sur les effets déjà produits par un callback, une propriété hôte ou une référence de collection partagée ; le jeu doit fournir une transaction s'il a besoin de cette garantie. L'Inspector affiche les exports et édite des fichiers, mais n'exécute pas les scripts importés.

Sources : [interface hôte](../src/central/runtime/VmContracts.cs), [registre global des méthodes](../src/central/security/ExposedMethodRegistry.cs), [adaptateur Godot](../src/godot/GodotHostObjects.cs), [catalogue JSON intégré](node_catalog.json), [exécution de la VM](../src/central/runtime/VM.cs).
