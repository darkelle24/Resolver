# Maintenance de la documentation et du changelog

## Contrat à chaque commit

Les agents doivent suivre [AGENTS.md](../AGENTS.md) avant chaque commit. Ce fichier définit une procédure de travail ; il n'installe pas de hook Git et ne garantit pas qu'un commit manuel la respecte.

1. Déterminer ce que le changement implique pour un projet qui utilise Resolver : API, JSON accepté, résultat, erreurs, limites, prérequis, packaging ou outils.
2. Mettre à jour [CHANGELOG.md](../CHANGELOG.md), sous **Non publié**, dans le même commit. Décrire le comportement visible et l'action attendue du consommateur. Regrouper les détails d'un même changement plutôt que recopier chaque commit.
3. Relire et actualiser les guides concernés à l'aide de la matrice ci-dessous. Corriger les exemples et les nuances au même moment que le code. Mettre à jour l'index si un document apparaît, change de nom ou disparaît.
4. Ajouter une ligne au journal ci-dessous : sujet du lot, documents contrôlés, résultat et vérifications. Le commit Git associera cette ligne au changement ; ne pas essayer d'inscrire son propre SHA avant qu'il existe.
5. Régénérer les artefacts concernés, effectuer les contrôles adaptés et inspecter le diff. Toute limite de validation doit être explicite dans le compte rendu du commit ou de la PR.

Un changement purement interne doit être indiqué comme **Maintenance — aucune action requise pour les projets consommateurs** dans le changelog. Il exige quand même la revue des documents applicables et une ligne dans le journal ; les guides de comportement ne doivent pas recevoir de modifications artificielles s'ils sont déjà exacts.

## Documents à vérifier selon le changement

| Changement | Documents à relire et mettre à jour si nécessaire |
| --- | --- |
| API publique, façade C#/GDScript, préparation | `INTEGRATION.md`, `RUNTIME.md`, `ARCHITECTURE.md` |
| Syntaxe, opération, types, variables locales | `LANGUAGE.md`, `EXTENSIONS.md`, `STATIC_VALIDATION.md` |
| Validation, inférence, schémas | `INTEGRATION.md`, `STATIC_VALIDATION.md`, `DIAGNOSTICS.md` |
| Cache, callbacks, budgets, références | `RUNTIME.md`, `EXTENSIONS.md`, `SECURITY.md` |
| Erreurs, traces, provenance, exports | `DIAGNOSTICS.md`, `EVENT_INSPECTION.md` |
| Inspector, édition, comparaison, fichiers | `EVENT_INSPECTION.md`, `../tools/trace-viewer/README.md` |
| Pouvoirs des objets hôtes, conversions | `SECURITY.md`, `RUNTIME.md`, `INTEGRATION.md` |
| Paquets, SDK, versions, scripts MSBuild | `DISTRIBUTION.md`, `CONTRIBUTING.md`, `ARCHITECTURE.md` |
| Documentation ou organisation du dépôt seule | `README.md`, `../README.md`, `MAINTENANCE.md`, index et liens concernés |

Dans ce tableau, les chemins sans préfixe désignent des documents du dossier `docs/`. `CHANGELOG.md` à la racine et le présent journal sont contrôlés dans tous les cas.

## Écrire une entrée utile au consommateur

Employer selon le besoin : **Ajouts**, **Changements**, **Corrections**, **Compatibilité et migration**, **Documentation**, **Maintenance**. N'ajouter que les catégories utiles au lot. Exemple de forme : « `set_local` et `get_local` permettent de partager un résultat dans une invocation ; les locales sont remises à zéro au prochain `Execute`. Aucun ajout au schéma de contexte n'est requis. »

Décrire explicitement les ruptures : ancien comportement, nouveau comportement, projets concernés et adaptation nécessaire. Distinguer une API disponible dans les sources d'un paquet effectivement publié. Ne pas inventer de version, de date de sortie ou d'état de publication. `Directory.Build.props` fournit une version de développement, pas une preuve de publication.

Lors d'une vraie sortie, déplacer les éléments publiés de **Non publié** vers une section portant la version et la date vérifiées, conserver l'historique et préparer une nouvelle section **Non publié**. Un commit documentaire ne déclenche pas une sortie et ne change pas automatiquement la version du paquet.

## Artefacts et preuves

Le [guide de contribution](CONTRIBUTING.md) indique comment exporter le catalogue et les exemples. Un changement de définition de nœud peut modifier l'empreinte du registre dans les exemples, même si leurs résultats sont identiques. Les limites chiffrées et le nombre de nœuds des tests doivent rester alignés.

Après modification du code, lancer `graphify update .` conformément à `AGENTS.md` et inclure les fichiers partagés actualisés. Les caches et mémoires de session restent ignorés. Les rapports EGM vont dans `docs/reviews/`, avec un nom spécifique et une entrée dans son index. Les rapports anciens sont des archives : ne pas réécrire leurs constats pour les faire ressembler à un nouveau contrôle.

## Journal des vérifications documentaires

Une ligne est préparée avec chaque lot destiné à un commit. Elle décrit les documents réellement relus et les contrôles réellement effectués ; elle ne constitue pas une preuve qu'un commit a déjà été créé.

| Date | Sujet du lot | Documents contrôlés | Résultat et vérification |
| --- | --- | --- | --- |
| 2026-11-28 | Organisation des guides et création du changelog consommateur | README, guides `docs/`, contrats de validation et d'inspection, AGENTS | 3 relectures EGM terminées et corrections vérifiées ; exemple C# exécuté (`500` et inspection valide), liens et ancres contrôlés. [Preuves et limites](reviews/2026-11-28_DOCUMENTATION_CHANGELOG_REVIEW.md). |
| 2026-11-29 | Fiches de grandes fonctionnalités envisagées | Six fiches `docs/proposals/`, leur index, README et changelog | Trois relectures EGM terminées ; un Major et deux Nits corrigés puis relus. Propositions séparées du comportement livré, trois exemples par fiche, structure et liens contrôlés. [Preuves et limites](reviews/2026-11-29_MAJOR_FEATURE_PROPOSALS_REVIEW.md). |
| 2026-11-29 | Nœuds utilitaires et trois propositions complémentaires | Fiches F07 à F10, index des propositions, changelog | Trois relectures EGM terminées ; un Nit sur la stabilité des plans corrigé et relu. Structure, statuts et trois exemples par fiche vérifiés ; liens contrôlés. [Preuves et limites](reviews/2026-11-29_NODES_LINT_EFFECTS_MIGRATION_REVIEW.md). |
