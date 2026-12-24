### Pause safely

On an explicit pause stop new work immediately. For imminent context loss during an ongoing task, capture a checkpoint and continue under the existing instructions. A request to keep going does not call for a pause.

1. Stop dispatch. On a requested stop, interrupt owned workers and nested work through supported controls. Account for running jobs, resource owners and any stop that cannot be confirmed. Preserve the current files and in-flight evidence.
2. Pausing gives no permission to commit, stash, reset, push, open a PR, change schedules or clean up. Respect a stop that forbids all further tool calls. Use only known state in that case.
3. Put the checkpoint in an existing authorized ledger when allowed. Otherwise give it in chat and say that no external copy was saved. Link to existing evidence without copying logs, secrets or unrelated edits.

#### Checkpoint

- Goal, current instructions, allowed actions, pending decisions and stop condition.
- Working directory, branch and head or artifact revision. Record the scoped local diff and untracked file fingerprints when available. Distinguish prior user work from task edits.
- Each unit's ID, dependencies, owner, attempt count, status and reserved resources. Include outstanding jobs, PRs or scheduled actions with their last confirmed state. Mark uncertainty explicitly.
- Checks run, input versions, evidence locations, failures and gaps. State whether the working tree is clean, dirty or unknown.
- First safe action on [pickup](session-pickup.md) and what must be reconciled before another write.

**Reply** with the stop point, outstanding activity, checkpoint location or contents, and first action on resume.
