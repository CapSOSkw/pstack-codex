"""Reproduce the installed workflows from a reviewed cursor/plugins commit."""
import argparse
import hashlib
import io
import json
from pathlib import Path, PurePosixPath
import re
import subprocess
import zipfile

ROOT = Path(__file__).resolve().parents[1]
PLUGIN = ROOT / "plugins/pstack"
PIN = ROOT / "UPSTREAM.json"
INVENTORY = ROOT / "upstream-inventory.json"
# Keep marketplace and Cursor-specific metadata out of both native loaders.
RENAMED = {
    ".cursor-plugin/plugin.json": "docs/source/cursor-plugin.json",
    "plugin.json": "docs/source/agent-plugin.json",
    ".gitignore": "docs/source/cursor.gitignore",
    "README.md": "CURSOR.md",
    "agents/poteto-agent.md": "docs/source/poteto-agent.md",
}
PRELUDE = (
    b"\nBefore executing, read [the host adapter](../../RUNTIME.md) once per session. "
    b"Apply its tool, model, permission and path mappings throughout this workflow.\n"
)


def blob(data):
    return hashlib.sha1(b"blob " + str(len(data)).encode() + b"\0" + data).hexdigest()


def destination(path):
    rel = PurePosixPath(RENAMED.get(path, path))
    dest = PLUGIN / rel
    if (not rel.parts or ".." in rel.parts or "\\" in path or ":" in path
            or not dest.resolve().is_relative_to(PLUGIN.resolve()) or dest.is_symlink()):
        raise ValueError(f"Unsafe plugin path: {path}")
    return dest


def is_entry(path):
    return bool(re.fullmatch(r"skills/[^/]+/SKILL\.md", path))


def native_agent(data):
    # Neither host accepts Cursor's model slug or background flag.
    header, body = data.split(b"\n---\n", 1)
    header = re.sub(rb"\n(?:model|is_background): [^\n]+", b"", header)
    return (header + b"\n---\n\nRead the parent's absolute worker.md and RUNTIME.md paths first. "
            b"Use the supplied skill path or ../skills/poteto-mode/SKILL.md relative to this file. "
            b"Ignore Cursor cache lookup instructions.\n" + body)


def transform(path, data, *, reverse=False):
    if not is_entry(path):
        return data
    end = data.index(b"\n---\n") + 5
    if reverse:
        if not data.startswith(PRELUDE, end):
            raise ValueError(f"Missing host adapter in {path}")
        return data[:end] + data[end + len(PRELUDE):]
    return data[:end] + PRELUDE + data[end:]


def write(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    if not path.exists() or path.read_bytes() != data:
        path.write_bytes(data)


def save_json(path, obj):
    write(path, (json.dumps(obj, indent=2) + "\n").encode())


def tree_hash(rows):
    # Git trees hash ordered (mode, name, object id) records, including subtrees.
    tree = {}
    for row in rows:
        node = tree
        *parents, name = row["path"].split("/")
        for part in parents:
            node = node.setdefault(part + "/", {})
        node[name] = row

    def digest(node):
        data = bytearray()
        for key, value in sorted(node.items()):
            if key.endswith("/"):
                mode, oid = "40000", digest(value)
            else:
                mode, oid = value.get("mode", "100644"), value["blob"]
            data.extend(f"{mode} {key.rstrip('/')}".encode() + b"\0" + bytes.fromhex(oid))
        return hashlib.sha1(b"tree " + str(len(data)).encode() + b"\0" + data).hexdigest()
    return digest(tree)


def sync(repo, commit):
    def git(*args):
        return subprocess.check_output(["git", "-C", str(repo), "-c", "core.autocrlf=false", *args])

    if not re.fullmatch("[0-9a-f]{40}", commit):
        raise ValueError("Use a full reviewed commit id")
    tree = git("rev-parse", f"{commit}:pstack").decode().strip()
    rows = []
    for record in git("ls-tree", "-rz", tree).decode().strip("\0").split("\0"):
        meta, path = record.split("\t", 1)
        mode, kind, oid = meta.split()
        if mode not in {"100644", "100755"} or kind != "blob":
            raise ValueError(f"Unexpected source entry: {record}")
        row = {"path": path, "blob": oid}
        if mode == "100755":
            row["mode"] = mode
        rows.append(row)
    if not rows or tree_hash(rows) != tree:
        raise ValueError("Source tree mismatch")
    prior = json.loads(INVENTORY.read_bytes())
    old = {item["path"] for item in prior}
    files = {}
    with zipfile.ZipFile(io.BytesIO(git("archive", "--format=zip", tree))) as archive:
        for row in rows:
            path = row["path"]
            target = destination(path)
            data = archive.read(path)
            if blob(data) != row["blob"]:
                raise ValueError(f"Git archive changed {path}")
            if path not in old and target.exists() and target.read_bytes() != transform(path, data):
                raise ValueError(f"New upstream file collides with local extension: {target}")
            files[path] = transform(path, data)

    pin = json.loads(PIN.read_bytes())
    version = json.loads(files["plugin.json"])["version"]
    pin.update(commit=commit, tree=tree, version=version)
    for path, content in files.items():
        write(destination(path), content)
        if path == "agents/poteto-agent.md":
            write(PLUGIN / path, native_agent(content))
        if is_entry(path) and path != "skills/setup-pstack/SKILL.md":
            name = path.split("/")[1]
            meta = destination(path).parent / "agents/openai.yaml"
            if not meta.exists():
                write(meta, (f'interface:\n  display_name: "{name}"\n'
                             '  short_description: "Run this pstack workflow only when explicitly invoked."\n'
                             'policy:\n  allow_implicit_invocation: false\n').encode())
    for path in sorted(old - files.keys()):
        destination(path).unlink(missing_ok=True)
        if is_entry(path):
            (destination(path).parent / "agents/openai.yaml").unlink(missing_ok=True)
    for row in rows:
        if row.get("mode") == "100755":
            destination(row["path"]).chmod(0o755)
    save_json(PIN, pin)
    save_json(INVENTORY, rows)
    print(f"Synced {len(rows)} files from {commit} (pstack {version}).")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("checkout", type=Path, help="local cursor/plugins Git repository")
    parser.add_argument("commit")
    args = parser.parse_args()
    sync(args.checkout, args.commit)
