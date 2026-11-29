"""Build the static Spek site for the OpenSpec files in this repository."""

import os
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory

from _project import ARTIFACTS, OPENSPEC_PACKAGE, OPENSPEC_VERSION, ROOT
from _project import command, local_environment, main, node, npm_cli, run
from _spek_site import link_to_repository


VERSION = "v1.21.0"
REVISION = "ee22f6f099d9cfeee636ab4a86c31c43627463ed"
UPSTREAM = "https://github.com/spekhq/spek.git"
SOURCE = ARTIFACTS / f"spek-upstream-{VERSION}"
SITE = ARTIFACTS / "spek" / "site" / "index.html"


def verify_source(git, source):
    revision = subprocess.check_output(
        [git, "rev-parse", "HEAD"], cwd=source, text=True,
    ).strip()
    if revision != REVISION:
        raise RuntimeError(f"Révision inattendue dans {source} : {revision}")


def install(arguments):
    if arguments in (["-h"], ["--help"]):
        print("Usage : python tools/external/install_spek.py")
        print(f"Installe Spek {VERSION} et génère {SITE.relative_to(ROOT)}.")
        return
    if arguments:
        raise RuntimeError("Arguments invalides. Utiliser --help.")
    if not (ROOT / "openspec" / "config.yaml").is_file():
        raise RuntimeError("Configuration OpenSpec introuvable dans le projet.")

    node_path = node((22, 22, 0))
    npm = command("npm")
    git = command("git")
    ARTIFACTS.mkdir(parents=True, exist_ok=True)
    if not SOURCE.is_dir():
        with TemporaryDirectory(prefix="spek-source-", dir=ARTIFACTS) as directory:
            checkout = Path(directory) / "checkout"
            run([git, "clone", "--quiet", "--depth", "1", "--branch", VERSION, UPSTREAM, checkout])
            verify_source(git, checkout)
            checkout.rename(SOURCE)
    verify_source(git, SOURCE)

    npm_cli("openspec", OPENSPEC_PACKAGE, OPENSPEC_VERSION, "openspec")
    openspec_bin = ARTIFACTS / "openspec" / "node_modules" / ".bin"
    environment = local_environment()
    environment["PATH"] = os.pathsep.join([str(openspec_bin), environment.get("PATH", os.defpath)])

    dependencies = SOURCE / "node_modules" / ".resolver-installed"
    tsx = SOURCE / "node_modules" / "tsx" / "dist" / "cli.mjs"
    if not dependencies.is_file() or not tsx.is_file():
        run([npm, "ci", "--no-audit", "--no-fund"], cwd=SOURCE, env=environment)
        dependencies.touch()
    for workspace in ("core", "ui"):
        run([npm, "run", f"build:{workspace}"], cwd=SOURCE, env=environment)

    SITE.parent.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory(prefix="spek-site-", dir=SITE.parent) as directory:
        output = Path(directory) / "index.html"
        run([
            node_path, tsx, SOURCE / "scripts" / "build-demo.ts", "--repo-dir", ROOT,
            "--output", output, "--title", "Resolver — Spécifications OpenSpec",
        ], cwd=SOURCE, env=environment)
        revision = os.environ.get("GITHUB_SHA", "main")
        link_to_repository(output, revision)
        output.replace(SITE)
    print(f"Site Spek : {SITE}")


if __name__ == "__main__":
    main(install)
