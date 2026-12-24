---
name: interrogate
description: "Use for \"interrogate\", \"adversarial review\", \"multi-model review\", \"challenge this\", \"stress test this code\", \"find blind spots\", or \"tear this apart\". Adversaries try to break a change or design, and only findings proven by a run survive."
---

Before following this workflow, read [the Codex runtime contract](../../CODEX.md). It defines plugin paths, model configuration, delegation, and persistence.

# Interrogate

Adversaries try to break a change or a design. A finding survives only when a run proves it. Report the findings. Do not apply fixes.

## Frame

The scope is what the user names. Otherwise it is the branch diff from its merge base with the base branch, through the working tree. State the intent with the **in-your-own-words** skill, from the user's message, the commits, and the PR description. Ask the user when the intent is unclear.

## Fan out

Resolve `interrogate reviewers` through [CODEX.md](../../CODEX.md). Follow [Swarm Phase B](../swarm/SKILL.md#phase-b-fan-out) for capacity, ownership, dispatch evidence and fallback. Use fresh reviewers who did not author the change. Keep the author's conclusions and other reviews out of their briefs. If independent review cannot run, label any local inspection as self-review and leave the independent check open.

Pin the base and head, including a digest of in-scope local changes and untracked files. For a design use the exact document revision. Review a stable read-only snapshot. When authorized, the coordinator may prepare separate worktrees with the scoped patch. Check each input matches the intended version. Give each reviewer the scope, intent, version and this brief.

> Look for violations of the intent. Leave project files unchanged. Use permitted, non-destructive checks on the real artifact. Put temporary reproductions only in authorized scratch space. For each defect give the location, exact command, actual output and expected behavior. Identify anything you could not test. No findings is a valid result.

## Verify

Inspect each proposed check before rerunning it within the original permissions. Reproduce on the same input and environment. Keep only demonstrated failures that violate the intent. Merge duplicates across reviewers. Record blocked checks separately from disproved claims. If the artifact changes, recheck affected findings and coverage on the final version. Never transfer a pass to an unreviewed revision.

## Output

- Give the intent, reviewed version, executed checks and reviewer coverage. Distinguish independent workers from confirmed model diversity.
- For each verified finding give severity, location, command, relevant output, impact and reporting reviewers. Say "no verified findings" when none survive.
- Report dropped counts and reasons by reviewer, missing assignments and untested risks. An incomplete review cannot grant clearance.
