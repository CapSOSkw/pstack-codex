# Antigravity CLI (agy)

Use [the common workflow mapping](RUNTIME.md). Invoke `/pstack:poteto-mode`, `/pstack:next` or `/pstack:<name>`. For print mode use `agy -p "/pstack:poteto-mode ..."` with slash expansion enabled. Use the plugin's absolute root from the loaded skill or the enabled entry in `agy plugin list --json`.

## Tools

- Map `Task` to `invoke_subagent` when exposed. Check the session roster and tool schema. The plugin registers `poteto-agent` and `comment-sicko`. Use `agy agent` to check discovery. Pass the corresponding persona file in the brief if the tool only offers generic workers. Use `send_message` and `manage_subagents` as exposed. Respect nesting limits. A worker cannot grant itself more access than the parent.
- Use the host's planning or task facilities for the checklist. Map `AskQuestion` to `ask_question` when offered. In print mode respect non-interactive permissions. Neither `--mode plan` nor a read-only instruction proves sandbox isolation. Omit Cursor-only fields, including `environment`, `cloud_base_branch` and `run_in_background`. Use the active tool's actual schema to request work and observe completion.
- Check `agy models` for full IDs and the invocation schema for per-worker selection. A session `--agent`, `--model` or `--effort` flag does not establish subagent support. Use [AGY role settings](docs/model-routing.md) only where supported. Never submit Codex or Claude defaults as AGY model tiers.
- For CLI/UI checks use available terminal, browser and project harnesses. Only use connected MCP tools. Use a verified scheduler for persistent work, otherwise keep the loop in-session and leave a resume note. For `make-bot-ui` require a reviewed existing endpoint with a bounded request schema. The Codex bridge launches Codex and must not be used to represent AGY execution.

## Paths and recovery

- Workspace skills use `.agents/skills/`. Personal skills use `~/.gemini/config/skills/`. Route model settings to `~/.gemini/config/pstack-models.md`. Never write Cursor rules or Codex settings.
- For `recall` and `session-pickup`, use current-project history, a user-selected conversation, a scoped resume artifact or a pushed branch. The operator can resume a known conversation with `agy --conversation <id>`. `agy conversations list` provides an inventory, not transcript evidence. Do not read private internal stores or infer scope from a title. For eval, collect authorized per-trial tool events or transcripts that establish what each worker read. If unavailable, report adherence unverified.
- Host audit: run `bash <plugin>/scripts/worktree-audit.sh --host agy [-b <ref>] [repo]`. This omits Codex transcript discovery. Check workspace activity via the current project's records and operator before clearing any `verify-activity` hold. Keep unverified worktrees.
