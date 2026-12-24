---
name: arena
description: "Spawn N parallel candidates at the same task, pick a base, graft the strongest parts of the losers into it. Use for $arena, 'arena this', 'throw it in the arena', or when one attempt at a non-trivial artifact would lock in the wrong shape."
---

Before following this workflow, read [the Codex runtime contract](../../CODEX.md). It defines plugin paths, model configuration, delegation, and persistence.

# Arena

Fan out parallel attempts, pick a base, graft the best ideas, and verify the result. Resolve role overrides through `CODEX.md` before each spawn.

Track Frame, Fan out, Cross-judge, Pick, Graft, and Verify before launching.

## Phase A: Frame

Every candidate gets the same prompt, so the prompt is the contract.

1. State the artifact each candidate is producing.
2. Define 3–6 verifiable criteria for success. The rubric is the picker's tool in Phase D. Candidates only see the task.
3. Keep the caller’s specific role, such as `architect runners` for design. Otherwise resolve `arena runners` through [CODEX.md](../../CODEX.md). Respect the requested count and any required models. Distinct attempts on one model can explore alternatives. Label them as such.
4. Pin the same input version for all candidates. Give each its own authorized worktree or separate output location, per the **separate-before-serializing-shared-state** principle skill.

## Phase B: Fan out

Follow [Swarm Phase B](../swarm/SKILL.md#phase-b-fan-out) for capacity, ownership, actual dispatch and fallback. Give each candidate the task, the absolute path to the shared grounding, its own output path and a request for the artifact and a short rationale. Keep candidates blind to each other's work.

Exclude and report dropouts and outputs on a different input version. With one usable result, verify it as a single attempt. Do not claim consensus. If a required comparison is missing, mark that comparison incomplete. With no usable output, report the gap and stop.

## Phase C: Cross-judge

Once the candidates stop writing, resolve `arena cross-judge pool` through `CODEX.md`. Use at most one fresh read-only judge from a demonstrably different model family than the parent's. Exclude inherited, unknown and ineligible entries. If no eligible judge can run, say why and score locally. A mandatory independent judgment stays outstanding.

Give the judge the fixed rubric and candidate snapshots by neutral path labels without author names or prior scores. Have it score each criterion and recommend a base with evidence. Score independently in Phase D before reading its verdict. Report only the model diversity that host evidence supports.

## Phase D: Pick a base

Read every eligible candidate end to end before picking. Score each against the rubric criterion by criterion, not on holistic feel, and compare with the cross-judge when Phase C ran one. Resolve disagreement against the evidence and explain the deciding criterion.

Pick the base a future maintainer can extend most easily without breaking invariants. When two feel tied, prefer the cleaner boundary or smaller API, per the Laziness Protocol.

## Phase E: Graft

Walk each losing candidate once more for what is worth porting into the base, usually one or two things per candidate, not most of it. Fold each graft in by hand, per the **redesign-from-first-principles** principle skill, so the result stays coherent under one mental model. Don't paste mechanically.

Converging candidates may need no graft. For divergent designs, compare the tradeoffs. Rerun only if a specific missing constraint changes the task and the budget allows it.

## Phase F: Verify

Verify the final synthesized version per the **prove-it-works** principle skill. Recheck any behavior affected by grafts. Resolve failures within scope or report the remaining gap.

## Outputs

One synthesized artifact, with a short synthesis note alongside naming the base and why, the cross-judge's verdict or that Phase C skipped the judge, each graft with its source candidate, what was rejected and why, any convergence or dropouts, and the verification result.
