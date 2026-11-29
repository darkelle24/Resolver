# Contribuer et vérifier une modification

[Nomenclature des termes](<NOMENCLATURE.md>)

[Sommaire](README.md) · [Architecture](ARCHITECTURE.md) · [Maintenance documentaire par commit](MAINTENANCE.md)

Les [installateurs des outils externes](../tools/external/README.md) configurent ccusage, Spek, OpenSpec, Graphify et RTK pour ce dépôt sur Windows et Linux.

## Vérifier les sources

Exécuter depuis la racine avec le [SDK](NOMENCLATURE.md#dotnet-clr) .NET 10 sélectionné par `global.json` :

```powershell
dotnet run --project tests/Resolver.Tests.csproj
dotnet build Resolver.csproj
```

Le lanceur retourne un code non nul en cas d'échec. `Resolver.csproj` compile l'[adaptateur](NOMENCLATURE.md#facade) autonome ; cela ne remplace pas le contrôle de son paquet dans un projet [Godot](NOMENCLATURE.md#godot-gdscript) consommateur.

<a id="vérifier-linspector"></a>
## Vérifier Resolver Atelier

```powershell
npm.cmd --prefix tools/trace-viewer ci
npm.cmd --prefix tools/trace-viewer test
npm.cmd --prefix tools/trace-viewer run build
```

Sous un shell Unix, utiliser `npm` à la place de `npm.cmd`. Les prérequis [Node](NOMENCLATURE.md#nodejs) et commandes d'ouverture et de packaging figurent dans le [guide de Resolver Atelier](../tools/trace-viewer/README.md#develop-and-build). La commande de [build](NOMENCLATURE.md#build-msbuild) exécute aussi les contrôles du [bundle](NOMENCLATURE.md#inspection) et de sa politique de contenu hors ligne.

## Régénérer les contrats et exemples

Après une évolution des définitions de nœuds :

```powershell
dotnet run --project tests/Resolver.Tests.csproj -- --export-node-catalog docs/node_catalog.json
dotnet run --project tests/Resolver.Tests.csproj -- --export-inspection-examples tools/trace-viewer/examples.js
```

Le premier export sert de [catalogue](NOMENCLATURE.md#catalogue) intégré à l'éditeur. Le second contient de vraies inspections produites par le moteur. Une [empreinte](NOMENCLATURE.md#empreinte) de [registre](NOMENCLATURE.md#registre) modifiée oblige à vérifier les deux, même quand les résultats de calcul des exemples restent identiques. Vérifier aussi les tests Godot qui dénombrent les nœuds intégrés ; ne pas masquer une [dérive](NOMENCLATURE.md#drift) en supprimant leurs assertions.

Comparer un nouvel export aux fichiers versionnés. La [CI](NOMENCLATURE.md#ci-smoke) effectue ces comparaisons et vérifie les paquets ; un test local passant avec `--no-build` ne prouve pas que l'[assembly](NOMENCLATURE.md#nuget) reflète les dernières sources. Utiliser d'abord un build à jour.

## Vérifier l'adaptateur Godot

Suivre la [construction dans un cache neuf](DISTRIBUTION.md#construire-et-contrôler-les-paquets-locaux), puis utiliser un exécutable Godot .NET compatible :

```text
godot --headless --editor --path tests/godot-project --import
godot --headless --path tests/godot-project --script res://addons/resolver/tests/godot/smoke.gd
```

`godot` désigne ici votre exécutable Godot .NET ou son chemin complet. Le smoke désactive les logs automatiques et provoque volontairement plusieurs erreurs ; le contrôle attendu est `GDScript smoke checks: PASS` et un code de sortie nul. Les commandes n'effectuent pas de publication.

## Terminer un lot documentaire ou de code

- Pour un changement OpenSpec, valider les deltas et les spécifications avec le [CLI OpenSpec](../openspec/README.md#installation-et-commandes). Vérifier chaque scénario contre les sources ou les tests applicables avant d’archiver.
- Appliquer les règles de [maintenance par commit](MAINTENANCE.md) : changelog consommateur, guides concernés et journal documentaire.
- Vérifier les liens internes et les ancres des Markdown modifiés, y compris ceux déplacés et les références depuis le README empaqueté.
- Après modification du code, exécuter `graphify update .` et conserver ses sorties partagées ; les caches restent locaux.
- Écrire les preuves [EGM](NOMENCLATURE.md#egm) dans `docs/reviews/` et mettre à jour [leur index](reviews/README.md). Conserver l'historique.
- Exécuter `git diff --check` et inspecter le diff. Signaler les contrôles non exécutés et les outils indisponibles ; ne pas les présenter comme réussis.

La portée des tests dépend du changement. Une modification de documentation seule demande des liens valides et une vérification des [contrats](NOMENCLATURE.md#api) et exemples concernés ; elle n'impose pas de reconstruire une application identique sans raison.
