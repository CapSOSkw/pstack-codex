#!/usr/bin/env python3
"""Exercise real local plugin installs in a disposable profile. No model calls."""
import json
from contextlib import contextmanager
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import threading
import time

ROOT = Path(__file__).resolve().parents[1]
PACKAGE = ROOT / "plugins/pstack"
SKILLS = {p.parent.name for p in (PACKAGE / "skills").glob("*/SKILL.md")}
AGENTS = {"poteto-agent", "comment-sicko"}
VERSION = json.loads((PACKAGE / ".codex-plugin/plugin.json").read_bytes())["version"]


def require(condition, message):
    if not condition:
        raise RuntimeError(message)


@contextmanager
def profile():
    home = Path(tempfile.mkdtemp(prefix="pstack test ")).resolve()
    try:
        yield home
    finally:
        # Codex can briefly retain an open directory handle after the CLI exits.
        for attempt in range(10):
            try:
                shutil.rmtree(home)
                break
            except OSError as exc:
                if getattr(exc, "winerror", None) not in {32, 145} or attempt == 9:
                    raise
                time.sleep(0.4)


def codex_catalog(cli, cwd, env):
    with subprocess.Popen([cli, "app-server"], stdin=subprocess.PIPE, stdout=subprocess.PIPE,
                          cwd=cwd, env=env, encoding="utf-8") as proc:
        def send(method, params, request_id=None):
            data = {"method": method, "params": params}
            if request_id is not None:
                data["id"] = request_id
            proc.stdin.write(json.dumps(data) + "\n")
            proc.stdin.flush()

        timer = threading.Timer(45, proc.kill)
        timer.start()
        try:
            send("initialize", {"clientInfo": {"name": "pstack-test", "version": "1.0"}}, 1)
            for line in proc.stdout:
                reply = json.loads(line)
                if "error" in reply:
                    raise RuntimeError(reply["error"])
                if reply.get("id") == 1:
                    send("initialized", {})
                    send("skills/list", {"cwds": [str(cwd)], "forceReload": True}, 2)
                if reply.get("id") == 2:
                    data = reply["result"]["data"][0]
                    require(not data["errors"], data["errors"])
                    return [s for s in data["skills"] if s["name"].startswith("pstack:")]
            raise RuntimeError("No skills/list response")
        finally:
            proc.stdin.close()
            try:
                proc.wait(timeout=8)
            except subprocess.TimeoutExpired:
                proc.kill()
            timer.cancel()


def test_host(host):
    cli = shutil.which(host)
    require(cli, f"{host} is missing from PATH")
    with profile() as home:
        env = dict(os.environ, HOME=str(home), USERPROFILE=str(home), CODEX_HOME=str(home / ".codex"),
                   GEMINI_CLI_HOME=str(home), XDG_CONFIG_HOME=str(home / ".config"),
                   XDG_CACHE_HOME=str(home / ".cache"), XDG_DATA_HOME=str(home / ".local/share"),
                   LOCALAPPDATA=str(home / "local"), APPDATA=str(home / "roaming"))
        (home / ".codex").mkdir()

        def run(*args):
            return subprocess.check_output([cli, *args], env=env, cwd=home, timeout=60, encoding="utf-8")

        if host == "agy":
            report = json.loads(run("plugin", "validate", str(PACKAGE), "--strict", "--json"))
            require(report["components"]["skills"] == len(SKILLS), report)
            require(not json.loads(run("plugin", "list", "--json")), "Expected an empty temporary profile")
            run("plugin", "install", str(PACKAGE))
            item, = json.loads(run("plugin", "list", "--json"))
            require(item["name"] == "pstack" and item["enabled"] and item["version"] == VERSION, item)
            require(set(item["agents"]) == AGENTS and set(run("agent").splitlines()) == AGENTS,
                    "AGY agent registration failed")
            require(set(item["skills"]) == SKILLS, "AGY skill catalog mismatch")
            installed = Path(item["path"])
        else:
            run("plugin", "marketplace", "add", str(ROOT))
            run("plugin", "add", "pstack@capsoskw-pstack")
            catalog = json.loads(run("plugin", "list", "--marketplace", "capsoskw-pstack", "--json"))
            item, = catalog["installed"]
            require(item["enabled"] and item["version"] == VERSION, item)
            entries = codex_catalog(cli, home, env)
            require({s["name"] for s in entries if s["enabled"]} == {"pstack:" + n for n in SKILLS},
                    "Codex skill catalog mismatch")
            installed = Path(entries[0]["path"]).parents[2]

        require(installed.resolve().is_relative_to(home), "Unexpected installation directory")
        for source in PACKAGE.rglob("*"):
            if source.is_file():
                rel = source.relative_to(PACKAGE)
                require((installed / rel).read_bytes() == source.read_bytes(), f"{host} changed {rel}")
        print(f"{host}: {VERSION}, {len(SKILLS)} skills, installed package verified.")


if __name__ == "__main__":
    require(not any(PACKAGE.rglob("node_modules")), "Run with a dependency-free plugin tree")
    for target in sys.argv[1:] or ["codex", "agy"]:
        require(target in {"codex", "agy"}, "Use codex or agy")
        test_host(target)
