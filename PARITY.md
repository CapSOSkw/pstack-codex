# Source parity and host boundaries

[UPSTREAM.json](UPSTREAM.json) pins the commit, the `pstack/` Git tree and version. [FILE-COVERAGE.md](FILE-COVERAGE.md) maps all 643 files. Run `python scripts/parity.py` to recompute the inventory tree and verify every source blob from disk. A changed playbook, a missing file, an altered skill body or a stale file in `skills/poteto-mode/` fails the check.

| Material | What the package checks |
|---|---|
| 22 playbooks, `worker.md` and the upstream helpers | Original bytes. No local routing, extra playbooks or modified acceptance criteria. |
| 60 upstream skill entrypoints | One fixed [host instruction](plugins/pstack/RUNTIME.md) follows the original YAML header. Removing that exact insertion must reproduce the original blob including whitespace. |
| Upstream plugin manifests, README and agent settings | Kept under [docs/source](plugins/pstack/docs/source) and [CURSOR.md](plugins/pstack/CURSOR.md). Both platforms get native manifests. The installed `poteto-agent` drops the unsupported Cursor model and background fields and gets a local path instruction. |
| 3 local skills | `next`, `automate-maintainer` and `automate-team` remain separately invocable. None adds a playbook. |
| 24 engineering principles | Included in the 60 upstream skills. |
| Benny | Three additional workflow files live inside the automation pack. They are outside the plugin skill catalog. |

## Host mapping

| Capability | Codex | Antigravity CLI |
|---|---|---|
| Invocation | `$pstack:<name>` | `/pstack:<name>` |
| Workers | Codex collaboration tools, optional named profiles | Native plugin agents, `invoke_subagent` when exposed |
| Model settings | `$CODEX_HOME/pstack-models.md` | `~/.gemini/config/pstack-models.md` |
| Recovery | Workspace-matched session metadata | Active project history, selected session or resume artifact |
| Worktree audit | Host audit with scoped Codex metadata | Host audit with activity held for confirmation |
| Scheduling | Available Codex automations | Verified scheduler or in-session loop and resume note |
| Bot UI | Bundled local bridge for fixed Codex operations | Reviewed external endpoint required |

Source equality covers the engineering instructions. Each host controls permissions, available models and vendors, scheduling, browser access, MCP services and execution isolation. Native Cursor cloud machines, event delivery and private transcripts are not bundled. The [runtime mapping](plugins/pstack/RUNTIME.md) requires unsupported steps and missing evidence to remain visible. See [test evidence](INTEGRATION-TESTS.md) for what was exercised.
