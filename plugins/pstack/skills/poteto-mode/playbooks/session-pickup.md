### Session pickup

Resume from the last verified state. A handoff preserves context and does not extend permission.

1. Read the [checkpoint](pause-safely.md#checkpoint) and current request first. For missing context, use the supplied task, branch or authorized workspace history. Under `${CODEX_HOME:-$HOME/.codex}/sessions/YYYY/MM/DD/`, inspect only session metadata until `session_meta.payload.cwd` exactly matches this workspace. Read relevant decisions and the last messages only. For long histories delegate a bounded extraction only when permitted.
2. Match the handoff to the current working directory, branch, head, local changes and untracked files. Check live PR or job state only where relevant and permitted. Confirm each outstanding worker, resource owner and pending external action before repeating anything. A recorded agent ID alone cannot establish liveness. If state is unknown, hold conflicting actions and continue independent work.
3. Reconcile each unit as complete, in flight, pending, stale or blocked. Inspect original evidence against the goal. Reuse valid results on unchanged inputs. Recheck affected work when the artifact, environment or requirements changed, or proof is missing. Preserve unrelated edits and previous retry counts.
4. If the user requested only a status report, stop after reporting. Otherwise route the remaining authorized work to its playbook. Reuse a verified active owner for the same task, or assign a replacement only after confirming release. Revalidate model choices, capacity and permissions against the current host.

**Reply** with the prior stop point, reused evidence, changes since the checkpoint, unresolved state and outcome.
