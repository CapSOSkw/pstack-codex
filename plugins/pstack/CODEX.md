# Codex

Use [the common workflow mapping](RUNTIME.md). User invocations are `$pstack:poteto-mode`, `$pstack:next` and `$pstack:<name>`. A standing instruction applies within the task. For opt-in persistence in a project see [standing mode](docs/standing-mode.md).

## Tools

- Map `Task` to the available Codex collaboration tools (`spawn_agent`, messaging, follow-up, wait). Use a named custom agent only when exposed. Otherwise pass the absolute path of `agents/poteto-agent.md` or `agents/comment-sicko.md` to the generic worker. Optional TOML templates in `codex-agents/` can be copied to the user's Codex agents directory on request. Preserve local edits.
- Omit Cursor-only fields like `run_in_background`, `cloud_base_branch`, `environment` and `readonly`. Give read-only agents explicit limits and check their results and Git state. Use a real sandbox when required. Pass approved model and effort separately if supported. Use a fresh context when a full fork disallows overrides. Never lower permissions controls to run a step.
- Use the available plan tool for the checklist and supported heartbeat or project automations only for authorized persistent wakes. Verify saved state. A paused automation or an active-turn wait cannot establish future delivery. For `make-bot-ui` see the [Codex bridge](skills/make-bot-ui/codex.md).

## Paths and recovery

- Use `.agents/skills/` in a workspace and `~/.agents/skills/` for personal skills. Use the loaded plugin root for packaged content. Personal role pins live in `$CODEX_HOME/pstack-models.md` (default `~/.codex/pstack-models.md`).
- For `recall`, `session-pickup`, eval and history mining, use host-provided workspace history or `$CODEX_HOME/sessions/YYYY/MM/DD/*.jsonl`. Read the first record only until `session_meta.payload.cwd` matches the authorized workspace or the exact trial worktree. Ignore unrelated sessions. Verify the tested revision and actual tool events. An earlier summary alone cannot prove an eval.
- Host audit: run `bash <plugin>/scripts/worktree-audit.sh [-b <ref>] [repo]` with Git, jq and ripgrep. Check active and pinned work independently. Keep unknown, dirty, unpreserved and in-use worktrees.
