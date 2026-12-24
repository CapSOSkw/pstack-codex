# pstack for Codex · CapSOSkw

[中文使用指南](README.zh-CN.md) · [Plugin reference](plugins/pstack/README.md)

This fork builds on [ScriptedAlchemy’s Codex port](https://github.com/ScriptedAlchemy/pstack-codex). It keeps the 0.15.36 source baseline, assigns [models by role](plugins/pstack/docs/model-routing.md) and scales [verification](plugins/pstack/docs/verification.md) to the risk of each change.

A Codex-native adaptation of [Lauren Tan's pstack](https://github.com/cursor/plugins/tree/main/pstack), preserving its workflows, playbooks, principles, and agent personas while adapting host-specific execution to Codex. This is an independent port, not an official Cursor or OpenAI plugin.

The plugin lives in `plugins/pstack`; `.agents/plugins/marketplace.json` makes this repository a native Codex marketplace. Read the [runtime contract](plugins/pstack/CODEX.md), [port coverage and runtime boundaries](PARITY.md), and [per-file source coverage](FILE-COVERAGE.md). Tool availability depends on the Codex host, permissions, and connected integrations. No credentials are bundled.

## Install

Install from GitHub with a Codex build that supports `codex plugin`. Use only one pstack provider per session to avoid duplicate skill names.

```sh
codex plugin marketplace add CapSOSkw/pstack-codex
codex plugin add pstack@capsoskw-pstack
```

Start a new Codex task and invoke `$pstack:poteto-mode` or `$pstack:next`.

### Alternative local installation

To validate and install from a local checkout instead, use Git and Python 3.11+.

If your shell defaults to an older Python, set `PSTACK_PYTHON` to the Python 3.11+
executable when running the installer (for example,
`PSTACK_PYTHON=/opt/homebrew/bin/python3.13 ./scripts/install.sh` on a matching
Homebrew installation).

```sh
git clone https://github.com/CapSOSkw/pstack-codex.git
cd pstack-codex
./scripts/install.sh
```

The script validates the package, registers this checkout as the `capsoskw-pstack` marketplace, and installs `pstack@capsoskw-pstack`. It does not edit your Codex configuration by hand or overwrite personal agent definitions. Start a new Codex task and invoke `$pstack:poteto-mode`. Use `$pstack:setup-pstack` only if you want to inspect or override the role defaults. Most pstack skills are intentionally explicit-only; invoke them with `$pstack:<skill-name>`, such as `$pstack:interrogate`. Ask to use `$poteto-mode` as a standing instruction for the current task when you want the orchestration workflow. Repository-local skills belong under `.agents/skills`, not `.codex/skills`.

Use [`$pstack:next`](plugins/pstack/skills/next/SKILL.md) to get one next step and a prompt you can edit and send. Add a focus such as `$pstack:next verification`. The skill reads the current thread and relevant local evidence, then stops at advice.

Use `$automate-maintainer sokra, alex for owner/repo` to draft conventions from named GitHub users. Use `$automate-team owner/repo` to discover active core contributors and mine their code, reviews, and design discussions into a team mode. Both workflows keep evidence and ownership explicit; they create skills without posting or acting as the people studied.

### Optional agents

Optional named custom agents are provided in `plugins/pstack/codex-agents`. Review these before copying them into `~/.codex/agents`; the workflows also support generic workers loaded with the corresponding persona instructions, so copying agents is not required. Run `setup-pstack` to configure role preferences. External integrations require their own setup. Hooks, MCPs, and external automation services are not automatically invented or enabled: consult the runtime contract and workflow setup instructions for the actual supported equivalents.

## Verify and develop

```sh
./scripts/validate.sh
```

The documentation checker in `scripts/test.sh` also checks skill names, relative links, anchors, and model defaults against the shipped tree.

The portable validator checks the marketplace, manifest, all skill entry points, invocation policies, relative runtime links, agent TOML, and every file in the pinned upstream inventory. Run `python3 scripts/parity.py --report` for a per-file retained/adapted/replaced report. Runtime-dependent integrations still need an authenticated end-to-end test in the target host; structural checks do not prove external-service delivery.

The [integration test report](INTEGRATION-TESTS.md) separates live host/service
proof from fixture coverage. Run `bash scripts/test.sh` for the combined suite
after installing the Bun helper dependencies below. The bot UI ships a tested
loopback HTTP-to-Codex bridge, and Benny ships a tested durable polling ledger;
neither starts automatically on installation.

Helper-script tests require Bun and Node 22.15 or later. The statechart suite also exercises TLC/Java and Pele PNG rendering when their dependencies are available; unavailable optional dependencies are reported as skipped tests. Run `node plugins/pstack/skills/statechart/scripts/statechart.mjs --help` for setup, including `TLA2TOOLS` and `JAVA` overrides. Rendering downloads pinned npm packages into the user cache, outside the plugin.

Install the Bun test dependencies:

```sh
cd plugins/pstack/skills/poteto-mode/scripts
bun install --frozen-lockfile
bun test watch-pr check-plan.test.ts
bun run typecheck
node --test check-plan.test.mjs worktree-audit.test.mjs
```

Before reinstalling a modified local plugin, use Codex's `plugin-creator` skill cachebuster/reinstall flow; then run `./scripts/install.sh` and start a new task. Keep the published version updated when shipping changes so existing installations do not reuse stale caches.

Move test-only `node_modules` outside the plugin directory before installation;
the installer refuses to package it. Remove temporary test dependencies after validation; do not commit or distribute them.

## Source baseline

[UPSTREAM.json](UPSTREAM.json) records the original source for attribution and inventory checks. Installation and local validation do not sync upstream.

## License and attribution

MIT. Original pstack copyright © 2026 Lauren Tan; original license is retained in [LICENSE](LICENSE) and the plugin. Codex adaptation changes are distributed under the same license. Upstream version: 0.15.36, source commit `236e5481d05cbadc315b374a5de54971858c27bb`.
