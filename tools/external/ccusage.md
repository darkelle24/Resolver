# ccusage

ccusage 20.1.2 lit les données de consommation des assistants locaux et regroupe les tokens et coûts estimés par jour, semaine, mois ou session. L’installateur demande Node.js 22.22 ou plus récent et npm. [Documentation ccusage](https://ccusage.com/guide/)

```text
python tools/external/install_ccusage.py
python tools/external/install_ccusage.py codex daily --last 7
python tools/external/install_ccusage.py codex monthly --json
```

Le script lance ccusage depuis la racine de Resolver. La [configuration du dépôt](../../.ccusage/ccusage.json) utilise le catalogue de prix embarqué par défaut. `--no-offline` demande un catalogue actualisé. Les coûts sont des estimations calculées à partir des événements disponibles.

Le rapport Codex couvre les sessions accessibles au profil local de l’utilisateur. Dans cette version, `codex daily` ne filtre pas par dépôt. Les journaux et rapports ne sont pas des entrées du build Spek et ne font pas partie de son site.
