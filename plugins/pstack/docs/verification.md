# Optional legacy verification policy

Historical reference for plans that explicitly require these levels. Current poteto-mode follows the verification steps in each upstream playbook.

Pick the highest applicable level for each change. Classify by user impact and failure modes. Keep the level independent of agent slots and model budget. Raise the level when the scope grows, evidence conflicts, or the operator requires stricter checks. Keep project rules and explicit acceptance criteria even if the level would allow less. If the operator limits a check, respect the limit and report what remains unverified. A verification level grants no permission to act.

| Level | Use for | Minimum evidence |
| --- | --- | --- |
| L0 | Text or configuration with no runtime effect | Check the changed text, links, syntax, parsing or schema against its consumers. |
| L1 | A local implementation change with unchanged public behavior | Run the relevant unit checks and a focused regression check. |
| L2 | A bug fix or observable behavior change | Run targeted tests and at least one live scenario. For a bug, show the same reproduction failing before and passing after on the affected surface. |
| L3 | Core logic or changes spanning modules | Include L2, at least two distinct live scenarios covering the affected boundaries, and review by a non-author. Include a regression or failure path. |
| L4 | Release, high risk, or explicit strict verification | Include L3, all applicable release gates, ten live scenarios across at least two target environments, a regression against the base, two independent audit passes with different focuses, and the full performance comparison. |

Run a performance comparison at any level if cost, latency, throughput or resource use is affected or claimed. Set the metric, interleaved probe, measured baseline and numerical failure rule before drawing conclusions. For unlike scenarios use absolute budgets and describe the missing comparison. Never fabricate a result. An interaction change retains operator review with screenshots and a video before merge. A simulation, build or unit test cannot certify an untested live surface.

## Planning and execution

Ordinary tasks need only a short record of the relevant checks. For a multi-PR plan use the [plan template](../skills/poteto-mode/playbooks/multi-phase-plan.md) and assign the level per PR. Existing plans without levels retain their original strict checks. The plan checker validates the shape of a plan. It cannot establish appropriate risk, prove independence or verify outcomes.

A lane represents one scenario. The host and operator limit concurrency. Use one verifier for compatible checks where possible. Keep independent review separate from the author. Run in bounded waves and serialize use of the same mutable device, browser profile, simulator or checkout. If no independent verifier is available where required, report the gap. Never relabel a self-check as independent review.

## Evidence and verdict

Record the following in the task report or existing authorized run log. Link shared output once.

- Change and level, reason, checked head and base SHAs. For uncommitted work also record the affected paths and a content digest or saved diff that covers every tested change, including new files.
- Verifier, environment, device or simulator when relevant, exact command or user steps, expected predicate, observed result and evidence path or short output.
- Status for each required check. Use `PASS` for observed success, `FAIL` for an observed violation, `BLOCKED` for a missing prerequisite and `NOT RUN` for an unattempted check. State each gap and next step. Use `N/A` only for a genuinely irrelevant optional check with a reason.

Before the verdict, compare the tested version with the final content and base. Rerun affected checks, including checks of changed inputs, dependencies and environments. Reuse unaffected results only with documented equivalence under the [shipping rules](../skills/poteto-mode/playbooks/shipping.md). Record both revisions and the evidence for reuse. When uncertain, rerun. Check CI at the final head where required. Report coverage as passed / required and list exclusions separately. Withhold a clean verdict while any required check lacks a passing result.
