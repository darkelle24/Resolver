"""Common paths and CLI installation for Resolver's development tools."""

import json
import os
from pathlib import Path
import shutil
import subprocess
import sys


ROOT = Path(__file__).resolve().parents[2]
ARTIFACTS = ROOT / "artifacts"
OPENSPEC_PACKAGE = "@fission-ai/openspec"
OPENSPEC_VERSION = "2.0.0"


def command(name):
    executable = shutil.which(f"{name}.cmd") if os.name == "nt" else None
    executable = executable or shutil.which(name)
    if executable is None:
        raise RuntimeError(f"Commande requise introuvable sur le PATH : {name}")
    return executable


def run(arguments, *, cwd=ROOT, env=None):
    subprocess.run(arguments, cwd=cwd, env=env, check=True)


def node(minimum):
    executable = command("node")
    version = subprocess.check_output([executable, "--version"], text=True).strip()
    numbers = tuple(int(part) for part in version.removeprefix("v").split("-", 1)[0].split("."))
    if numbers < minimum:
        required = ".".join(map(str, minimum))
        raise RuntimeError(f"Node.js {required} ou plus récent est requis. Version trouvée : {version}")
    return executable


def npm_cli(prefix_name, package, version, bin_name):
    prefix = ARTIFACTS / prefix_name
    manifest = prefix / "node_modules" / package / "package.json"

    def installed_entry():
        try:
            metadata = json.loads(manifest.read_text(encoding="utf-8"))
        except (FileNotFoundError, json.JSONDecodeError):
            return None
        if metadata["version"] == version:
            entry = manifest.parent / metadata["bin"][bin_name]
            if entry.is_file():
                return entry
        return None

    entry = installed_entry()
    if entry is None:
        prefix.mkdir(parents=True, exist_ok=True)
        run([
            command("npm"), "install", "--prefix", str(prefix), "--no-save",
            "--no-package-lock", "--ignore-scripts", "--no-audit", "--no-fund",
            f"{package}@{version}",
        ])
        entry = installed_entry()
        if entry is None:
            raise RuntimeError(f"Installation incomplète : {package}@{version}")
    return entry


def local_environment():
    return {**os.environ, "OPENSPEC_TELEMETRY": "0", "DO_NOT_TRACK": "1"}


def main(entry_point):
    try:
        entry_point(sys.argv[1:])
    except subprocess.CalledProcessError as error:
        raise SystemExit(error.returncode) from None
    except (OSError, RuntimeError) as error:
        print(error, file=sys.stderr)
        raise SystemExit(1) from None
