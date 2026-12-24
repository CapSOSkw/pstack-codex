---
name: setup-pstack
description: Inspect pstack role assignments and configure optional per-role overrides or Codex agents. Use for setup-pstack and questions about pstack model settings.
---

Before following this workflow, read [the Codex runtime contract](../../CODEX.md) and [model routing](../../docs/model-routing.md).

# Set up pstack for Codex

## 1. Inspect

Use the [shared defaults](../../docs/model-defaults.json) and the active Codex home's optional `pstack-models.md`. Show the effective assignments and any unsupported choices. A settings question needs only a preview. No setup is required to use the built-in assignments. Leave the parent model and Codex's own config untouched.

## 2. Review overrides

Keep saved pins, panel order, comments and unrelated lines. Only edit requested roles. Resetting a role restores its built-in assignment. The helper splits a legacy combined feature and refactoring pin when either role changes. Do not save the built-in defaults as pins. Check availability separately from configuration.

## 3. Save only requested changes

Use the bundled [configuration helper](scripts/configure.mjs) from this skill's absolute directory. Set `skill_dir` to the directory containing this SKILL.md. The helper runs locally with Node.js and no packages. Pass a JSON patch on standard input. A missing field leaves that setting alone. A role value of `null` removes the pin. For example, to preview a reset of the feature and refactoring roles to their separate defaults:

```sh
printf '%s\n' '{"roles":{"feature":null,"refactoring":null}}' | node "$skill_dir/scripts/configure.mjs"
```

Use `{}` to inspect the current settings. Preview checks syntax and reports the path, effective assignments, pins, change flag and digest without writing. Check concrete model and effort choices against the host separately. If the user has authorized those changes, rerun the same patch with `--apply <preview digest>` and read the resulting file back. A stale digest requires a new preview. Never apply the example blindly. If Node is unavailable, preserve unrelated lines, check the file has not changed since preview, write a private temporary file beside the original and rename it atomically. Leave symlinks, mixed line endings, invalid UTF-8 and conflicting edits untouched. If the helper rejects an input, report the issue instead of bypassing its checks. Serialize writes to this file. The digest detects a stale preview but does not lock out concurrent editors.

## 4. Optional named agents

Only when requested, copy `codex-agents/poteto-agent.toml` and `codex-agents/comment-sicko.toml` from the plugin root into the Codex home’s `agents/` directory. Skip identical files. Inspect and show differences before replacing an existing definition, and preserve unrelated or locally edited agents without explicit replacement permission. New sessions discover the profiles. Generic workers can still read the bundled persona prompts without installation.

## 5. Confirm

Report the assignments, changed overrides, fallback limitations, config path and any agent files actually installed. Explain that model selection is checked again at dispatch. Setup alone cannot verify a spawn.

Offer `$create-verification-skill` once when the repository lacks a real-surface harness. Offer `$create-formal-verification-skill` once for a property worth checking under explicit bounds when the project lacks one. Respect a decline. Only use the [scoped AGENTS.md method](../../docs/standing-mode.md) if the user requested persistence in this repository.
