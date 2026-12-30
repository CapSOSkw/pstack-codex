#!/usr/bin/env python3
"""Compare installed sources byte-for-byte with the pinned pstack Git tree."""
import json
import sys

from upstream import (INVENTORY, PIN, PLUGIN, ROOT, blob, destination, is_entry,
                      native_agent, transform, tree_hash)


def verify(report=False):
    rows = json.loads(INVENTORY.read_bytes())
    pin = json.loads(PIN.read_bytes())
    expected = {row["path"] for row in rows}
    failures = []
    if len(expected) != len(rows) or tree_hash(rows) != pin["tree"]:
        failures.append("The inventory does not reconstruct the pinned Git tree.")
    if report:
        print(f"# Upstream file coverage\n\nSource commit `{pin['commit']}`, tree `{pin['tree']}`.\n")
        print("Skill verification removes exactly one fixed adapter instruction after the YAML header.")
        print("All remaining bytes must match. The playbooks and worker instructions have no adapter insertion.\n")
        print("| Source | Installed or archived path | Check |\n|---|---|---|")
    for row in rows:
        path = row["path"]
        target = destination(path)
        try:
            data = transform(path, target.read_bytes(), reverse=True)
            if blob(data) != row["blob"]:
                failures.append(f"Content drift: {path}")
            if path == "agents/poteto-agent.md" and native_agent(data) != (PLUGIN / path).read_bytes():
                failures.append("Native poteto-agent differs from its adapter")
        except (OSError, ValueError) as err:
            failures.append(f"{path}: {err}")
        if report:
            label = "remove adapter line" if is_entry(path) else "verbatim"
            print(f"| `{path}` | `{target.relative_to(ROOT).as_posix()}` | {label} |")

    # A stale playbook or helper can still be routed even when every expected file exists.
    prefix = "skills/poteto-mode/"
    actual = {file.relative_to(PLUGIN).as_posix() for file in (PLUGIN / prefix).rglob("*")
              if file.is_file() and "node_modules" not in file.parts}
    extra = actual - expected - {prefix + "agents/openai.yaml"}
    if extra:
        failures.append("Unexpected poteto-mode files: " + ", ".join(sorted(extra)))
    if failures:
        sys.exit("\n".join(failures))
    if not report:
        count = sum(p.startswith(prefix + "playbooks/") for p in expected)
        print(f"Verified {len(rows)} upstream blobs, {count} exact playbooks and tree {pin['tree']}.")


if __name__ == "__main__":
    verify("--report" in sys.argv)
