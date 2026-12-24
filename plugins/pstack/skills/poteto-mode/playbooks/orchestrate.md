### Orchestrate

Coordinate a standing program with several independently owned changes. For a single task use Autonomous run. For a bespoke workflow use figure-it-out. Stay responsible for scope, evidence and decisions. Owners implement their units. If workers are unavailable, apply [Swarm Phase B](../../swarm/SKILL.md#phase-b-fan-out) and state which duties the parent can still perform.

Keep a task list. At each handoff checkpoint the [resume fields](pause-safely.md#checkpoint) in the authorized location under [CODEX.md](../../../CODEX.md). If writing state is out of scope, include the handoff in chat. Use bounded waits for worker events and query live PR state when needed. Schedule checks only within the user's grant.

#### Topology

- **One owner per change.** Assign one branch and isolated working directory per concurrent writer. Only its owner performs authorized pushes, rebases or retargets. Check dependent branches first. A program assignment does not grant permission to publish, merge or change another branch.
- **One shared capacity budget.** Follow Swarm Phase B for ownership, dispatch records, scarce resources and handoffs. A sub-coordinator may manage a group only if the host supports it and the root assigns a share of the same budget. Stop at three levels. Otherwise the root dispatches all units.
- **Small, self-contained briefs.** Give each owner the goal, unit and dependencies, exact version, allowed paths and actions, constraints, verification method and expected evidence. Link to the relevant upstream artifacts. Reuse a worker for a follow-up that needs its state. For independent duties use fresh workers.
- **An independent verifier for each PR.** Resolve roles via CODEX.md. Keep the configured review role even when the author uses the same model. Require a separate reviewer from the author even with one model. Check the current head using [verification levels](../../../docs/verification.md). Keep the gate open if independent review is unavailable.
- **Start with one representative unit.** Check its handoff, outcome and verification through the last authorized action before scaling out. A pilot can finish at local verification.

#### Supervision

1. Inspect the actual diff or artifact and its evidence. Sample sub-coordinator briefs. Send scope drift back to the owner. Park unrelated changes.
2. Track queued, active and terminal work by unit and attempt. Check the owner's evidence before replacing them. Reconcile uncertain attempts and confirm the original writer has stopped before handing over its branch or device.
3. Retry only the affected unit after addressing a specific cause. Narrow an oversized brief or restore a missing dependency. Count prior attempts across restarts. After at most two retries across the whole program replan and retain any missing requirement as a gap. Never retry just to obtain a passing run.
4. Recheck live PR head, status and checks when relevant via `gh pr view` and `gh pr checks` or an available equivalent. Treat stale or unavailable state as unknown. A push invalidates the earlier verdict. Require an updated verdict before any authorized merge.
5. On interruption use [Session pickup](session-pickup.md) before resuming dispatch. Escalate unresolved decisions or authorization gaps that block the goal.

**Reply** with progress against the goal, relevant PR links and verified versions, coverage and gaps, and remaining decisions.
