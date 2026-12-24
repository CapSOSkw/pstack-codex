---
name: why
description: "Trace design rationale, regressions and thresholds from authorized project records. Separate documented decisions from inference. Use how for runtime behavior."
---

Before following this workflow, read [the Codex runtime contract](../../CODEX.md). It defines plugin paths, model configuration, delegation, and persistence.

# Why

Investigate the motivation and intent behind code. The companion `how` skill answers what the code does and how it works. `why` answers what forces led to its shape.

Resolve these roles through CODEX.md only when delegation is both useful and permitted. For a narrow question, use the relevant evidence directly. Reuse prior findings while their sources and scope still match.

Use Codex collaboration tools within available capacity. Forbid writes and mutating tools in every investigator and synthesizer prompt. MCP availability follows the active host permissions; do not pass Cursor readonly or agent-mode parameters.

## Operating Posture

Operate as a **careful, cautious, and precise investigator**. Be honest about what you know vs what you're inferring. Read `references/epistemics.md` for the full confidence framework and phrasing guide. The synthesizer must follow it.

## Step 1. Understand the Target and the Question

The **target** is usually a chunk of code, a pattern, a feature, or a named design decision. The **question** is usually a design rationale, a tradeoff, a motivating edge case, an external constraint, dead code, or a broad history sweep.

If the target is vague ("why do we do it this way?" with no clear referent), make your best guess from conversation context (open files, recent edits, current selection when available, and what was just discussed). State your interpretation briefly so the user can redirect if you're off, then proceed.

## Step 2. Establish the Code Anchor

Identify the relevant file, symbol and change. Within the permitted sources, use focused history such as `git blame -L <start>,<end> <file>` and `git log --follow -p -- <file>` as needed. Follow relevant PRs and tickets when available. For a narrow question resolved by the primary record, cite it, distinguish inference from documented reasons and stop.

## Step 3. Investigate remaining gaps

Use the categories below to select relevant evidence. For an explicitly comprehensive investigation, account for every requested source, including unavailable ones. If delegation is unavailable or unnecessary, examine sources locally and synthesize the answer directly.

### Discovery

Before spawning investigators, list the available Codex app and MCP tools from the active tool map. If tool search is available, use it to discover source-specific connectors. Do not inspect unrelated configuration or assume a connector exists.

Map each available MCP to one evidence category:

1. Source control history
2. Issue / ticket tracker
3. Long-form documents
4. Real-time team chat
5. Infrastructure observability
6. Error / exception tracking
7. Product analytics warehouse

Check whether Git history and an authenticated forge reader are available for this workspace. For the other six categories, use the exposed MCP descriptions and read tools to identify relevant sources. Respect the requested source scope.

For authorized parallel investigation, assign one relevant source per investigator within the shared capacity budget. Use `why investigators` via CODEX.md.

Subagent config (each):
- use the default agent only if the current spawn schema exposes an agent selector
- `model`: the `why investigators` line
- Read-only investigation: forbid writes and mutating tools in the prompt. MCP access follows the host permissions; do not pass a readonly parameter.

Each investigator's prompt is `references/investigator-prompt.md` filled in, plus:
- the category playbook `references/sources/<source>.md` for the selected MCP, adapted from the examples in `references/source-playbook.md`
- `references/sources/incident-postmortem.md` **if the target code looks defensive** (null checks, retry logic, timeout handling, rate limiting, feature flags, egress guards, OOM handlers)
- the code anchor and the user's original question

### Investigator roster, one per available evidence category

When a relevant source is missing or returns no evidence, explain how that limits the conclusion.

1. **Source control** (git history, `gh` for PRs, code comments, tests). Best at *implementation-time rationale captured during review*.
2. **Issue / ticket tracker** (e.g. Linear, Jira, GitHub Issues, Plane, Shortcut MCP). Best at *the product or business forcing function*. Strongest when the why is external to engineering.
3. **Long-form documents** (e.g. Notion, Confluence, Google Docs, Coda MCP). Best at *long-form design rationale*, written out before it becomes code.
4. **Real-time team chat** (e.g. Slack, Discord, Microsoft Teams, Mattermost MCP). Best at *real-time deliberation that never reached a doc*. Especially important when the source control, ticket, and doc paper trail is thin.
5. **Infrastructure observability** (e.g. Datadog, New Relic, Honeycomb, Grafana, Splunk MCP). Best at *infrastructure and runtime reality that motivated the code*. Strongest when the target reacts to an infra signal (timeouts, retries, rate limits, circuit breakers).
6. **Error / exception tracking** (e.g. Sentry, Rollbar, Bugsnag, Airbrake MCP). Best at *the specific exceptions and error trajectories that motivated defensive or corrective code*. Strongest for catch blocks, null guards, type checks, retries, and other defenses.
7. **Product analytics warehouse** (e.g. Databricks, Snowflake, BigQuery, ClickHouse, dbt, Redshift MCP). Best at *product and data reality that shaped the code*. Strongest for flag-gated code, experiment-driven ships, data migrations, and "where did this number come from" questions.

## Step 4. Synthesize

Combine findings locally unless a separate synthesis adds value and delegation is allowed. For a delegated synthesis use the following instructions.

- use the default agent only if the current spawn schema exposes an agent selector
- `model`: the `why synthesizer` line
- Read-only investigation: forbid writes and mutating tools in the prompt. MCP access follows the host permissions; do not pass a readonly parameter.

The synthesizer gets:
1. The investigator findings, including any null results and any categories skipped with justification
2. The code anchor
3. The user's original question
4. The epistemics framework from `references/epistemics.md`
5. The synthesizer prompt template from `references/synthesizer-prompt.md`

## Step 5. Present

Verify citations and preserve the distinction between observed facts, supported inferences and unresolved gaps.

## Output Format

The structure is the one in `references/synthesizer-prompt.md`: The Question, The Code in Question, What We Found, What We Can Reasonably Infer, Competing Hypotheses, What We Don't Know, Sources Consulted, Confidence Summary. Adapt as needed, but keep the confidence separation intact, and keep Sources Consulted as one line per investigator, including the ones that returned nothing or were skipped, with the reason.

After Sources Consulted, if the user's `why` question is a precursor to changing this code, convert the lineage findings into a Preserve / Change / Avoid / Risk constraint set for planning the change.

## Common Failure Modes to Avoid

- **Recency bias**. Assuming the most recent commit is authoritative. The current shape is often the accretion of many earlier decisions. Trace back.
