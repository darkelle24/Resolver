# Spek

Spek affiche les spécifications, les changements et l’avancement des tâches OpenSpec. L’installateur utilise Git, Node.js 22.22 ou plus récent et npm. Il vérifie la révision de Spek v1.21.0 et installe le CLI OpenSpec local nécessaire à l’ordre des artefacts. [Source de Spek](https://github.com/spekhq/spek/releases/tag/v1.21.0)

```text
python tools/external/install_spek.py
python -m http.server 8000 --bind 127.0.0.1 --directory artifacts/spek/site
```

Le premier appel produit `artifacts/spek/site/index.html`. Le serveur local permet de consulter la page sur [localhost](http://127.0.0.1:8000/). Relancer le script après modification d’un contrat pour actualiser cet instantané.

## Publication GitHub Pages

Le [workflow Spek](../../.github/workflows/spek-pages.yml) génère le même site sous Linux et publie son dossier de sortie via GitHub Actions. Il se lance quand une modification des sources OpenSpec ou du générateur arrive sur `main`. Il peut aussi être lancé à la demande. [Exécutions GitHub Actions](https://github.com/darkelle24/Resolver/actions/workflows/spek-pages.yml)

GitHub Pages utilise **GitHub Actions** comme source dans **Settings → Pages**. Le site contient les spécifications et propositions du dépôt. Le builder reçoit les fichiers de la révision publiée et le dossier du site est le seul artefact déployé. [Site Resolver](https://darkelle24.github.io/Resolver/)

Les liens vers les fichiers du dépôt pointent vers la révision qui a produit le site. Les aperçus générés localement ouvrent les fichiers de la branche `main` sur GitHub.
