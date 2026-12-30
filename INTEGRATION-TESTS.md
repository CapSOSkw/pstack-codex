# Integration verification

## Shared npx installer 0.15.51+capsoskw.2

On Windows, Node 24.24.0 with npm 11.11.0, Codex CLI 0.180.0 and AGY 1.6.6 were tested in disposable profiles. Run `npm test` with `PSTACK_TEST_INSTALLER=1` and Python 3 available to include the native migration scenario. Without that setting, the tests run offline package and argument checks and skip the native install.

- Both historical Codex checkouts (`c162d53` and `7f3b752`) migrated with a standalone AGY installation. The new plugin appeared once in the Codex catalog, and AGY's enabled entry resolved to that same runtime directory with 63 skills. Both personal model files and the original source directories survived.
- The npm archive included the hidden manifests and all 739 plugin files. A local npx run covered preview, install, repeated update and uninstall. Tests also covered adding either client after initially installing only the other one, detecting unrelated AGY files and refusing a downgrade.
- A test release with a renamed agent passed AGY package validation but failed the expected agent roster check after installation. The installer restored the previous marketplace, plugin and link. A subsequent valid update succeeded.
- A Linux fixture in WSL exercised the Unix directory symlink with a simulated AGY CLI. This did not test native macOS or Linux client discovery. No real model requests or changes to the operator's installed plugins were made.

## 2026-12-30 — dual-host release 0.15.51+capsoskw.1

The [source pin](UPSTREAM.json) resolves to the Git tree `defc4895e1ba72b7192d051a9560ee9d0c6ad363`. The inventory reconstructed the same tree. All 643 blobs passed, with the exact insertion described in [PARITY.md](PARITY.md) for 60 skill entrypoints. A second import left all 739 package files identical. A separate comparison against the upstream Git archive confirmed all 22 playbooks, the worker brief and helpers. The negative test rejects changes to the dispatcher, Eval, worker brief and an extra stale playbook.

### Native Windows installations

- Codex CLI 0.180.0 registered the local marketplace in a temporary profile and enabled the plugin. The app server's `skills/list` returned all 63 enabled pstack skills without loader errors, including `pstack:next`.
- Antigravity CLI 1.5.30 passed strict validation without findings. A disposable installation reported 63 skills and both agents. `agy agent` listed `poteto-agent` and `comment-sicko`.
- The installed files matched the package for both hosts. No signed-in model calls, real user configuration changes, scheduled wakes, live PR mutations, cross-vendor reviews or external service deliveries were part of these checks.

Run `python scripts/test-hosts.py` with both CLIs on PATH and no dependencies in the plugin directory. This creates temporary profiles. `python scripts/test-hosts.py agy` and `python scripts/test-hosts.py codex` select one host.

### Helper verification

The POSIX suites ran in a disposable Ubuntu 24.04 WSL copy with Node 22.22.0 and Bun 1.3.5. The statechart suite also ran with Java 17 and checksum-verified TLC 1.7.4. These are the final counts per suite, with repeat runs excluded.

| Suite | Passed | Failed | Skipped |
|---|---:|---:|---:|
| Host configuration, docs, worktrees, bridge, ledger, logging and runtime fixtures | 23 | 0 | 2 optional live Codex checks |
| Statechart including TLA+, rendering and Lean fixtures | 506 | 0 | 18 live Lean checks |
| PR watcher | 54 | 0 | 0 |

TypeScript checking, the parity mutation test and the documentation checker passed. The TLC tests include a comparison against 4,000 generated configurations. Live Lean requires a Lean 4.34.1 toolchain with `LEAN_SYSROOT` set.

The full upstream test harness has POSIX dependencies. On native Windows the watcher's shell mock timed out, statechart fake Java launchers hit `spawn EFTYPE`, and a pipeline assertion compared a Windows backslash with a literal slash. The same upstream suites passed under WSL. These tests remain unchanged to preserve source parity.

On native Windows, Node 22.22.0 ran `statechart.ts` on the bundled Counter spec with Temurin 17 and TLC 1.7.4. TLC reached four states and three steps. Both `chart.mmd` and `report.md` matched the upstream fixtures byte for byte. The temporary runtimes used for that check were separate from the machine's default Node 22.16.0. See the [statechart runtime requirements](plugins/pstack/skills/statechart/SKILL.md).

### Reproduce

In a disposable checkout, install Python 3.11+, Node 22.18–22.x or 23.6+, npm, Bun, Git, Bash, jq and ripgrep. Run `bun install --frozen-lockfile` in `plugins/pstack/skills/poteto-mode/scripts` and `plugins/pstack/skills/statechart/scripts`. Provide `TLA2TOOLS` and `JAVA` for live TLC. Run `bash scripts/test.sh` from the root. Render tests use npm to populate the test user's cache. The two opt-in live Codex tests have separate controls in `tests/runtime/runtime.test.mjs`.

The results below are historical observations of earlier releases.

## Observed on 2026-10-23 (America/Los_Angeles)

Ported upstream 0.15.32 at `e73df471cd4bd918367e99f3dd9c51bd53ddf5f0` using the pstack-only update procedure. Added Codex entrypoints for `$statechart` and `$ketchup-video`, and reconciled all upstream changes since 0.15.29.

- Package validation covers 60 skills and all 200 upstream files. Documentation checks resolve 258 relative links and name all 36 commands in the guide. Both new skill entrypoints pass skill-creator validation.
- 28 Node helper tests pass; two optional host tests remain skipped. This includes native and simulated GNU timestamp handling with spaced session paths, exact workspace ownership, and the cached-ref-only audit.
- All 82 Bun tests and TypeScript checks pass. The initial run hit subprocess/test deadlines under concurrent setup load; the complete suite passed on retry with a 30-second per-test limit.
- Statechart validation used TLC 1.7.4 (checksum verified), Java 25, and the pinned Pele/resvg renderer. Across the full run and targeted reruns, 140 distinct cases passed. Ten cases require unavailable mise, font, or Linux facilities and remain skipped. The initial run exposed macOS temporary-path aliases in fixture assertions and Linux-only `LD_PRELOAD` tests; fixtures now canonicalize paths and gate the preload tests by platform. All 13 path-related failures passed on rerun.
- The statechart renderer produced a PNG from the bundled upload chart, and the output was visually inspected.
- This is source-package and local-helper validation. No fresh Codex installation, model-driven video generation, live forge mutation, or scheduled service delivery was tested. The maintainer/team additions are unchanged.

## Observed on 2026-10-20 (America/Los_Angeles)

Ported upstream 0.15.29: `$sharpen` now rewrites a prompt without executing the task, with matching help and guide text.

- Package validation passed for 58 skills and all 172 upstream files; documentation checks passed.
- 27 Node tests passed, with two optional host tests skipped. All 68 Bun tests and TypeScript checks passed. Three Bun tests timed out at the default five seconds on the first run; the complete Bun suite passed with a 30-second per-test limit.
- The quality delta reported no regressions. The graph test gate identified only documentation headings without test links; documentation checks cover those links, not model behavior.
- This run did not validate model-driven prompt rewriting in a fresh Codex task or live external integrations.

## Observed on 2026-10-19 (America/Los_Angeles)

Ported upstream 0.15.28 at `d457567` into the Codex source checkout.

- Package checks found 58 skills and mapped all 172 upstream files. The docs checker resolved 254 relative links and found all 34 commands in the guide. Its fixture rejects missing links, unknown skills, and undocumented model defaults.
- 27 Node fixture tests and 68 Bun tests passed; two optional host tests stayed skipped. The watcher, orchestration helpers, and fenced-plan tests passed TypeScript checks.
- Worktree audit fixtures cover `origin/HEAD`, an explicit base, the `origin/master` fallback, an invalid base, and the no-fetch guarantee, alongside the existing untracked-work and session-ownership checks.
- All nine custom maintainer/team files matched their pre-port hashes. Model preferences outside the plugin were not edited.
- This validates the source package and local helpers. It does not test live forge mutations, scheduled delivery, or model-driven execution of the new formal verification workflows. No plugin installation or external-service mutation was part of this source update.

## Observed on 2026-10-11 (America/Los_Angeles)

Validated the source checkout at upstream 0.15.17 with `codex-cli 0.162.1`.

- Package validation found 54 skills and counterparts for all 165 upstream files. All 28 touched skill entrypoints passed skill-creator validation; bundled Markdown links resolved.
- The combined suite passed 25 Node fixture checks and 52 Bun tests, plus TypeScript validation. The native sandbox test remained opt-in and was not rerun.
- Two fresh read-only Codex sessions loaded the scoped instruction marker. The persona review identified the exact narrating comment and routed the read-only question to Investigation; fixture files remained unchanged.
- A bounded offline Codex evaluation exercised `$ketchup` and the maintainer/team workflow against synthetic chat and roster data. It kept an earlier release hold and toolbar decision visible, excluded agent-owned documentation work from action items, retained a specialized active owner, excluded the bot and inactive maintainer, and withheld private conventions and unsupported consensus. This is a workflow smoke check, not validation against real maintainer history.
- Temporary test dependencies and disposable fixture directories were removed after validation. This run did not install the updated plugin or mutate external services.

## Observed on 2026-09-17 (America/Los_Angeles)

| Area | Evidence | Result / remaining boundary |
|---|---|---|
| Installed plugin | Installed cache compared with source; fresh Codex session loaded an installed skill | Passed; restart/start a new task after reinstall |
| GitHub PR watcher | Read-only `--status-only` query against `cursor/plugins#389` retrieved head, reviews and live CI | Passed; no comment, mutation or merge performed |
| Native scheduler configuration | Created a paused current-task heartbeat, viewed it, then deleted it; deletion acknowledged | Passed for configuration lifecycle only; not timed delivery |
| Bot UI | In-app Browser filled the actual local form and submitted a dry run; response reported 51 characters | Passed without external writes |
| Bot execution | Local HTTP bridge launched authenticated `codex exec`, returned HTTP 200 and a summary of a harmless tree-planting fixture | Passed; server stopped afterward |
| Bridge failure controls | Real HTTP requests and controlled subprocess fixtures | Schema, body bounds, origin/host/authentication, rate/concurrency, child failure and timeout checks |
| Benny polling ledger | Separate CLI processes and fixture messages | Durable state, locking, duplicate handling, paging, delayed verdicts and ambiguous-action handling; not live Slack |
| Personas and standing instructions | Fresh Codex CLI session with installed persona and temporary scoped `AGENTS.md` | Read-only review found fixture comment and selected Investigation; source fixture unchanged |
| Worker isolation | Temporary Git repository and worker worktree | Worker commit and files stayed off parent branch |
| Native read-only sandbox | Actual native sandbox attempted `touch` in a temporary fixture; OS returned `Operation not permitted`, exit 1, and no file was created | Passed on the tested macOS host; not a guarantee for full-access child configurations |

No test contacted Grokbot. No production Slack message, tracker issue, PR merge,
or persistent test server was created. The paused scheduler fixture was removed.
