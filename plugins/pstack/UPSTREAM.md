# Upstream

This fork is based on [ScriptedAlchemy’s Codex port](https://github.com/ScriptedAlchemy/pstack-codex) of Lauren Tan's MIT-licensed `pstack` plugin from the official
[`cursor/plugins`](https://github.com/cursor/plugins/tree/main/pstack) repository.

- Upstream version: `0.15.36`
- Upstream commit: `236e5481d05cbadc315b374a5de54971858c27bb`
- Upstream subtree: `pstack/`
- Port target: Codex skills, subagent collaboration tools, local session records,
  Codex goals/automations, and Codex-native browser/computer-use verification.

The engineering workflows, playbooks, principles, helper scripts, docs, and Benny
automation reference pack are retained. Cursor-only tool names and filesystem
locations are adapted against `CODEX.md`. The source snapshot is fixed. See [the fork’s source record](https://github.com/CapSOSkw/pstack-codex/blob/main/UPSTREAM.json).

Upstream does not bundle an MCP server or lifecycle hook. The `why` and related
workflows dynamically use whichever MCP/app tools are available in the active
Codex session, matching the upstream runtime-discovery behavior.
