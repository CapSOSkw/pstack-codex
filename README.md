# pstack for Codex and Antigravity CLI

[中文指南](README.zh-CN.md) · [Skill catalog](plugins/pstack/README.md) · [Parity](PARITY.md) · [Test evidence](INTEGRATION-TESTS.md)

This fork of [ScriptedAlchemy's Codex port](https://github.com/ScriptedAlchemy/pstack-codex) ships [Lauren Tan's pstack 0.15.51](https://github.com/cursor/plugins/tree/af458a9b16b38f5777f6961c27cd628910380dfa/pstack) in one installable directory. Its 63 skills include all 36 upstream commands, 24 principles, and the local `next`, `automate-maintainer` and `automate-team` extensions. All 22 playbooks and the worker brief match the [pinned source](UPSTREAM.json) byte for byte.

## Install or upgrade with npx

Use Node.js 20+, npm, Git and at least one of `codex` and `agy` on PATH. The installer runs from this GitHub repository. It detects both clients on Windows, macOS and Linux. Start a new session after installation.

```sh
npx github:CapSOSkw/pstack-codex
```

Use the same command to migrate older installs. Append `--dry-run` to preview changes, `status` to check, `update` to refresh or `uninstall` to remove the managed install. To pin a revision, append `#<commit>` to the repository name. To run a local checkout use `node bin/pstack-install.mjs`.

- The installer recognizes this fork's `pstack@capsoskw-pstack`, ScriptedAlchemy's `pstack@pstack-codex` and this fork's standalone AGY package. It backs up installed files under `~/.pstack/backups/`, checks the new installation and retires the old Codex plugin. Previous marketplace registrations, source checkouts and personal role settings remain. Local plugin edits stay in backups. Uninstall does not reactivate old plugins.
- `~/.pstack/npx/` holds a durable local marketplace. Codex loads `pstack@pstack-npx` from its native cache. AGY shares this runtime via a Windows junction or a Unix directory symlink. With AGY alone it links to the local package. Rerun the installer after adding another CLI. Use npx for subsequent changes in the same profile and `CODEX_HOME` so the shared link remains valid.
- The installer stops on unrecognized or disabled installations and prevents downgrades. It attempts rollback on installation errors and reports the recovery directory. Windows was tested with both native clients. macOS hardware has not been tested.

## Optional independent installations

Choose this alternative only for independently managed installations. Run the commands for the desired host from the repository root. Start a fresh session after installation. Use a clean plugin directory without test-only `node_modules`.

### Codex

```sh
codex plugin marketplace add .
codex plugin add pstack@capsoskw-pstack
codex plugin list --marketplace capsoskw-pstack --json
```

For a published revision, replace `.` with `CapSOSkw/pstack-codex`. The marketplace points at `plugins/pstack`. Verify the installed version before relying on an upgrade.

### AGY

```sh
agy plugin validate ./plugins/pstack --strict
agy plugin install ./plugins/pstack
agy plugin list --json
agy agent
```

The local Bash installers are `bash scripts/install.sh codex` and `bash scripts/install.sh agy`. They require Python 3.11+ for preflight. The native CLI commands above work in PowerShell too.

## Use

| Task | Codex | Antigravity CLI |
|---|---|---|
| Route work | `$pstack:poteto-mode` | `/pstack:poteto-mode` |
| Suggest one follow-up | `$pstack:next` | `/pstack:next` |
| Configure role models | `$pstack:setup-pstack` | `/pstack:setup-pstack` |
| Browse workflows | `$pstack:poteto-help` | `/pstack:poteto-help` |

Try `$pstack:poteto-mode Trace how this project chooses its model. Read only. Cite the relevant files.` In AGY start the same request with `/pstack:poteto-mode`. The explicit [next skill](plugins/pstack/skills/next/SKILL.md) drafts a prompt without carrying it out.

The upstream routing and verification rules now replace the fork's old task shortcuts and default verification tiers. The retired Orchestrate playbook has been removed. Large, cross-cutting and unattended efforts route to `figure-it-out`. State any limits on commits, PRs, automation and other actions in the task. The [shared adapter](plugins/pstack/RUNTIME.md) maps Cursor terms to [Codex](plugins/pstack/CODEX.md) or [AGY](plugins/pstack/AGY.md). [Role settings](plugins/pstack/docs/model-routing.md) remain separate. Installing does not activate external services or change model pins.

## Verify

```sh
python scripts/validate.py
python scripts/parity.py
node scripts/check-pstack-docs.mjs
python scripts/test-hosts.py
```

The last command installs in temporary CLI profiles and checks both catalogs without model calls. Pass `codex` or `agy` to test a single host. See [integration checks](INTEGRATION-TESTS.md) for optional dependencies and [updating](UPDATING.md) for the reproducible import.

[MIT license](LICENSE). This independent port retains upstream attribution.
