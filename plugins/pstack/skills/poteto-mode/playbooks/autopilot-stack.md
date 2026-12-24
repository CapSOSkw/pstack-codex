### Autopilot-stack

Run the Autopilot-full playbook within the operator's scope. Never merge or arm auto-merge. Apply the same [verification levels](../../../docs/verification.md) separately to each PR against its actual parent.

1. **In place of step 5, stop at verified.** Stop when each PR is verified and green at its current head, then hand the PRs to the operator. After the handoff, nobody pushes without the operator's go. Every loop tick prompt names this file, so each tick sees the no-merge rule.
2. **Stack a PR only when it builds on another PR.** This is the one exception to step 3. Base the PR on the other PR's branch in place of trunk, per **Size and stacks** in `playbooks/opening-a-pr.md`. In place of step 2's rebase onto trunk, each PR rebases onto its parent PR's branch, and the stack root rebases onto trunk. When the parent changes, restack authorized children and record the new head and base. Reassess all affected checks under step 4 and require fresh CI. An unchanged `git patch-id` alone cannot establish that the changed base still behaves the same.
