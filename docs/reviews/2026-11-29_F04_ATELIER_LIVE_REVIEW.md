# Revue EGM du profilage F04 et du suivi en direct dans Resolver Atelier

**État — Constats traités.** Revue du lot de travail avant publication sur `main`.

## Périmètre

Le changement réunit les compteurs de la VM, leur visualisation hors ligne dans Resolver Atelier, le changement de nom de l’application et le suivi d’exécutions Godot. Les contrats comparés au code couvrent la [compilation et l’exécution](../../openspec/specs/compilation-runtime/spec.md), [Resolver Atelier](../../openspec/specs/atelier-inspector/spec.md) et la [réception locale](../../openspec/specs/reception-inspection/spec.md).

| Lecture indépendante | Périmètre | État |
| --- | --- | --- |
| Codebase details | Collecteur F04, import et affichage des profils | Terminée |
| Implementation readiness | Publication Godot, lecture Electron et état de l’inspection | Terminée |
| Structural | Points d’entrée, contrat, guides et CI | Terminée |
| Nouvelle lecture codebase details | Vérification ciblée des corrections | Terminée |

## Constats et corrections

| ID | Gravité | Constat | Correction |
| --- | --- | --- | --- |
| F04-1 | Major | Des pointeurs longs pouvaient faire dépasser les 8 Mio acceptés par l’Atelier à un rapport valide. | Borner l’identité textuelle et le détail. Conserver les empreintes et les totaux. Signaler les deux formes d’omission dans l’export et dans l’interface. [Collecteur](../../src/central/diagnostics/VmExecutionProfile.cs) |
| LIVE-1 | Major | Le renommage Godot supprimait d’abord la capture précédente sous Windows. Un lecteur pouvait prendre l’absence momentanée du fichier pour la fin de la session. | Publier par remplacement d’un fichier frère dans le dossier de débogage. Réessayer la lecture si la capture a momentanément disparu. [Source Godot 4.7.2](https://github.com/godotengine/godot/blob/4.7.2-stable/drivers/windows/dir_access_windows.cpp#L319-L325) · [Lecteur Electron](../../tools/trace-viewer/desktop/inspection-exchange.cjs) |
| LIVE-2 | Major | Après un import manuel pendant la pause, la reprise pouvait garder cet import tant que le jeu ne publiait rien de nouveau. | Repartir de la capture disponible quand l’inspection affichée a changé. La reprise après import est testée. [Contrôleur](../../tools/trace-viewer/src/app/app.component.ts) |
| LIVE-3 | Major | Une publication lente pouvait rapprocher deux remplacements malgré le délai de 250 ms. | Calculer le prochain délai à la fin de la tentative de publication. [Chargeur](../../examples/on_attack_loader.gd) |
| LIVE-4 | Nit | Le menu global pouvait ouvrir un import invalide depuis le profilage et masquer son erreur. | Garder les erreurs d’import visibles dans l’onglet de profilage. [Vue](../../tools/trace-viewer/src/app/app.component.html) |
| LIVRAISON-1 | Major | Un chemin source absolu ne proposait pas de lien vers le fichier indexé. | Résoudre le chemin à l’intérieur du projet choisi et ouvrir l’entrée correspondante via son identifiant. [Résolution des sources](../../tools/trace-viewer/src/app/profile-model.ts) |
| LIVRAISON-2 | Major | La CI testait une liste de fichiers qui omettait les scénarios de suivi en direct. | Lancer la suite `npm test` complète après `npm ci`. [Workflow](../../.github/workflows/nuget.yml) |
| DOC-1 | Nit | La section de profilage interrompait le guide de comparaison. Le contrat de l’atelier omettait certains parcours livrés. | Réunir les règles de comparaison et documenter les accès depuis **Inspect**, **Project** et **All tools**. [Guide](../../tools/trace-viewer/README.md) · [Contrat](../../openspec/specs/atelier-inspector/spec.md) |
| F04-2 | Nit | L’indentation plafonnée masquait les profondeurs élevées dans l’arbre. | Afficher le niveau réel au-delà de six niveaux. [Arbre](../../tools/trace-viewer/src/app/profile.component.html) |
| RELECTURE-1 | Major | Le premier correctif utilisait `File.Move` avec écrasement. Sous Windows, la présence d’un lecteur ouvert pouvait encore empêcher ce remplacement. | Utiliser `File.Replace` lorsqu’une capture est déjà publiée. Le remplacement avec un ancien fichier ouvert en lecture et partage de suppression a été exécuté sur Windows. [Façade Godot](../../src/godot/VmEngineNode.cs) · [Implémentation .NET Windows](https://github.com/dotnet/runtime/blob/v10.0.0/src/libraries/System.Private.CoreLib/src/System/IO/FileSystem.Windows.cs#L79-L87) |

## Vérifications locales

- 108 contrôles .NET en Release, dont un profil avec des métadonnées dépassant la capacité du sélecteur avant correction.
- 114 tests de Resolver Atelier et deux contrôles du build Angular. Chromium a validé le suivi, les captures invalides, la fermeture de session et l’ouverture d’une source absolue depuis le projet choisi.
- 22 changements et spécifications OpenSpec validés en mode strict. Le site Spek généré contient sa page de spécifications.
- Catalogue de nœuds comparé à l’export régénéré. Smoke du paquet Godot 4.7.2 réussi. Le portable Windows a été reconstruit.
