# Revue EGM de l’adoption d’OpenSpec dans Resolver

Date de revue **29 novembre 2026**. Le lot installe OpenSpec 2.0.0, raccorde le dépôt à Codex, formalise sept contrats de l’existant et transpose les fiches F01 à F16 en changements candidats avec leurs quatre artefacts. La revue porte sur la fidélité des contrats, la migration des fiches et le workflow de contribution. [Architecture](../ARCHITECTURE.md) · [OpenSpec](../../openspec/README.md)

## Relectures indépendantes

| Rôle EGM | Périmètre | État |
| --- | --- | --- |
| Codebase Details | Architecture et cinq contrats du cœur, de Godot et de l’inspection. Sources, guides et cas de comparaison en mémoire. | Terminée |
| Codebase Details | Contrats Atelier et réception. État livré et changements candidats de F05 et F12 à F16. | Terminée |
| Structural | Schéma et modèles OpenSpec 2.0.0, quatre artefacts de chacun des seize changements, état des fiches, navigation et CLI. | Terminée |

Les trois relecteurs ont travaillé dans des contextes séparés. Chaque relecture des sources a commencé par une requête Graphify. Les constats ci-dessous sont consolidés après vérification et correction dans le lot.

## Contrats présents

| Gravité | Constat et correction |
| --- | --- |
| Bloquant | Le scénario sans adaptateur promettait l’échec de tout accès objet. Le scénario vise maintenant la lecture d’une propriété et précise l’exception du test `object_is_valid`. [Contrat](../../openspec/specs/catalogue-extensions/spec.md) · [Adaptateur par défaut](../../src/central/runtime/VmContracts.cs) |
| Bloquant | La comparaison promettait une incertitude pour toute donnée absente. L’import accepte deux traces autonomes dont les nœuds terminés omettent `output` et le comparateur peut les classer inchangés. Le guide et la spécification documentent ce cas. [Spécification](../../openspec/specs/diagnostics-inspection/spec.md) · [Guide](../EVENT_INSPECTION.md) · [Comparateur](../../tools/trace-viewer/comparison.js) |
| Majeur | Le résultat global est présenté côte à côte. Le calcul des différences d’expressions exige deux traces, tandis que les diagnostics peuvent être comparés sans ce préalable. L’exigence et son scénario expriment ces deux comportements. [Spécification](../../openspec/specs/diagnostics-inspection/spec.md) |
| Majeur | Pour une identité de fragment, le cache conserve la dernière compilation réussie. Le scénario A, B, puis A vérifie la recompilation de A. [Spécification](../../openspec/specs/compilation-runtime/spec.md) · [Implémentation](../../src/central/runtime/VmEngine.cs) |
| Majeur | Les limites d’indexation divergent entre parcours natif et navigateur. Les changements d’aperçu ou d’onglet conservent les paramètres en attente. Certaines actions exigent de les appliquer ou de les abandonner. Ces distinctions figurent dans le contrat de l’Atelier. [Spécification](../../openspec/specs/atelier-inspector/spec.md) · [Éditeur](../../tools/trace-viewer/src/app/editor.component.ts) |
| Majeur | La réception distingue les deux fenêtres indépendantes, les contrôles du fichier pendant l’attente et la validation de l’export à l’ouverture. Un export autonome peut être consulté sans fournir l’identité nécessaire à une comparaison. [Spécification](../../openspec/specs/reception-inspection/spec.md) · [Réception native](../../tools/trace-viewer/desktop/inspection-exchange.cjs) |

## Fiches et workflow

| Gravité | Constat et correction |
| --- | --- |
| Bloquant | L’index présentait encore des parcours F13 à F16 comme à raccorder. Les états de livraison sont désormais alignés avec le code. Les deltas ciblent le lien explicite vers le fichier courant, le précontrôle de destination, la copie de récupération identifiée et l’aide contextuelle d’accès aux outils. [Index des fiches](../proposals/README.md) · [Feuille de route](../../openspec/README.md#feuille-de-route-f01-à-f16) |
| Majeur | F05 avait des scénarios d’échec seulement. Le delta couvre aussi le succès, la révocation et le changement de révision au point d’échange. Le transport reste à arbitrer. [Delta F05](../../openspec/changes/f05-rechargement-assiste/specs/rechargement-assiste/spec.md) |
| Majeur | F07 décrivait le comportement attendu d’une clé absente sans résultat observable. Les scénarios distinguent absence et valeur nulle et décrivent l’évaluation du remplacement si l’opération est retenue. [Delta F07](../../openspec/changes/f07-noeuds-utilitaires/specs/catalogue-extensions/spec.md) |
| Majeur | F12 renvoyait à des parcours génériques. Les scénarios identifient la navigation clavier et le retour au brouillon à travers les suites F13 et F15. [Delta F12](../../openspec/changes/f12-interface-atelier/specs/atelier-inspector/spec.md) |
| Majeur | Les quatre nouvelles capacités nécessitaient une section `Purpose` pour produire une spécification principale valide. Les quatre deltas sont complétés et leur fusion a été vérifiée avec le CLI. |
| Majeur | L’archivage figurait dans la progression des tâches. Il passe en suivi hors cases. Le guide indique de corriger les liens vers et depuis le changement après déplacement dans l’archive. [Workflow](../../openspec/README.md#faire-évoluer-une-capacité) |
| Mineur | Les artefacts suivent les titres du schéma local. Le guide donne le chemin du CLI de projet, la configuration du PATH pour la session PowerShell et la commande Codex de révision d’une proposition. [Installation et commandes](../../openspec/README.md#installation-et-commandes) |

## Contrôles

- OpenSpec 2.0.0 a généré six compétences Codex sous `.agents/skills/`. `validate --all --strict --no-interactive` accepte les 7 spécifications et les 16 changements. `list` et `status` confirment les quatre artefacts et zéro tâche cochée pour chaque brouillon.
- Dans une copie isolée sous `artifacts/`, les 16 deltas ont été archivés après simulation de la fin des tâches. Le CLI valide strictement les 11 spécifications fusionnées et les 16 archives. Les propositions de la feuille de route restent à arbitrer.
- `dotnet run --project tests/Resolver.Tests.csproj --no-restore` réussit 103 contrôles. Les 105 tests de l’Inspector et les 2 contrôles du build de production réussissent.
- Les chemins et ancres Markdown locaux du lot et le format du diff ont été vérifiés.

La comparaison d’une trace importée incomplète peut encore afficher « inchangé » pour deux sorties omises. C’est une limite documentée du comportement actuel. Le smoke Godot et l’interface Codex ne faisaient pas partie des contrôles exécutés pour ce lot documentaire.
