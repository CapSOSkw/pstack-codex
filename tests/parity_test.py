"""Exercise parity on a disposable copy, including changes with identical file counts."""
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest


class ParityTests(unittest.TestCase):
    def test_drift(self):
        source = Path(__file__).resolve().parents[1]
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            for name in ("scripts", "plugins"):
                shutil.copytree(source / name, root / name, ignore=shutil.ignore_patterns("node_modules"))
            for name in ("UPSTREAM.json", "upstream-inventory.json"):
                shutil.copy(source / name, root)

            def check(expected):
                result = subprocess.run([sys.executable, "-B", "scripts/parity.py"],
                                        cwd=root, capture_output=True, text=True)
                self.assertEqual(result.returncode, expected, result.stdout + result.stderr)

            check(0)
            mode = root / "plugins/pstack/skills/poteto-mode"
            for path in ("playbooks/eval.md", "SKILL.md", "worker.md"):
                target = mode / path
                original = target.read_bytes()
                target.write_bytes(original + b"drift")
                check(1)
                target.write_bytes(original)
            (mode / "playbooks/orchestrate.md").write_bytes(b"stale")
            check(1)


if __name__ == "__main__":
    unittest.main()
