# Set up pstack

In this page you install the plugin, pick which models pstack uses, and run your first task. Model setup is optional.

## Install the plugin

Register the CapSOSkw marketplace and install the plugin from GitHub.

```bash
codex plugin marketplace add CapSOSkw/pstack-codex
codex plugin add pstack@capsoskw-pstack
```

Start a new Codex task after the CLI confirms installation.

For Claude Code, use the separate [upstream pstack distribution](https://github.com/cursor/plugins/tree/main/pstack). This guide describes the Codex port.

## Pick your models

Run:

```text
$setup-pstack
```

[`$setup-pstack`](../../skills/setup-pstack/SKILL.md) previews the available choices and saves requested changes to `pstack-models.md` in `CODEX_HOME` (default `~/.codex`). No file is needed to use the [role defaults](../model-defaults.json).

Code exploration and historical investigation use `gpt-6.2-sol` at high effort. Performance optimization, refactoring and architectural design use `gpt-6.3-astra` at xhigh. Other tasks use `gpt-6.3-astra` at high. The [routing rules](../model-routing.md) explain the exact model IDs, fallback and optional overrides. Remove a saved pin to restore its role default. Use `auto` or `inherit-parent` to omit both overrides.

## Accept the verification offers, or don't

At the end of setup, `$setup-pstack` looks for a way to prove app behavior in your project, either a `verify-*` skill or an existing harness. If it finds neither, it offers once to generate one with [`$create-verification-skill`](../../skills/create-verification-skill/SKILL.md).

Say yes and it writes `.agents/skills/verify-<app>/`, a project-local skill that teaches agents to drive your app the way a user does. It proves the skill works once before handing it over. Say no and setup moves on. You can run `$create-verification-skill` yourself any time. [Verify and ship](./06-verify-and-ship.md#create-a-project-verification-skill) covers when it earns its place.

Then setup offers once to generate a formal verification skill with [`$create-formal-verification-skill`](../../skills/create-formal-verification-skill/SKILL.md), unless the project already has one. Tests check the cases someone thought to write. A formal verification skill checks one key property of your code, such as "a job never runs twice at once", in every case within a stated scope. Say yes when your code has concurrency, retries, a state machine, or a parser, where a bug is costly and tests rarely reach the case that breaks. Otherwise say no, and run it later if that changes. [Verify and ship](./06-verify-and-ship.md#prove-a-property-with-a-formal-verification-skill) covers it.

Named agents are optional. If you requested installation of their profiles, start a new task to reload them.

## Keep the cost in check

pstack spends extra tokens on subagents and review panels. That's the price of the rigor. To spend fewer:

- Review the assignments with `$setup-pstack` and override only the roles you want to change.
- Set a role to `auto` or `inherit-parent` so it runs on the chat's own model.
- Shorten a panel list. Each entry runs one subagent.
- Save `$poteto-mode` for work that needs rigor. A small, obvious edit doesn't.

## Run your first task

Pick something real but small, and describe it the way you'd describe it to a colleague:

```text
$poteto-mode add a --json flag to this command. text output stays byte-identical. verify both.
```

Check the before and after outputs on the same command. The goal is a verified local change. Commit or publish only when requested.

For continued use, ask Codex to follow poteto-mode throughout this task. Record that instruction in resume notes. No Cursor-style sticky-mode registration is installed.

Next: [Route work through `$poteto-mode`](./02-poteto-mode.md).
