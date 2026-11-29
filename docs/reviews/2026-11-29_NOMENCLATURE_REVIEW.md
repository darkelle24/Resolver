# Revue EGM — nomenclature et liens documentaires

Date : 29 novembre 2026.

## Périmètre et méthode

Création de la [nomenclature](../NOMENCLATURE.md), ajout des renvois dans les 28 documents courants : README et changelog racine, guides et index `docs/`, dix propositions et leur index, index des revues et guide de l’Inspector. Les contenus des rapports antérieurs et les fichiers générés n’ont pas été réécrits. Les liens ciblent des ancres explicites stables ; les titres des guides et les exemples gardent leur texte.

Revue EGM ciblée avec trois Goldfish en conversations fraîches (`fork_turns: none`), selon les personas installées `comprehension.md`, `codebase_details.md` et `style.md`. Les consignes d’intégration Codex et de contrôle de dérive documentaire du plugin ont été consultées. La vérification de concordance porte sur les définitions du glossaire ; elle ne constitue pas un nouvel audit de toutes les fonctionnalités du moteur ou des propositions.

Chaque relecteur a consulté sa persona et la cible. Les relecteurs ont interrogé graphify avant leurs recherches dans le projet. L’isolation concerne l’historique de conversation : l’exclusion des instructions hôtes et des fichiers partagés n’a pas été testée.

| Relecteur | Lecture effectuée | État |
| --- | --- | --- |
| Compréhension | Glossaire initial complet, sans documents de contexte | Terminée ; aucun constat retenu |
| Concordance avec le code | Glossaire, six guides de contrat, sources ciblées ; compléments vérifiés dans une deuxième passe | Terminée ; deux corrections, confirmation ciblée finale reçue |
| Style et sens des liens | Glossaire, diff des 28 documents ; relecture ciblée des corrections et nouvelles entrées | Terminée ; trois Majors et un Nit corrigés, aucun constat restant dans la relecture ciblée |

## Reformulation du lecteur indépendant

### What this proposes

Le document fournit un vocabulaire commun pour lire la documentation de Resolver, avec des noms d’API exacts, des synonymes et des renvois vers leurs contrats détaillés. Il organise les définitions par domaine pour orienter la recherche d’un terme. Sa dernière catégorie explique des concepts envisagés en précisant explicitement que leurs fonctionnalités dédiées ne sont ni implémentées ni engagées.

### How the existing system works, per this document

Le jeu charge et fusionne les données des mods, sélectionne une expression JSON, puis fournit à Resolver les contrats, extensions et valeurs nécessaires à sa compilation et à son exécution. Le moteur sépare validation, préparation, compilation et invocation ; les scripts compilés et les callbacks ont des règles de conservation différentes, expliquées dans les entrées correspondantes. Les diagnostics enregistrent l’origine des expressions et, sur demande, leur exécution réelle ; l’Inspector exploite ces exports sans exécuter les événements modifiés. Les budgets et contrôles d’accès limitent certains comportements sans annuler les effets produits ni garantir une isolation complète.

Cette reformulation porte sur la première version du glossaire, avant les entrées complémentaires. Aucun Blocker, Major ou Nit de compréhension n’a été retenu dans cette passe.

## Constats et corrections

| ID | Niveau initial | Constat | Correction et vérification |
| --- | --- | --- | --- |
| STYLE-01 | Major | Faux amis : « ci » de « ci-dessous » lié à CI, préposition anglaise « before » liée à Before/After, « unknown » d’un éditeur Windows lié au statut Unknown, verbe « Adapter » lié à une façade. | Renvois retirés ; exemples signalés et autres occurrences correspondantes contrôlés dans la relecture ciblée. |
| STYLE-02 | Major | Homonymes : Node.js/nœud, cache NuGet/cache de scripts, tags `$type`/Tags de provenance, métadonnées de mod ou de nœud/métadonnées de compilation, entrées SourceMap/expressions enfants, registre des méthodes/registre des nœuds, sortie de build/sortie de nœud, budget d’historique/budget VM, journal de migration/trace Explain. | Destinations corrigées, entrée générique de métadonnées et définition de Node.js ajoutées, renvois superflus retirés. Relecture ciblée sans constat restant. |
| STYLE-03 | Major | L’expansion de mise en forme et celle des expressions par défaut renvoyaient aux sous-graphes proposés ; l’introduction des propositions pouvait classer leurs mots généraux comme fonctionnalités absentes. | Renvois retirés hors F03 ; introduction précisant que seules les fonctionnalités dédiées sont envisagées. Relecture ciblée sans constat restant. |
| STYLE-04 | Nit | Certains noms de fichiers étaient fragmentés par des liens sur une partie du nom. | Liens internes aux identifiants retirés ; texte des noms conservé et exemples signalés relus. |
| CODE-01 | Nit | La liste des types `DynValue` omettait les vecteurs et couleurs. | Types ajoutés, présence confirmée par le relecteur technique. |
| CODE-02 | Blocker | Une entrée complémentaire citait un type inexistant `VmSourceOrigin`. | Remplacé par `VmSourceOriginObject` converti en `VmSourceLocation`, qui constitue aussi les valeurs de `SourceMap` dans le cœur. Correction relue et confirmée par le relecteur technique. |

Les références de lignes des constats initiaux ont changé avec les ajouts. Les entrées concernées sont identifiées par leurs ancres et intitulés dans le glossaire. Les constats ci-dessus sont conservés comme preuves de la revue ; aucun constat signalé ne reste ouvert après les corrections et confirmations ciblées.

## Concordance vérifiée

Le relecteur technique a lu intégralement les guides `RUNTIME.md`, `LANGUAGE.md`, `EXTENSIONS.md`, `STATIC_VALIDATION.md`, `EVENT_INSPECTION.md` et `SECURITY.md`. Il a vérifié les définitions sur les sources suivantes, chemins relatifs à la racine du dépôt :

- Runtime : `VmEngine.cs`, `Program.cs`, `VmContracts.cs` ; `VM.cs` lignes 1–325.
- Valeurs : `DynValue.cs`, `DynValueConverter.cs`.
- Compilation et validation : `VmJsonSyntax.cs`, `LocatedJson.cs`, `VmPreparationResult.cs`, `VmContextSchema.cs`, `VmCompilationMetadata.cs`, `VmFragmentValidator.cs`.
- Nœuds et diagnostics : `VmNodeRegistry.cs`, `VmNodeArguments.cs`, `VmNodeCatalog.cs`, `VmValueSnapshot.cs`, `VmErrors.cs`, `VmExplanation.cs`, `VmJson.cs`.
- Sécurité et compatibilité : `ExposedMethodRegistry.cs`, `RuleNodeProcessor.cs`, `GodotHostObjects.cs`.
- Façades Godot : `VmCompiledScriptObject.cs`, `VmSourceOriginObject.cs`, `VmSourceLocationObject.cs`, `VmCompilationMetadataObject.cs`, `VmValidationResultObject.cs` ; `VmEngineNode.cs` lignes 1–77 et 152–220.
- Inspector : `desktop/preload.cjs`, `desktop/main.cjs` ; `model.js` lignes 1–100 ; `app.component.ts` lignes 237–249 pour Web Crypto.
- Projets : `core/Resolver.Core.csproj`, `packaging/Resolver.Godot.csproj`.

La revue ne signale pas de nouvelle dérive sur les définitions vérifiées après correction. Les algorithmes internes complets d’édition et de comparaison de l’Inspector, les dix conceptions futures et les publications de paquets n’ont pas fait l’objet d’un nouvel audit.

## Contrôles documentaires

Le contrôle Python des Markdown a résolu les chemins locaux, les ancres explicites du glossaire et les ancres de titres des guides. Il a comparé les blocs clôturés à `HEAD` et retiré les seuls nouveaux liens pour comparer le texte restant aux documents antérieurs.

- 92 entrées de glossaire ; couverture des 28 documents courants et contrôle du glossaire lui-même.
- Aucun lien local ou ancre invalide dans cette vérification.
- 34 blocs de code comparés, tous inchangés ; les ajouts de contenu hors glossaire sont la navigation, le changelog, les consignes de maintenance, le journal et ce rapport.
- Aucun rapport historique modifié ; index des revues complété avec ce rapport.
- `git diff --check` exécuté avec succès.

Aucun build, test moteur, test Godot ou test Inspector exécuté : le lot modifie uniquement la documentation. Le catalogue et les exemples générés sont inchangés. `graphify update .` n’a pas été exécuté, aucun code n’ayant été modifié. Les liens web externes n’ont pas été vérifiés par requête réseau. Aucun commit ni publication effectué.
