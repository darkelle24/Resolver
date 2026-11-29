# RTK

RTK (Rust Token Killer) condense la sortie de commandes de développement comme `git status` et `git diff`. L’installateur utilise Python 3.12 et télécharge l’édition libre (Apache-2.0) de RTK 1.2.1 au premier lancement. Il vérifie le SHA-256 de l’archive et installe l’exécutable et sa licence dans `artifacts/rtk/1.2.1/`. Les archives sont disponibles pour Windows x64 et Linux x64 ou ARM64.

```text
python tools/external/install_rtk.py
python tools/external/install_rtk.py git status
python tools/external/install_rtk.py git diff --stat
```

L’installateur exécute RTK depuis la racine de Resolver. Les commandes filtrées utilisent les outils du `PATH`, comme Git. Le filtrage s’applique aux commandes passées explicitement à RTK. [Version officielle](https://github.com/rtk-ai/rtk/releases/tag/v1.2.1)
