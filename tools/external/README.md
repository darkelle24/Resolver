# Outils externes de Resolver

Les installateurs utilisent les fichiers du dépôt courant et placent leurs dépendances et résultats dans `artifacts/`. Ils peuvent être lancés depuis un autre répertoire avec le chemin du script. Utiliser Python 3.12 sur Windows ou Linux. Sur Linux, remplacer `python` par `python3` si c’est le nom de la commande disponible.

Si Python est géré par uv, lancer par exemple `uv run --no-project --python 3.12 tools/external/install_ccusage.py` depuis la racine.

| Outil | Rôle | Installation dans le projet |
| --- | --- | --- |
| [ccusage](ccusage.md) | Rapports de consommation et de coûts estimés des assistants | [install_ccusage.py](install_ccusage.py) |
| [Spek](spek.md) | Site statique des spécifications et propositions OpenSpec | [install_spek.py](install_spek.py) |
| [OpenSpec](openspec.md) | Validation des contrats et workflow des changements | [install_openspec.py](install_openspec.py) |
| [Graphify](graphify.md) | Navigation dans le graphe de connaissances du dépôt | [install_graphify.py](install_graphify.py) |
| [RTK](rtk.md) | Réduction de la taille des sorties de commandes pour les assistants | [install_rtk.py](install_rtk.py) |

Git, Node.js et npm servent aux outils JavaScript. Graphify utilise uv pour installer son paquet Python dans un environnement isolé. Chaque fiche indique la version vérifiée et la commande de démarrage.
