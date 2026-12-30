#!/usr/bin/env python3
"""Portable package preflight; not a substitute for host integration testing."""
import json
import pathlib
import re
import sys
import tomllib
from upstream import PRELUDE, PIN

ROOT = pathlib.Path(__file__).resolve().parent.parent
PLUGIN = ROOT / "plugins/pstack"
errors = []


def check(ok, message):
    if not ok:
        errors.append(message)


manifest = json.loads((PLUGIN / ".codex-plugin/plugin.json").read_bytes())
agy = json.loads((PLUGIN / ".antigravity-plugin/plugin.json").read_bytes())
pin = json.loads(PIN.read_bytes())
for entry in (manifest, agy):
    check(entry["name"] == "pstack" and entry["version"].split("+")[0] == pin["version"],
          "Host release does not match the reviewed source")
check(agy["version"] == manifest["version"], "Host versions differ")
check((PLUGIN / agy["logo"]).is_file(), "Missing AGY logo")
check(json.loads((PLUGIN / "docs/source/agent-plugin.json").read_bytes())["version"] == pin["version"],
      "Upstream version mismatch")
for host in ("CODEX", "AGY"):
    adapter = host + ".md"
    check((PLUGIN / adapter).is_file() and adapter in (PLUGIN / "RUNTIME.md").read_text(encoding="utf-8"),
          f"Missing runtime mapping for {host}")
check({p.stem for p in (PLUGIN / "agents").glob("*.md")} == {"comment-sicko", "poteto-agent"},
      "Expected exactly two native agents")
roles = json.loads((PLUGIN / "docs/model-defaults.json").read_bytes())
check(set(roles) == {"codex", "agy"}, "Missing host model defaults")
for host, table in roles.items():
    check(len(table["panel"]) == 3 and len(table["judges"]) == 2,
          f"Expected three panel seats and two judge options for {host}")
marketplace = json.loads((ROOT / ".agents/plugins/marketplace.json").read_bytes())
check(manifest.get("name") == "pstack", "Plugin name must be pstack")
check(re.fullmatch(r"\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?", manifest.get("version", "")), "Invalid version")
check("hooks" not in manifest, "hooks is not a supported manifest field; use default discovery")
check(marketplace.get("name") == "capsoskw-pstack", "Wrong marketplace name")
entries = marketplace.get("plugins", [])
check(len(entries) == 1, "Expected one plugin in marketplace")
check(entries and entries[0].get("source") == {"source": "local", "path": "./plugins/pstack"}, "Wrong marketplace source")
for entry in entries:
    check(entry.get("name") == "pstack", "Wrong marketplace plugin name")
    check(entry.get("policy", {}).get("installation") == "AVAILABLE", "Wrong installation policy")
    check(entry.get("policy", {}).get("authentication") == "ON_INSTALL", "Wrong authentication policy")
    check(bool(entry.get("category")), "Missing category")
for key in ("skills", "mcpServers", "apps"):
    path = manifest.get(key)
    if isinstance(path, str):
        resolved = (PLUGIN / path).resolve()
        check(resolved.is_relative_to(PLUGIN.resolve()) and resolved.exists(), f"Missing/escaping manifest path: {key}")
for key in ("logo", "logoDark", "composerIcon"):
    path = manifest.get("interface", {}).get(key)
    if path:
        check((PLUGIN / path).is_file(), f"Missing interface asset: {path}")
skills = sorted((PLUGIN / "skills").glob("*/SKILL.md"))
inventory = json.loads((ROOT / "upstream-inventory.json").read_bytes())
source_skills = {item["path"].split("/")[1] for item in inventory
                 if re.fullmatch(r"skills/[^/]+/SKILL\.md", item["path"])}
expected_skills = source_skills | {"automate-maintainer", "automate-team", "next"}
check({skill.parent.name for skill in skills} == expected_skills,
      "Skill directories must match the reviewed upstream inventory and local additions")
for skill in skills:
    content = skill.read_text(encoding="utf-8")
    check(content.startswith("---\n"), f"Missing frontmatter: {skill}")
    check("../../RUNTIME.md" in content, f"Missing runtime contract: {skill}")
    if skill.parent.name in source_skills:
        check(content.count(PRELUDE.decode()) == 1, f"Expected one adapter instruction: {skill}")
    frontmatter = content.split("---", 2)[1] if content.startswith("---") else ""
    name = re.search(r"^name: (.+)$", frontmatter, re.M)
    check(name is not None and name[1] == skill.parent.name, f"Skill name must match its folder: {skill}")
    metadata = skill.parent / "agents/openai.yaml"
    if skill.parent.name != "setup-pstack":
        check(metadata.is_file() and "allow_implicit_invocation: false" in metadata.read_text(), f"Missing explicit invocation policy: {skill}")
for agent in (PLUGIN / "codex-agents").glob("*.toml"):
    data = tomllib.loads(agent.read_text(encoding="utf-8"))
    for key in ("name", "description", "developer_instructions"):
        check(bool(data.get(key)), f"Missing {key} in {agent}")
check((PLUGIN / "LICENSE").is_file(), "Missing upstream license")
if errors:
    print("\n".join(errors), file=sys.stderr)
    sys.exit(1)
print(f"Package preflight passed: {len(skills)} skills; marketplace, paths, policies, agents, license.")
