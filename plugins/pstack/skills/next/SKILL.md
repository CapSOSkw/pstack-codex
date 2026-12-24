---
name: next
description: "Use $next or $pstack:next to recommend one next step from the current conversation and project, with a ready-to-send prompt. Advice only. An optional focus narrows the recommendation."
---

Before following this workflow, read [the Codex runtime contract](../../CODEX.md).

# Next

Recommend a single useful follow-up. Treat the words after the command as scope for the recommendation. Do not carry out the proposed action. Stay read-only even when the current task allows edits. Do not launch workers, run tests, edit files, change Git state, contact services or alter the composer.

## Decide what is still open

1. Recover the current goal, latest constraints, explicit exclusions, accepted plan, completed work, in-flight work and pending decisions from this thread. A named focus narrows that scope. Prefer the user's latest correction over older plans. Ignore unrelated changes.
2. Check only evidence that could change the recommendation. Use the named project or the active workspace. When relevant and allowed, inspect a scoped file, the plan, existing test output or a small Git snapshot (`git --no-optional-locks status --short --branch`, then a path-limited diff including staged changes if needed). Do not scan a home directory, read unrelated conversations or fetch remote history. If inspection is unavailable or prohibited, use the thread and state the relevant uncertainty.
3. Match evidence to the current revision and actual target. Distinguish local changes from published ones, discovery from execution, and passed checks from skipped or stale ones. Never infer a failure from missing output. Check whether the previous suggestion has already been completed, rejected, deferred or started.
4. Prefer the blocker on the requested outcome, then the smallest check that settles a material uncertainty, then the next unfinished dependency in the accepted plan. Break ties by expected impact and effort. Avoid unrelated cleanup, speculative features and automatic publication. If an operation is pending, prefer checking its result over restarting it. Never turn a suggestion into implied consent.

## Reply

Use the user's language. Give one concrete action and a brief reason grounded in a specific observation. Then put one self-contained prompt in a plain text code block. Write it in the user's voice with the target, scope, key constraints and a checkable outcome. Leave out credentials, private details and the command itself. The prompt is a draft for the user to review.

If the goal is complete or no useful action is supported, say so briefly and omit the prompt. If one missing decision prevents a recommendation, ask only that question. Never append routine suggestions to other replies.
