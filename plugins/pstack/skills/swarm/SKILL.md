---
name: swarm
description: "Fan out N parallel workers, drain them, and return one report. Use for $swarm, 'swarm this', or parallel coverage, races, gauntlets, and exploration."
---

Before following this workflow, read [the Codex runtime contract](../../CODEX.md). It defines plugin paths, model configuration, delegation, and persistence.

# Swarm

Track Frame, Fan out, Aggregate and Report in the current task list.

## Phase A: Frame

1. Name the deliverable, completion criteria and checks. Split distinct coverage into slices. For a race on the same task, declare `first pass`, `rank all` or `best-of` before seeing results. A mixed run needs a selection rule for each race.
2. Set the total worker count from the request or the work. A concurrency cap alone never requires that many workers. For one small task, stay local unless the request requires delegation or independent verification.
3. Use each unit’s specific role when it has one. Resolve general work as `swarm workers` through [CODEX.md](../../CODEX.md). For a model comparison, declare the requested models up front. Distinguish a named model requirement from a preference.
4. Give each unit a short ID. Identify the input version by commit, plus a digest of any relevant staged, unstaged and untracked content. For other artifacts use a version or content digest. Measurements also need sample count, unit and order.

## Phase B: Fan out

Use these dispatch rules for other panels too. Keep their own roles and selection criteria.

- **Capacity.** The root tracks one budget across the whole tree. Count the coordinator when the limit covers all agents. Start only as many ready units as the remaining user allowance, available host slots and resources permit. Allocate nested work from the same budget. With unknown capacity start one at a time. On a capacity rejection keep the unit queued, use bounded waits and refill as tasks finish. If capacity cannot become available, use the fallback below.
- **Ownership.** Give each concurrent code writer a separate authorized worktree and branch at the intended base. A new worktree lacks local edits. Include only approved inputs and check the version before writing. With no isolation, serialize writes. Give each shared output one writer. Read-only workers can share stable inputs. Reserve each device, simulator, browser session and mutable build directory for one operator at a time. Confirm release before handoff.
- **Brief.** Send the goal, unit ID, exact input, absolute working directory, allowed paths and actions, resource assignment, checks and expected evidence. Pass relevant file pointers instead of transcripts. Use the host's supported collaboration tools. Request `PASS`, `ISSUES` or `BLOCKED` with evidence and all proven defects.
- **Accounting.** Track each attempt as queued, accepted (worker ID), running if observed, then completed, failed or cancelled. Record uncertain state as unknown and reconcile before retrying. Release a slot only on confirmed worker termination or host evidence of availability. Separate requested model and effort from confirmed execution. A submitted request proves neither parallel execution nor the actual model. Leave unobserved fields unknown.
- **Fallback.** If delegation is unavailable or prohibited, do permissible work locally in sequence. Label it parent work. Leave required independent checks or named assignments blocked. Do not simulate votes, claim parallelism or start extra sessions to bypass limits.

## Phase C: Aggregate

Check each result against the assigned version, scope, checks and measurement method. Inspect the actual artifact. Ask for missing evidence once when recoverable. Retry a failed unit at most once here, only after resolving the cause and confirming the previous writer stopped. Keep dropouts, missing proof and stale evidence visible as gaps. Recheck affected results on the final integrated version before claiming success.

For coverage every required slice needs a result. Apply each declared race rule only to qualified outputs. For `first pass`, stop launching redundant attempts after a verified winner unless the user requested all runs. Account for any workers still in flight.

## Phase D: Report

Give one concise result table with coverage, observed worker outcomes, evidence, model substitutions or unknowns, issues, gaps and any race rule. Omit raw worker logs.
