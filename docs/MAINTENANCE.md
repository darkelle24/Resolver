# Maintenance de la documentation et du changelog

[Nomenclature des termes](<NOMENCLATURE.md>)

## Contrat à chaque commit

Les agents doivent suivre [AGENTS.md](../AGENTS.md) avant chaque commit. Ce fichier définit une procédure de travail ; il n'installe pas de hook Git et ne garantit pas qu'un commit manuel la respecte.

1. Déterminer ce que le changement implique pour un projet qui utilise [Resolver](NOMENCLATURE.md#resolver) : [API](NOMENCLATURE.md#api), [JSON](NOMENCLATURE.md#json) accepté, résultat, erreurs, limites, prérequis, [packaging](NOMENCLATURE.md#build-msbuild) ou outils.
2. Mettre à jour [CHANGELOG.md](../CHANGELOG.md), sous **Non publié**, dans le même commit. Décrire le comportement visible et l'action attendue du consommateur. Regrouper les détails d'un même changement plutôt que recopier chaque commit.
3. Relire et actualiser les guides concernés à l'aide de la matrice ci-dessous. Corriger les exemples et les nuances au même moment que le code. Mettre à jour l'index si un document apparaît, change de nom ou disparaît.
4. Ajouter une ligne au journal ci-dessous : sujet du lot, documents contrôlés, résultat et vérifications. Le commit Git associera cette ligne au changement ; ne pas essayer d'inscrire son propre SHA avant qu'il existe.
5. Régénérer les [artefacts](NOMENCLATURE.md#artefact) concernés, effectuer les contrôles adaptés et inspecter le diff. Toute limite de validation doit être explicite dans le compte rendu du commit ou de la PR.

Un changement purement interne doit être indiqué comme **Maintenance — aucune action requise pour les projets consommateurs** dans le changelog. Il exige quand même la revue des documents applicables et une ligne dans le journal ; les guides de comportement ne doivent pas recevoir de modifications artificielles s'ils sont déjà exacts.

## Documents à vérifier selon le changement

| Changement | Documents à relire et mettre à jour si nécessaire |
| --- | --- |
| API publique, [façade](NOMENCLATURE.md#facade) C#/GDScript, [préparation](NOMENCLATURE.md#preparation) | `INTEGRATION.md`, `RUNTIME.md`, `ARCHITECTURE.md` |
| Syntaxe, [opération](NOMENCLATURE.md#noeud), types, [variables locales](NOMENCLATURE.md#variables) | `LANGUAGE.md`, `EXTENSIONS.md`, `STATIC_VALIDATION.md` |
| Validation, [inférence](NOMENCLATURE.md#inference), schémas | `INTEGRATION.md`, `STATIC_VALIDATION.md`, `DIAGNOSTICS.md` |
| [Cache](NOMENCLATURE.md#cache), [callbacks](NOMENCLATURE.md#callback), [budgets](NOMENCLATURE.md#budgets), références | `RUNTIME.md`, `EXTENSIONS.md`, `SECURITY.md` |
| Erreurs, [traces](NOMENCLATURE.md#explain), [provenance](NOMENCLATURE.md#provenance), exports | `DIAGNOSTICS.md`, `EVENT_INSPECTION.md` |
| [Resolver Atelier](NOMENCLATURE.md#inspector), édition, comparaison, fichiers | `EVENT_INSPECTION.md`, `../tools/trace-viewer/README.md` |
| Pouvoirs des [objets hôtes](NOMENCLATURE.md#hote), [conversions](NOMENCLATURE.md#conversion) | `SECURITY.md`, `RUNTIME.md`, `INTEGRATION.md` |
| Paquets, [SDK](NOMENCLATURE.md#dotnet-clr), versions, scripts MSBuild | `DISTRIBUTION.md`, `CONTRIBUTING.md`, `ARCHITECTURE.md` |
| Documentation ou organisation du dépôt seule | `README.md`, `../README.md`, `MAINTENANCE.md`, index et liens concernés |
| Exigence ou scénario OpenSpec | [Contrat de capacité](../openspec/README.md#contrats-présents-dans-les-sources), `ARCHITECTURE.md` et guides de la ligne applicable |
| Installateur ou publication des spécifications | [Fiches des outils externes](../tools/external/README.md), guide OpenSpec, index, workflow Spek et changelog |

Dans ce tableau, les chemins sans préfixe désignent des documents du dossier `docs/`. `CHANGELOG.md` à la racine et le présent journal sont contrôlés dans tous les cas.

Lorsqu’un terme technique ou un nom d’API apparaît dans un guide, vérifier sa définition dans la [nomenclature](NOMENCLATURE.md) et relier sa première occurrence utile à l’ancre correspondante. Conserver les noms de code et les exemples exécutables ; ne pas réécrire les rapports archivés pour ajouter ces liens.

## Écrire une entrée utile au consommateur

Employer selon le besoin : **Ajouts**, **Changements**, **Corrections**, **[Compatibilité](NOMENCLATURE.md#migration) et migration**, **Documentation**, **Maintenance**. N'ajouter que les catégories utiles au lot. Exemple de forme : « `set_local` et `get_local` permettent de partager un résultat dans une [invocation](NOMENCLATURE.md#invocation) ; les locales sont remises à zéro au prochain `Execute`. Aucun ajout au [schéma de contexte](NOMENCLATURE.md#schema) n'est requis. »

Décrire explicitement les ruptures : ancien comportement, nouveau comportement, projets concernés et adaptation nécessaire. Distinguer une API disponible dans les sources d'un paquet effectivement publié. Ne pas inventer de version, de date de sortie ou d'état de publication. `Directory.Build.props` fournit une version de développement, pas une preuve de publication.

Lors d'une vraie sortie, déplacer les éléments publiés de **Non publié** vers une section portant la version et la date vérifiées, conserver l'historique et préparer une nouvelle section **Non publié**. Un commit documentaire ne déclenche pas une sortie et ne change pas automatiquement la version du paquet.

## Artefacts et preuves

Le [guide de contribution](CONTRIBUTING.md) indique comment exporter le [catalogue](NOMENCLATURE.md#catalogue) et les exemples. Un changement de définition de nœud peut modifier l'[empreinte](NOMENCLATURE.md#empreinte) du [registre](NOMENCLATURE.md#registre) dans les exemples, même si leurs résultats sont identiques. Les limites chiffrées et le nombre de nœuds des tests doivent rester alignés.

Après modification du code, lancer `graphify update .` conformément à `AGENTS.md` et inclure les fichiers partagés actualisés. Les caches et mémoires de session restent ignorés. Les rapports [EGM](NOMENCLATURE.md#egm) vont dans `docs/reviews/`, avec un nom spécifique et une entrée dans son index. Les rapports anciens sont des archives : ne pas réécrire leurs constats pour les faire ressembler à un nouveau contrôle.

## Journal des vérifications documentaires

Une ligne est préparée avec chaque lot destiné à un commit. Elle décrit les documents réellement relus et les contrôles réellement effectués ; elle ne constitue pas une preuve qu'un commit a déjà été créé.

| Date | Sujet du lot | Documents contrôlés | Résultat et vérification |
| --- | --- | --- | --- |
| 2026-11-28 | Organisation des guides et création du changelog consommateur | README, guides `docs/`, contrats de validation et d'[inspection](NOMENCLATURE.md#inspection), AGENTS | 3 relectures EGM terminées et corrections vérifiées ; exemple [C#](NOMENCLATURE.md#csharp-lua) exécuté (`500` et inspection valide), liens et ancres contrôlés. [Preuves et limites](reviews/2026-11-28_DOCUMENTATION_CHANGELOG_REVIEW.md). |
| 2026-11-29 | Fiches de grandes fonctionnalités envisagées | Six fiches `docs/proposals/`, leur index, README et changelog | Trois relectures EGM terminées ; un [Major](NOMENCLATURE.md#drift) et deux Nits corrigés puis relus. Propositions séparées du comportement livré, trois exemples par fiche, structure et liens contrôlés. [Preuves et limites](reviews/2026-11-29_MAJOR_FEATURE_PROPOSALS_REVIEW.md). |
| 2026-11-29 | [Nœuds utilitaires](NOMENCLATURE.md#noeuds-utilitaires) et trois propositions complémentaires | Fiches F07 à F10, index des propositions, changelog | Trois relectures EGM terminées ; un Nit sur la stabilité des plans corrigé et relu. Structure, statuts et trois exemples par fiche vérifiés ; liens contrôlés. [Preuves et limites](reviews/2026-11-29_NODES_LINT_EFFECTS_MIGRATION_REVIEW.md). |
| 2026-11-29 | Nomenclature et renvois de vocabulaire | Glossaire, 28 documents courants (guides, contrats, propositions, index), changelog | 92 entrées ; trois relecteurs EGM terminés et constats corrigés puis vérifiés de façon ciblée. Liens et ancres contrôlés, 34 blocs de code comparés à HEAD et inchangés, rapports historiques préservés, `git diff --check` réussi. Aucun build ni test moteur exécuté, documentation seule. [Preuves et limites](reviews/2026-11-29_NOMENCLATURE_REVIEW.md). |
| 2026-11-29 | Nom du glossaire en majuscules | `NOMENCLATURE.md`, README, guides, propositions, index, lien du rapport et changelog | Renommage en `NOMENCLATURE.md` et destinations actualisées ; contenu et ancres conservés. Casse exacte, absence d’anciennes destinations, chemins et ancres du glossaire contrôlés ; `git diff --check` exécuté. |
| 2026-11-29 | F05, réception d'une inspection par dossier | F05, README, guides d'intégration, d'exécution, d'architecture, de sécurité, de diagnostics, d'inspection, de distribution et de contribution, nomenclature et changelog | Trois relectures EGM terminées. 102 tests Inspector, 103 contrôles du cœur, build hors ligne, portable Windows x64, smoke du paquet Godot et import Electron d'un export réel vérifiés. Liens ajoutés, diff et graphe contrôlés. [Preuves et limites](reviews/2026-11-29_F05_INSPECTION_EXCHANGE_REVIEW.md). |
| 2026-11-29 | Propositions F12 à F16 pour l'Atelier | Propositions et index, README, changelog, guide de l'Inspector et contrat d'inspection | Trois maquettes PNG rendues et examinées à 1 320 × 730. Liens et ancres contrôlés, y compris les images des trois variantes. Lot documentaire. |
| 2026-11-29 | F12, explorateur de projet et navigation dans l'Atelier | Guide de l'Inspector, contrat d'inspection, propositions F12 à F16, index et changelog | 105 tests Inspector et 2 contrôles du build de production réussis. Indexation du dépôt Resolver et aperçu du README vérifiés. Parcours Electron vérifiés avec fichiers homonymes, clavier, brouillons, création, enregistrement, inspection, comparaison et fenêtre étroite. Sélection de dossier, aperçu et accès au téléchargement vérifiés avec le bundle navigateur sans pont natif. |
| 2026-11-29 | Adoption d’OpenSpec et refonte de l’architecture documentaire | Architecture, sept contrats OpenSpec, propositions F01 à F16, guides de contribution et d’inspection, index, nomenclature et changelog | Trois relectures EGM terminées. 23 éléments OpenSpec validés strictement. Fusion des 16 changements testée en copie, avec validation des 11 contrats obtenus et des 16 archives. 103 contrôles du cœur, 105 tests Inspector et 2 contrôles du build réussis. Liens et diff vérifiés. [Revue et limites](reviews/2026-11-29_OPENSPEC_ARCHITECTURE_REVIEW.md). |
| 2026-11-29 | Installateurs ccusage, Spek, OpenSpec et Graphify et configuration Pages | Fiches des outils externes, README, guide de contribution, guide OpenSpec, workflow Spek et changelog | Installateurs vérifiés sous Windows. Aide ccusage Codex, 23 validations OpenSpec, requête Graphify, build Spek de 7 spécifications et 16 changements, syntaxe Python/YAML/JSON, liens et diff vérifiés. Graphe AST actualisé. GitHub Pages configuré en mode Actions. [Workflow de publication](https://github.com/darkelle24/Resolver/actions/workflows/spek-pages.yml). |
| 2026-11-29 | Navigation de Spek vers les fichiers du dépôt | Fiche Spek, workflow de publication et changelog | Build Windows et vérification des liens GitHub dans les spécifications, propositions et tâches générées. Graphe AST actualisé et diff contrôlé. |
| 2026-11-29 | Installateur RTK | Fiche et index des outils externes, index documentaire, guide de contribution et changelog | Installation Windows x64, syntaxe Python, commande Git filtrée et réutilisation hors ligne depuis un sous-dossier vérifiées. Archives Linux x64 et ARM64 contrôlées et extraites sous Windows. Archive à empreinte incorrecte rejetée. |
| 2026-11-29 | F04, profilage de la VM et intégration dans l’Inspector local | Fiche F04, contrat OpenSpec, changelog, guides d’exécution, d’intégration, de diagnostics, d’architecture, d’inspection et de Spek | 107 contrôles du cœur, smoke du paquet Godot 4.7.2, 109 tests de l’Inspector, 2 tests du build et 22 validations OpenSpec réussis. Portable Windows généré. Import complet et tronqué, rejet JSON, accès depuis Inspect et Project, liens via l’index du projet et navigateur à 390 px vérifiés. Le build Spek contient uniquement son `index.html` de spécifications. Mesures Release sur Windows, Ryzen 9 7900X et SDK .NET 10.0.301, médianes de sept séries alternées : boucle de 185,16 à 194,13 µs/appel (+4,8 %), branche de 4,90 à 5,73 µs/appel (+16,9 %). |
| 2026-11-29 | Nom Resolver Atelier pour l’application locale | README, changelog, nomenclature, guides d’intégration, de lancement, de contribution et d’inspection, contrat OpenSpec | Titre et marque vérifiés dans Chromium, y compris à 390 px. Deux contrôles du build, sept validations OpenSpec et génération du portable `Resolver-Atelier-0.1.0-Windows-x64.exe` réussis. |
| 2026-11-29 | Suivi en direct des inspections Godot | Contrat de réception OpenSpec, guides d’intégration, d’inspection et de sécurité, architecture, guide de Resolver Atelier et changelog | 112 tests de l’atelier, deux contrôles du build, 22 validations OpenSpec et smoke du paquet Godot 4.7.2 réussis. Deux publications successives vérifiées dans Godot. Mise à jour, pause, reprise, capture invalide et fin de session vérifiées via le pont Electron. Portable Windows reconstruit. |
| 2026-11-29 | Revue finale F04 et suivi en direct | Contrats OpenSpec, guides d’exécution, d’intégration, d’inspection et de sécurité, architecture, guide de Resolver Atelier et changelog | Trois lectures EGM et une relecture ciblée terminées. 108 contrôles .NET, 114 tests de l’atelier, deux contrôles du build, 22 validations OpenSpec, smoke Godot 4.7.2 et catalogue régénéré vérifiés. Parcours de suivi et de provenance absolue vérifiés dans Electron. Portable Windows et site Spek régénérés. [Revue et corrections](reviews/2026-11-29_F04_ATELIER_LIVE_REVIEW.md). |
