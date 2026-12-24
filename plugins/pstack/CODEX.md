# Codex runtime contract

Read this file before using a pstack workflow. Resolve the plugin root from the absolute path of the loaded skill: `skills/<name>/SKILL.md` is two directories below it. Resolve bundled files relative to that root, never relative to the target repository. No plugin-root environment variable is supplied automatically.

## Scope and completion

Apply these rules to every skill, playbook and worker, including steps that say to publish, start a monitor or delegate. Host and repository instructions and the user's scope govern what may run. Use the user's language for explanations and questions. Keep identifiers, commands and evidence exact.

- For a question, status check, review or plan, inspect and report. Leave files, Git state and external systems alone unless the requested deliverable requires a file or the user authorized that operation. A plan is not an implementation request.
- For an implementation request, make the scoped local edits and run appropriate checks. Protect existing changes. By default finish with the diff in place and a verification summary. Leave the index and history alone.
- Distinguish staging/committing, rewriting history, pushing, opening a PR, merging and releasing. Do only the steps covered by the request, including necessary prerequisites (e.g. publish the requested PR's branch). A commit request ends locally. A push does not authorize a PR. A PR does not authorize a merge. Require specific authorization for rewriting shared history, destructive cleanup, outbound messages and persistent automation.
- Preserve explicit limits on tests, devices, data, tools, delegation and concurrency. A request to continue autonomously changes how long to work, not those limits. Stop on a pause request. Do not repeat a granted approval. Omit unrequested follow-on work without asking. If a needed operation is blocked, finish independent work and explain the remaining decision.

## Verification

For changes, use [verification levels and evidence](docs/verification.md). Choose by impact, independently of the model settings. Respect stricter user or project checks. Bind results to the tested revision and any dirty or untracked inputs. Recheck after a change. Keep failed, blocked and untested checks visible. Report time, tokens, model and concurrency only when observed. Never infer them from planned work.

## Delegation and models

Work directly on straightforward questions and small bounded changes. Split larger work only for useful independent scopes, requested parallelism or required review. When delegation is unavailable or forbidden, do permitted steps locally and identify unmet independence requirements. A worker gets the parent's restrictions and a narrower task, never extra authority.

Before delegating, resolve the named role via [model routing](docs/model-routing.md). Use the single [role table](docs/model-defaults.json) for missing settings. A specific assignment takes precedence over a generic dispatcher. Reuse the resolved settings until the instructions, configuration or exposed capabilities change. No model override without permission. For parallel work apply [Swarm phase B](skills/swarm/SKILL.md) to the entire task, including nested calls. Reserve capacity for active work, isolate writers and serialize access to the same device or simulator.

Use the exposed collaboration tools to spawn, message, follow up, and wait. Spawns are asynchronous. Do not pass Cursor parameters such as environment, cloud_base_branch, readonly, or run_in_background. With a model override, use a fresh or bounded context fork if the host requires it. Pass an absolute instruction-file path and a bounded task. Panels larger than available capacity run in waves; preserve every requested panel entry. Use separate git worktrees for concurrent writers and pass each worker its exact working directory and branch. A Codex child does not automatically get a cloud VM or isolated checkout.

When `fork_turns: "all"` forbids model or effort overrides, use `fork_turns: "none"` with the configured overrides and put the required context and findings in the task prompt. This is a context constraint, not an unavailable model; do not silently inherit the parent model to retain full history.

For the poteto-agent persona, pass the absolute path to `agents/poteto-agent.md`. For Comment Sicko, pass `agents/comment-sicko.md`. Use named custom agents only if the current spawn schema exposes them. Read-only reviewers receive explicit no-write instructions; permissions and available MCP tools come from the host. Custom agent files omit model settings so role choices can take effect.

Do not treat a persona's no-write instructions or `sandbox_mode` default as an
independent security boundary: live parent permission overrides can be inherited
by children. For a separately sandboxed review, use a fresh `codex exec
--sandbox read-only` process and verify the actual permissions on that host.
Read-only limits writes; it does not by itself prevent reading sensitive files.

## Continuing work

Only for authorized scheduled monitoring and follow-ups, use the supported Codex automation tool and its current schema. Use a heartbeat for the current task; create a standalone scheduled project task only when requested. Record the predicate, state-file paths, scope, and notification conditions. Stay quiet on unchanged state. Inspect existing automations before creating duplicates. Never emulate persistent wakeups with a detached sleeping shell.

When creating a current-task heartbeat, supply `destination: "thread"` (or a
verified target task id) if the host requires it. Confirm the create result and
saved state. A paused create/view/delete test proves configuration handling, not
timed execution; do not report a schedule as delivery-tested until it actually runs.

During an active turn, use bounded tool waits and recheck the predicate. If scheduling is unavailable, report that limitation and save a resume capsule; do not claim a future wake is armed. Create a goal only when the user explicitly requests one. Otherwise retain the objective in the task context or authorized notes.

Store orchestration state under a user-approved project location, default `<repo>/.codex/pstack-runs/<run-name>/`. Never assume an agent store appears in the system prompt. On restart, follow [Session pickup](skills/poteto-mode/playbooks/session-pickup.md). Reconcile the ledger, current files, in-flight work and PR state before reassigning anything. An old worker ID alone proves neither activity nor completion.

## Mode and discovery

Codex does not implement Cursor's mode/reminder metadata. A request to use poteto-mode throughout a task is a standing user instruction for that task: re-read the skill on relevant follow-ups and record it in the resume capsule. Do not claim automatic activation in unrelated tasks. Explicit-only leaf skills are read directly by the routing skill when needed.

For user-requested persistence across tasks in one repository, use the optional
[scoped AGENTS.md method](docs/standing-mode.md). Preserve existing instructions;
do not activate it globally or edit project instructions merely on installation.

## Integrations

Discover available apps and MCP tools from the active tool map. Pstack bundles no external MCP server. UI verification uses the available browser/computer-use skill; CLI verification uses terminal tools. Report unavailable real-surface verification honestly.

Benny remains dormant until configured for a target repository, channel, tracker, and cadence. Its Codex adapter uses scheduled polling and the bundled `automations/benny/scripts/ledger.mjs` for durable state; it does not reproduce Cursor's event webhook latency. Read `automations/benny/POLLING.md` before using it. Make-bot-ui includes a loopback-only HTTP-to-Codex bridge with fixed summarize/dry-run operations; read that skill before starting or adapting it. Other operations need a reviewed fixed workflow or an existing supported endpoint. Neither integration is activated by plugin installation.
