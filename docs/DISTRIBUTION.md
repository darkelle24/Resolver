# Distribution, installation et mise à jour

[Nomenclature des termes](<NOMENCLATURE.md>)

[Sommaire](README.md) · [Vérifications du dépôt](CONTRIBUTING.md)

## Paquets et prérequis

Le dépôt définit [`Darkelle.Resolver.Core`](NOMENCLATURE.md#nuget) (DLL [.NET](NOMENCLATURE.md#dotnet-clr) sans dépendance [Godot](NOMENCLATURE.md#godot-gdscript) à l'exécution) et `Darkelle.Resolver.Godot` ([adaptateur](NOMENCLATURE.md#facade) livré en sources, dépendant du cœur). Les projets ciblent .NET 10 ; l'adaptateur de ce dépôt utilise Godot 4.7.2 .NET. Le générateur [Roslyn](NOMENCLATURE.md#roslyn) sert à construire le cœur et n'est pas une bibliothèque à installer dans le jeu.

La version de développement est `0.1.0` dans [Directory.Build.props](../Directory.Build.props). Cette valeur ne prouve pas qu'un paquet a été publié. Aucune section du changelog initial ne revendique une sortie : vérifier la disponibilité de la version choisie sur votre source NuGet, ou construire les paquets locaux avec `tools/Pack.ps1`.

## Installer dans un projet consommateur

Pour une bibliothèque [C#](NOMENCLATURE.md#csharp-lua) sans Godot, référencer uniquement le cœur :

```xml
<PackageReference Include="Darkelle.Resolver.Core" Version="[0.1.0]" />
```

Pour le projet principal d'un jeu Godot .NET, référencer l'adaptateur :

```xml
<PackageReference Include="Darkelle.Resolver.Godot" Version="[0.1.0]" />
```

Ces exemples utilisent la version de développement ; ils nécessitent un paquet de cette version accessible depuis les sources NuGet configurées. Les crochets demandent une version exacte. Une version différente doit être adoptée explicitement et testée par le jeu.

Après [restauration](NOMENCLATURE.md#build-msbuild), exécuter `dotnet build MonJeu.csproj` avant le premier import Godot. Pour seulement préparer les ressources :

```powershell
dotnet build MonJeu.csproj --target:RestoreResolverGodotSources
```

L'adaptateur restaure ses scripts sous `addons/resolver/`, puis les compile dans l'assembly du jeu pour conserver les chemins `res://`. Ajouter `/addons/resolver/` au `.gitignore` du jeu. Ne pas modifier ces copies : elles sont générées et peuvent être remplacées. Référencer le paquet Godot depuis le projet de jeu, pas une bibliothèque indépendante.

Les [points d'entrée C# et GDScript](INTEGRATION.md) utilisent notamment `res://addons/resolver/src/godot/VmEngineNode.cs`. Pour développer directement depuis ce dépôt, [Resolver.Godot.props](../Resolver.Godot.props) fournit l'import de sources ; ce chemin de développement est distinct de l'installation du paquet.

## Mettre à jour un jeu existant

1. Lire [CHANGELOG.md](../CHANGELOG.md), en particulier les actions et changements de compatibilité.
2. Choisir la version exacte du paquet. Avec `Darkelle.Resolver.Godot`, laisser sa dépendance restaurer le cœur correspondant ; ne pas imposer un cœur incompatible séparément.
3. Restaurer puis reconstruire le projet Godot. La cible MSBuild recopie les fichiers de l'adaptateur et retire les anciennes sources `.cs`, `.uid` et `.gd` devenues inutiles dans son dossier généré.
4. Repréparer les [fragments](NOMENCLATURE.md#fragment) à partir des [JSON](NOMENCLATURE.md#json) et du [catalogue](NOMENCLATURE.md#catalogue) de cette version. Un export de programme est un document d'[inspection](NOMENCLATURE.md#inspection), pas un format de [bytecode](NOMENCLATURE.md#bytecode) à recharger.
5. Rejouer les cas de votre jeu, vérifier les extensions et [callbacks](NOMENCLATURE.md#callback), puis produire de nouvelles inspections pour comparer les résultats.

Le jeu choisit quand remplacer ses [handles](NOMENCLATURE.md#handle) ; un échec de [préparation](NOMENCLATURE.md#preparation) permet de conserver le précédent. Cela ne constitue pas un mécanisme automatique de migration ou de surveillance de fichiers.

## Construire et contrôler les paquets locaux

Exécuter les commandes depuis la racine du dépôt. Utiliser un [cache](NOMENCLATURE.md#nuget) neuf évite de tester un ancien paquet portant la même version.

```powershell
./tools/Pack.ps1
dotnet run --project tests/Resolver.Tests.csproj
$previousPackageCache = $env:NUGET_PACKAGES
try {
    $env:NUGET_PACKAGES = Join-Path ([IO.Path]::GetTempPath()) ("resolver-check-" + [guid]::NewGuid())
    dotnet restore tests/Resolver.Tests.csproj -p:ResolverUsePackage=true --source ./artifacts/packages --source https://api.nuget.org/v3/index.json
    if ($LASTEXITCODE -ne 0) { throw 'Échec de restauration du cœur empaqueté.' }
    dotnet run --project tests/Resolver.Tests.csproj -p:ResolverUsePackage=true --no-restore
    if ($LASTEXITCODE -ne 0) { throw 'Échec des tests du cœur empaqueté.' }
    dotnet restore tests/godot-project/Resolver.Godot.Smoke.csproj --source ./artifacts/packages --source https://api.nuget.org/v3/index.json
    if ($LASTEXITCODE -ne 0) { throw 'Échec de restauration Godot.' }
    dotnet build tests/godot-project/Resolver.Godot.Smoke.csproj --no-restore
    if ($LASTEXITCODE -ne 0) { throw 'Échec de compilation Godot.' }
} finally {
    $env:NUGET_PACKAGES = $previousPackageCache
}
```

Exécuter ensuite le [smoke Godot](CONTRIBUTING.md#vérifier-ladaptateur-godot). Ces commandes locales ne publient aucun paquet.

## Publier une version

Le [workflow NuGet](../.github/workflows/nuget.yml) valide les sources, les exemples, l'[Inspector](NOMENCLATURE.md#inspector), les paquets et le [smoke](NOMENCLATURE.md#ci-smoke) Godot. Les push sur `main`, les PR et les lancements manuels valident sans publier. La publication ne se déclenche que sur un tag `v...` ; sa version remplace alors la version de développement.

Avant une vraie sortie : préparer le changelog versionné, choisir la version, vérifier la disponibilité des identifiants et des sources NuGet, puis configurer l'environnement GitHub `nuget` et son secret `NUGET_API_KEY` avec les droits nécessaires sur les deux paquets. Créer et pousser ensuite le tag correspondant, par exemple `v0.1.0` pour une sortie réellement prévue en `0.1.0`. Un tag n'atteste pas à lui seul la réussite de la publication : contrôler le workflow et les paquets publiés.

Pour les builds sans tag, `Directory.Build.props` fournit la version de développement ; `Pack.ps1 -Version` permet une sélection explicite. Le dépôt est sous [licence MIT](../LICENSE).

Sources : [cœur](../core/Resolver.Core.csproj), [paquet Godot](../packaging/Resolver.Godot.csproj), [restauration des sources Godot](../packaging/build/Darkelle.Resolver.Godot.targets).
