"""Install and run the pinned RTK CLI from the repository."""

from hashlib import sha256
from io import BytesIO
import platform
import tarfile
from pathlib import Path
from tempfile import TemporaryDirectory
from urllib.request import urlopen
from zipfile import ZipFile

from _project import ARTIFACTS, main, run


VERSION = "1.2.1"
RELEASE_URL = f"https://github.com/rtk-ai/rtk/releases/download/v{VERSION}"
RELEASE_ASSETS = {
    ("Windows", "x86_64"): (
        "rtk-oss-x86_64-pc-windows-msvc.zip",
        "43124168ec0733b50f7e9e1f1b994ced9b0693b9e92281428f64990c308bf1c8",
    ),
    ("Linux", "x86_64"): (
        "rtk-oss-x86_64-unknown-linux-musl.tar.gz",
        "44aa460c4827d206d11405c652832c9f7082edccfbc3a9f15a69a851e8a9e8b4",
    ),
    ("Linux", "aarch64"): (
        "rtk-oss-aarch64-unknown-linux-musl.tar.gz",
        "b01860ae2d3f44e0f7fc4431a95dd66b29b4bd87ec7f5e60aff13681b05db5dd",
    ),
}


def install_binary(directory, executable, archive_name, expected_digest):
    with urlopen(f"{RELEASE_URL}/{archive_name}", timeout=60) as response:
        archive_bytes = response.read()
    if sha256(archive_bytes).hexdigest() != expected_digest:
        raise RuntimeError(f"Empreinte SHA-256 incorrecte : {archive_name}")

    directory.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory(dir=directory) as temp:
        staging = Path(temp)
        names = ("LICENSE", executable.name)
        archive = BytesIO(archive_bytes)
        if archive_name.endswith(".zip"):
            with ZipFile(archive) as package:
                package.extractall(staging, members=names)
        else:
            with tarfile.open(fileobj=archive, mode="r:gz") as package:
                package.extractall(staging, members=[package.getmember(name) for name in names], filter="data")
            (staging / executable.name).chmod(0o755)

        for name in names:
            (staging / name).replace(directory / name)


def install(arguments):
    system = platform.system()
    machine = platform.machine().lower()
    architecture = {"amd64": "x86_64", "arm64": "aarch64"}.get(machine, machine)
    asset = RELEASE_ASSETS.get((system, architecture))
    if asset is None:
        raise RuntimeError(f"RTK n’est pas pris en charge par cet installateur sur {system} {machine}.")

    directory = ARTIFACTS / "rtk" / VERSION
    executable = directory / ("rtk.exe" if system == "Windows" else "rtk")
    if not executable.is_file() or not (directory / "LICENSE").is_file():
        install_binary(directory, executable, *asset)
    run([executable, *(arguments or ["--version"])])


if __name__ == "__main__":
    main(install)
