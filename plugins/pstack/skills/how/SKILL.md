---
name: how
description: "Use for \"how does X work\", code walkthroughs before changing something, and placement / ownership / layering questions (\"where should this live\", \"which package owns this\", \"is this the right layer\"). Explains subsystem architecture, runtime flow, onboarding mental models. Use why for motivation."
---

Before following this workflow, read [the Codex runtime contract](../../CODEX.md). It defines plugin paths, model configuration, delegation, and persistence.

# How

Explore the codebase to answer "how does X work?" questions. Produce architectural explanations at the level of a senior engineer onboarding onto a subsystem, enough to build a working mental model, not so much that it reads like annotated source code.

Resolve these roles through CODEX.md only when delegation is both useful and permitted. For a narrow question, use the relevant evidence directly. Reuse prior findings while their sources and scope still match.

Explorers use `how explorer`; every explainer uses `how explainer`. Forbid writes and mutating commands in their prompts. Run parallel explorers in waves when host capacity is smaller than the panel. Pick reasoning effort for the job under the Subagents section of **poteto-mode**, using only the active execution tool’s supported values.

## 1. Assess complexity

If the scope is ambiguous, state your interpretation and explore. The user can redirect.

- **Simple** (one module or narrow question). Follow the relevant call path yourself. Go to step 4 with the supporting locations. Skip delegation unless explicitly requested.
- **Complex** (a subsystem spanning multiple files or services, a cross-cutting feature, a full architectural overview): go to step 2.

When in doubt, take the simple path.

## 2. Explore (complex only)

Split the question into distinct subsystem boundaries. Examine them locally or, for useful authorized parallel work, give each explorer `references/explorer-prompt.md` and a bounded scope.

## 3. Synthesize (complex only)

Reconcile the available findings against the call paths. If a separate explanation is requested or materially useful and delegation is allowed, pass the findings and `references/explainer-prompt.md` to one explainer.

## 4. Present

Present the answer with supporting files and any remaining gaps. Verify delegated conclusions before reporting them.

## Output format

The explanation uses the sections defined in `references/explainer-prompt.md`, dropping any that do not apply: Overview, Key Concepts, How It Works, Where Things Live, Gotchas.
