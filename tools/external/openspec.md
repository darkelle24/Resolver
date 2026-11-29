# OpenSpec

L’installateur utilise npm et Node.js 22.12 ou plus récent pour installer OpenSpec 2.0.0 dans `artifacts/openspec/`. Il initialise la configuration et les workflows Codex si l’un de leurs points d’entrée manque. Les commandes suivantes utilisent ensuite les fichiers OpenSpec du dépôt.

```text
python tools/external/install_openspec.py
python tools/external/install_openspec.py list
python tools/external/install_openspec.py validate --all --strict --no-interactive
```

[Workflow et contrats de Resolver](../../openspec/README.md) · [Installation officielle](https://github.com/Fission-AI/OpenSpec/blob/v2.0.0/docs/installation.md)
