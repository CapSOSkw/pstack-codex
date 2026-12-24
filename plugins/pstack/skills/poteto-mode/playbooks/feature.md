### Feature

Pick reasoning effort for the job under the Subagents section of **poteto-mode**, using only the active execution tool’s supported values.

**You own the design. Plan, review, verify.** Choose one owner per coupled change. Delegate independent work only when useful and allowed.

1. Identify the affected subsystem. Use `how` if the behavior is unclear.
2. Use `architect` for design choices that materially affect the contract or ownership.
3. For multi-step work, record the relevant dependencies and ownership once. Keep it brief when one owner is enough.
   - **Blocking first steps.** Gates run before fan-out.
   - **Independent workstreams.** Disjoint files, services, or layers parallelize. Shared writes serialize.
   - **Shared mutable state.** Default to splitting the target (the **separate-before-serializing-shared-state** principle skill). Serialize only for real invariants.
   - **Smallest safe decomposition.** If one worker is best, name why.
4. Implement the smallest useful slice. Define the data shape, affected files and acceptance criteria. For delegated code, resolve `feature` through CODEX.md and inspect the returned diff. Use **arena** when independent alternatives will settle a consequential choice. Verify shared changes against affected consumers.
5. Verify on the matching surface. "Inconclusive" or wrong-surface is not a pass. Flag it.
6. Verify each small unit before the next. Keep changes separable for any requested commits.
7. If the design is contested, `interrogate` before shipping.
8. Report the verified local result and any gaps. Run **Opening a PR** only for an authorized PR.

Update the checkpoint when dependencies change. Coordinate nested work through the same concurrency budget.

**Reply:** what you built, what you chose and why, the throughput checkpoint, open decisions. Tables for design alternatives.
