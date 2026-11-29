"""Resolve repository links in Spek's static Markdown payload."""

import json
import posixpath
import re
from urllib.parse import quote, unquote, urlsplit

from _project import ROOT


GITHUB = "https://github.com/darkelle24/Resolver"
PAYLOAD = re.compile(r"(<script>window\.__DEMO_DATA__ = )(.*?)(;</script>)", re.DOTALL)
LINK = re.compile(r"\]\((?:<([^<>\n]+)>|([^\s()<>]+))\)")


def repository_links(markdown, source, revision):
    def replace(match):
        target = urlsplit(match.group(1) or match.group(2))
        if target.scheme or target.netloc or not target.path or target.path.startswith("/"):
            return match.group(0)
        path = posixpath.normpath(posixpath.join(posixpath.dirname(source), unquote(target.path)))
        if path == ".." or path.startswith("../") or not (ROOT / path).exists():
            return match.group(0)
        kind = "tree" if (ROOT / path).is_dir() else "blob"
        suffix = ("?" + target.query if target.query else "") + (
            "#" + quote(unquote(target.fragment)) if target.fragment else ""
        )
        return f"]({GITHUB}/{kind}/{revision}/{quote(path)}{suffix})"

    return LINK.sub(replace, markdown)


def link_to_repository(output, revision):
    html = output.read_text(encoding="utf-8")
    match = PAYLOAD.search(html)
    if match is None:
        raise RuntimeError("Bloc OpenSpec introuvable dans le HTML de Spek.")
    payload = json.loads(match.group(2))
    for spec in payload["specs"]:
        detail = payload["specDetails"][spec["topic"]]
        detail["content"] = repository_links(detail["content"], spec["path"], revision)

    for change in payload["changeDetails"].values():
        parent = "openspec/changes/archive" if change["status"] == "archived" else "openspec/changes"
        directory = f"{parent}/{change['slug']}"
        for artifact in change["artifacts"]:
            if artifact["kind"] in ("markdown", "tasks"):
                source = f"{directory}/{artifact['file']}"
                artifact["content"] = repository_links(artifact["content"], source, revision)
                for section in artifact.get("tasks", {}).get("sections", []):
                    for task in section["tasks"]:
                        task["text"] = repository_links(task["text"], source, revision)
            for spec in artifact.get("specs", []):
                path = f"specs/{spec['topic']}/spec.md"
                spec["content"] = repository_links(spec["content"], f"{directory}/{path}", revision)
                if spec.get("base") is not None:
                    spec["base"] = repository_links(spec["base"], f"openspec/{path}", revision)

    data = json.dumps(payload, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")
    output.write_text(html[:match.start(2)] + data + html[match.end(2):], encoding="utf-8")
