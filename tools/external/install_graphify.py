"""Install the Graphify CLI in a repository-local Python environment."""

import os
import subprocess
import sys
import venv

from _project import ARTIFACTS, ROOT, command, main, run


VERSION = "0.9.123"


def install(arguments):
    if not (3, 11, 5) <= sys.version_info[:3] < (3, 15):
        raise RuntimeError("Graphify requiert Python 3.11.5 à 3.14.")
    environment = ARTIFACTS / "graphify"
    bin_directory = environment / ("Scripts" if os.name == "nt" else "bin")
    python = bin_directory / ("python.exe" if os.name == "nt" else "python")
    graphify = bin_directory / ("graphify.exe" if os.name == "nt" else "graphify")

    if not python.is_file():
        venv.EnvBuilder(with_pip=False).create(environment)
    version = subprocess.run(
        [python, "-c", "from importlib.metadata import version; print(version('graphifyy'))"],
        capture_output=True, text=True,
    )
    if version.stdout.strip() != VERSION or not graphify.is_file():
        run([command("uv"), "pip", "install", "--python", python, f"graphifyy=={VERSION}"])
    run([graphify, *(arguments or ["--version"])], cwd=ROOT)


if __name__ == "__main__":
    main(install)
