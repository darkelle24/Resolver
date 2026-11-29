"""Install OpenSpec and initialize missing Codex integration files."""

from _project import OPENSPEC_PACKAGE, OPENSPEC_VERSION, ROOT
from _project import local_environment, main, node, npm_cli, run


def install(arguments):
    node_path = node((22, 12, 0))
    entry = npm_cli("openspec", OPENSPEC_PACKAGE, OPENSPEC_VERSION, "openspec")
    environment = local_environment()
    config = ROOT / "openspec" / "config.yaml"
    skill = ROOT / ".agents" / "skills" / "openspec-propose" / "SKILL.md"
    if not config.is_file() or not skill.is_file():
        run([
            node_path, entry, "init", "--tools", "codex", "--profile", "core",
            "--language", "French", "--no-animation",
        ], env=environment)
    run([node_path, entry, *(arguments or ["--version"])], env=environment)


if __name__ == "__main__":
    main(install)
