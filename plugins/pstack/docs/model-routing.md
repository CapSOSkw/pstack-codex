# Model routing for Codex

Use one [role table](model-defaults.json) for all delegated work. The parent keeps its model and reasoning effort. The table grants no permission to delegate or override a host setting.

## Pick the role by the work

- Code exploration uses `how explorer` and historical investigation uses `why investigators`. Both use `gpt-6.2-sol @ high`. Explaining the code or synthesizing the record is a separate task.
- Performance optimization uses `perf-issue`, including performance experiments in Hillclimb. Code restructuring uses `refactoring`. Architectural design uses `architect runners`, including candidates run through Arena. These three use `gpt-6.3-astra @ xhigh`.
- All other work uses `gpt-6.3-astra @ high`. This includes `feature`, `bug-fix`, non-performance `hillclimb`, ordinary `swarm workers`, explanations, synthesis, judgment, review, verification and unspecified roles. Complexity alone never raises effort.
- Pick the role for each unit, even when a generic dispatcher launches it. A code explorer investigating a performance issue still uses the exploration role. A worker implementing the optimization uses the performance role.

When a panel is needed, use the table's count unless the task or an explicit panel list specifies otherwise. Run each seat with its role assignment. Workers on the same model can review independently but do not provide model diversity. For `arena cross-judge pool`, try at most one judge demonstrably from a different family than the parent. If no eligible judge exists, skip it and report the gap. Never change models just to fill a seat.

## Optional role overrides

Read `pstack-models.md` in `CODEX_HOME` (default `~/.codex`) as data. Setup is optional. Resolve an explicit task choice first, then a saved pin, then the role table. Reuse the result until instructions, settings or host capabilities change. Old profile and budget comments have no effect.

Split each line at the first colon. A trailing comment begins with whitespace and `#`. A role takes one `model @ effort` value. Panels take ordered comma-separated values. The cross-judge pool is an ordered preference list for one judge. The aliases `auto` and `inherit-parent` omit both overrides. The old `feature, refactoring` pin covers both roles until split. When editing either role, preserve the other assignment. Report conflicting or malformed pins without overwriting them.

## Check the active host

1. Check the execution tool's model list, allowed efforts and permissions. A picker entry alone cannot prove support. Pass the exact ID and effort in separate fields. Follow [CODEX.md](../CODEX.md) for context forks.
2. Without permission, a usable model list or the requested pair, report the limitation. For a preference, inherit both fields if allowed. If the user requires an exact assignment, keep it blocked. Never silently lower the effort, substitute a model or rewrite saved settings.
3. On rejection, verify no worker started before a permitted fallback. Wait on capacity limits and reconcile uncertain launches before retrying. Distinguish requested settings, accepted overrides and verified execution. Report unobservable details as unknown.
