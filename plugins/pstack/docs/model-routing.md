# Mapping upstream roles to the active host

Keep the parent session unchanged. Use [the table](model-defaults.json) for the active host, the role lines in its own settings file and the adjustment rules of [poteto-mode](../skills/poteto-mode/SKILL.md). Explicit task constraints take priority. The two hosts have independent settings. Never copy a Cursor model ID into an unsupported host field.

The fallback Codex panel uses Sol and Astra. The AGY panel uses Gemini Carbon, Hydrogen and Neon. Different effort levels and different models from one vendor still count as one vendor. The judge pool is ordered by preference and subject to the upstream eligibility check.

## Setup and dispatch

1. For [setup-pstack](../skills/setup-pstack/SKILL.md) perform upstream detection, budget selection and confirmation. Use available Codex collaboration models or AGY's `agy models` and its live worker schema. The table gives initial targets, not a guarantee of access. Keep the upstream panel sizes, ordered assignments, user overrides, inheritance aliases and effort ladder. For AGY select the detected full Gemini ID for the chosen level. Retain a supported upstream vendor seat when available. Only claim cross-vendor review with actual distinct vendors. If no eligible Arena judge exists, follow the skip rule.
2. Preview the active file using the helper below. The large budget keeps the targets, medium lowers each by one level and small by two, with a floor of low. For a budget change pass the resulting explicit assignments as a roles patch. Preserve unrelated and previous user choices. Only offer supported pairs. A role takes `model @ effort` or `inherit-parent` / `auto`. Panels take ordered comma-separated entries. The cross-judge pool is a preference list for one judge. Legacy combined `feature, refactoring` pins are split on edit. Unknown lines stay untouched. Budget comments alone never change an assignment.
3. Resolve the active role at dispatch. Use the workflow's per-task tuning when permitted. If the host rejects a requested override, confirm whether a worker started before attempting any authorized fallback. Respect exact requirements. Report unavailable capabilities, inherited settings, unmet independence and missing evidence. Never assume a worker used a model based on a CLI listing alone.

## Configuration helper

Run from the installed plugin root with Node.js. Pass the active host explicitly. The path is `$CODEX_HOME/pstack-models.md` (default `~/.codex/pstack-models.md`) or `~/.gemini/config/pstack-models.md`. No Cursor settings file or global instructions are changed.

```sh
echo '{}' | node skills/setup-pstack/scripts/configure.mjs --host codex
echo '{}' | node skills/setup-pstack/scripts/configure.mjs --host agy
echo '{"roles":{"feature":"inherit-parent","bug-fix":null}}' | node skills/setup-pstack/scripts/configure.mjs --host agy
```

An empty object previews. A null value restores the default. To save a confirmed preview, rerun the identical patch with `--apply <digest>` after the host option. Read back the file. Re-preview on a stale digest. Serialize changes. This is an atomic local replacement, not a lock. Do not bypass a failed format, symlink or stale-input check. On a host without Node, use the role table and inspect existing settings as data. Do not write a settings file without confirmation.
