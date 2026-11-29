"""Install ccusage locally, then optionally run a report from Resolver."""

from _project import main, node, npm_cli, run


def install(arguments):
    node_path = node((22, 22, 0))
    entry = npm_cli("ccusage", "ccusage", "20.1.2", "ccusage")
    run([node_path, entry, *(arguments or ["--version"])])


if __name__ == "__main__":
    main(install)
