### Bug fix

**You own this task. Plan, review, verify.** Handle a focused defect directly. Split independent hypotheses only when worthwhile and allowed. Pick each subagent's reasoning level and fast or standard speed for the job, per the Subagents section.

Be scientific. Every shipped line traces to runtime evidence. Belt-and-suspenders that "might help" is a hypothesis, not a fix. It does not ship. When evidence refutes a hypothesis, revert what it motivated. The smallest change the evidence justifies ships, nothing more.

1. Reproduce on the affected surface within the authorized scope. If the real target is unavailable, use a permitted narrow probe and report what it does and does not establish. Label synthetic triggers separately. Do not claim a fix without the matching check.
2. Binary-search the cause. Form the candidate hypotheses, then rule them out until one survives. Seed them with `how` over the affected subsystem and the **why** skill for regression history. Each pass, take the split that cuts the most remaining problem space, get runtime evidence, eliminate. When program state is unclear, add instrumentation or logging and read it as the code runs. Don't guess. Use bounded waits for a long hunt. Schedule a heartbeat only when authorized. Confirm the surviving *mechanism* with runtime evidence before choosing a fix.
3. Fix the proven mechanism. For consequential interface changes, use `architect` first. When delegating, resolve `bug-fix` through CODEX.md and review the diff.
4. Verify on the same surface. The original repro now passes. "Inconclusive" or wrong-surface is not a pass. Flag it. Unit tests show branch behavior, not bug absence.
5. Preserve failing-then-passing evidence. If commits are requested, keep the failing test before the fix in the history. See the **tdd** skill for the failing-test-first cadence when the bug has a cheap local test path. Skip it when the test would be expensive, integration-heavy, or unclear.
   This is the canonical **sequence-verifiable-units** principle skill, the failing test first and the fix on top.
6. Report the verified local result and any gaps. Run **Opening a PR** only for an authorized PR.


**Reply:** what was broken, root cause, fix, how you verified. Paste failing-then-passing repro output verbatim.
