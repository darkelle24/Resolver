# Graphify

L’installateur utilise uv et Python 3.11.5 à 3.14. Il place `graphifyy` 0.9.123 dans `artifacts/graphify/`. Resolver possède déjà une compétence Graphify et un graphe partagé dans `graphify-out/`.

```text
python tools/external/install_graphify.py
python tools/external/install_graphify.py query "VmEngine et compilation de fragments"
python tools/external/install_graphify.py update .
```

La requête lit le graphe existant depuis la racine du projet. La dernière commande actualise ses sorties AST après une modification de code. [Instructions du dépôt](../../AGENTS.md#graphify) · [Source de Graphify](https://github.com/Graphify-Labs/graphify)
