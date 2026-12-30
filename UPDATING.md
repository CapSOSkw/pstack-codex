# Updating pstack

Start in a clean checkout. The importer writes the managed files, prunes removed upstream paths and leaves the three local extensions in place. Use a separate checkout for the upstream Git objects. Nothing requires a merge of the two repository layouts.

```powershell
git clone --no-checkout https://github.com/cursor/plugins.git ../cursor-plugins
git -C ../cursor-plugins fetch origin main
$old = (Get-Content UPSTREAM.json -Raw | ConvertFrom-Json).commit
$new = git -C ../cursor-plugins rev-parse origin/main
git -C ../cursor-plugins diff --stat $old $new -- pstack
git -C ../cursor-plugins diff $old $new -- pstack/skills/poteto-mode
```

Review the diff, new capabilities and any new scripts before importing. The optional `scripts/check-upstream.sh` uses an existing `upstream` remote. For the current pin, `git -C ../cursor-plugins rev-parse "${old}:pstack"` must equal `UPSTREAM.json`'s tree.

```powershell
python scripts/upstream.py ../cursor-plugins $new
```

The importer reads the exact Git tree, checks each blob, inserts the shared host instruction in the top-level skills, and writes the inventory and pin. It generates the native poteto-agent definition from the archived original. Keep platform changes in `RUNTIME.md`, `CODEX.md`, `AGY.md` and the host helpers. Review new explicit invocation policies, agent metadata, model defaults, matching dependency locks, executable bits and permission-sensitive steps. Update both native manifests to the same version, then refresh the catalog and release notes.

```powershell
python scripts/parity.py --report | Set-Content FILE-COVERAGE.md -Encoding utf8NoBOM
python scripts/parity.py
python scripts/validate.py
node scripts/check-pstack-docs.mjs
python tests/parity_test.py
python scripts/test-hosts.py
```

Keep the installer version in `package.json` in sync with the plugin version, replacing the build separator `+` with `-` for npm. Run `npm test` to check the complete packed file list, and set `PSTACK_TEST_INSTALLER=1` with both CLIs on PATH to run the migration, rollback and uninstall scenario in a disposable profile.

Run the [helper suites](INTEGRATION-TESTS.md) in a disposable copy. Keep dependencies outside the release directory. Compare the resulting inventory tree with `git -C ../cursor-plugins rev-parse "${new}:pstack"`. A new upstream revision is compatible only after its platform mappings and checks have been reviewed.
