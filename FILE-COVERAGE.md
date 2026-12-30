# Upstream file coverage

Source commit `af458a9b16b38f5777f6961c27cd628910380dfa`, tree `defc4895e1ba72b7192d051a9560ee9d0c6ad363`.

Skill verification removes exactly one fixed adapter instruction after the YAML header.
All remaining bytes must match. The playbooks and worker instructions have no adapter insertion.

| Source | Installed or archived path | Check |
|---|---|---|
| `.cursor-plugin/plugin.json` | `plugins/pstack/docs/source/cursor-plugin.json` | verbatim |
| `.gitignore` | `plugins/pstack/docs/source/cursor.gitignore` | verbatim |
| `LICENSE` | `plugins/pstack/LICENSE` | verbatim |
| `README.md` | `plugins/pstack/CURSOR.md` | verbatim |
| `agents/comment-sicko.md` | `plugins/pstack/agents/comment-sicko.md` | verbatim |
| `agents/poteto-agent.md` | `plugins/pstack/docs/source/poteto-agent.md` | verbatim |
| `assets/logo.png` | `plugins/pstack/assets/logo.png` | verbatim |
| `automations/benny/FOR_AGENTS.md` | `plugins/pstack/automations/benny/FOR_AGENTS.md` | verbatim |
| `automations/benny/README.md` | `plugins/pstack/automations/benny/README.md` | verbatim |
| `automations/benny/skills/reproduce-and-fix-issues/SKILL.md` | `plugins/pstack/automations/benny/skills/reproduce-and-fix-issues/SKILL.md` | verbatim |
| `automations/benny/skills/reproduce-and-fix-issues/references/control-adapter.md` | `plugins/pstack/automations/benny/skills/reproduce-and-fix-issues/references/control-adapter.md` | verbatim |
| `automations/benny/skills/reproduce-and-fix-issues/references/feature-map.example.md` | `plugins/pstack/automations/benny/skills/reproduce-and-fix-issues/references/feature-map.example.md` | verbatim |
| `automations/benny/skills/reproduce-and-fix-issues/references/verify-existing-fix.md` | `plugins/pstack/automations/benny/skills/reproduce-and-fix-issues/references/verify-existing-fix.md` | verbatim |
| `automations/benny/skills/setup-benny/SKILL.md` | `plugins/pstack/automations/benny/skills/setup-benny/SKILL.md` | verbatim |
| `automations/benny/skills/triage-issue-reports/SKILL.md` | `plugins/pstack/automations/benny/skills/triage-issue-reports/SKILL.md` | verbatim |
| `automations/benny/skills/triage-issue-reports/references/routing.example.md` | `plugins/pstack/automations/benny/skills/triage-issue-reports/references/routing.example.md` | verbatim |
| `automations/benny/templates/configuration.example.yaml` | `plugins/pstack/automations/benny/templates/configuration.example.yaml` | verbatim |
| `automations/benny/templates/reproduce-automation-prompt.md` | `plugins/pstack/automations/benny/templates/reproduce-automation-prompt.md` | verbatim |
| `automations/benny/templates/triage-automation-prompt.md` | `plugins/pstack/automations/benny/templates/triage-automation-prompt.md` | verbatim |
| `docs/guide/01-setup.md` | `plugins/pstack/docs/guide/01-setup.md` | verbatim |
| `docs/guide/02-poteto-mode.md` | `plugins/pstack/docs/guide/02-poteto-mode.md` | verbatim |
| `docs/guide/03-understand.md` | `plugins/pstack/docs/guide/03-understand.md` | verbatim |
| `docs/guide/04-design.md` | `plugins/pstack/docs/guide/04-design.md` | verbatim |
| `docs/guide/05-build-and-clean.md` | `plugins/pstack/docs/guide/05-build-and-clean.md` | verbatim |
| `docs/guide/06-verify-and-ship.md` | `plugins/pstack/docs/guide/06-verify-and-ship.md` | verbatim |
| `docs/guide/07-overnight.md` | `plugins/pstack/docs/guide/07-overnight.md` | verbatim |
| `docs/guide/08-principles.md` | `plugins/pstack/docs/guide/08-principles.md` | verbatim |
| `docs/guide/09-make-it-yours.md` | `plugins/pstack/docs/guide/09-make-it-yours.md` | verbatim |
| `docs/guide/10-recipes-and-pitfalls.md` | `plugins/pstack/docs/guide/10-recipes-and-pitfalls.md` | verbatim |
| `docs/guide/README.md` | `plugins/pstack/docs/guide/README.md` | verbatim |
| `docs/guide/images/design.jpg` | `plugins/pstack/docs/guide/images/design.jpg` | verbatim |
| `docs/guide/images/overnight.jpg` | `plugins/pstack/docs/guide/images/overnight.jpg` | verbatim |
| `docs/guide/images/recipes.jpg` | `plugins/pstack/docs/guide/images/recipes.jpg` | verbatim |
| `docs/guide/images/router.jpg` | `plugins/pstack/docs/guide/images/router.jpg` | verbatim |
| `docs/guide/images/understanding.jpg` | `plugins/pstack/docs/guide/images/understanding.jpg` | verbatim |
| `docs/guide/images/verification.jpg` | `plugins/pstack/docs/guide/images/verification.jpg` | verbatim |
| `docs/harness/claude-code.md` | `plugins/pstack/docs/harness/claude-code.md` | verbatim |
| `plugin.json` | `plugins/pstack/docs/source/agent-plugin.json` | verbatim |
| `skills/architect/SKILL.md` | `plugins/pstack/skills/architect/SKILL.md` | remove adapter line |
| `skills/arena/SKILL.md` | `plugins/pstack/skills/arena/SKILL.md` | remove adapter line |
| `skills/automate-me/SKILL.md` | `plugins/pstack/skills/automate-me/SKILL.md` | remove adapter line |
| `skills/benchmark-checklist/SKILL.md` | `plugins/pstack/skills/benchmark-checklist/SKILL.md` | remove adapter line |
| `skills/blast-radius/SKILL.md` | `plugins/pstack/skills/blast-radius/SKILL.md` | remove adapter line |
| `skills/bro/SKILL.md` | `plugins/pstack/skills/bro/SKILL.md` | remove adapter line |
| `skills/correct/SKILL.md` | `plugins/pstack/skills/correct/SKILL.md` | remove adapter line |
| `skills/create-formal-verification-skill/SKILL.md` | `plugins/pstack/skills/create-formal-verification-skill/SKILL.md` | remove adapter line |
| `skills/create-verification-skill/SKILL.md` | `plugins/pstack/skills/create-verification-skill/SKILL.md` | remove adapter line |
| `skills/create-verification-skill/references/feature-map-example/README.md` | `plugins/pstack/skills/create-verification-skill/references/feature-map-example/README.md` | verbatim |
| `skills/create-verification-skill/references/feature-map-example/create-note.md` | `plugins/pstack/skills/create-verification-skill/references/feature-map-example/create-note.md` | verbatim |
| `skills/create-verification-skill/references/feature-map-example/search.md` | `plugins/pstack/skills/create-verification-skill/references/feature-map-example/search.md` | verbatim |
| `skills/figure-it-out/SKILL.md` | `plugins/pstack/skills/figure-it-out/SKILL.md` | remove adapter line |
| `skills/how/SKILL.md` | `plugins/pstack/skills/how/SKILL.md` | remove adapter line |
| `skills/in-your-own-words/SKILL.md` | `plugins/pstack/skills/in-your-own-words/SKILL.md` | remove adapter line |
| `skills/interrogate/SKILL.md` | `plugins/pstack/skills/interrogate/SKILL.md` | remove adapter line |
| `skills/ketchup-video/SKILL.md` | `plugins/pstack/skills/ketchup-video/SKILL.md` | remove adapter line |
| `skills/ketchup/SKILL.md` | `plugins/pstack/skills/ketchup/SKILL.md` | remove adapter line |
| `skills/maintain-formal-verification-skill/SKILL.md` | `plugins/pstack/skills/maintain-formal-verification-skill/SKILL.md` | remove adapter line |
| `skills/maintain-verification-skill/SKILL.md` | `plugins/pstack/skills/maintain-verification-skill/SKILL.md` | remove adapter line |
| `skills/make-bot-ui/SKILL.md` | `plugins/pstack/skills/make-bot-ui/SKILL.md` | remove adapter line |
| `skills/no-comments/SKILL.md` | `plugins/pstack/skills/no-comments/SKILL.md` | remove adapter line |
| `skills/no-prose/SKILL.md` | `plugins/pstack/skills/no-prose/SKILL.md` | remove adapter line |
| `skills/poteto-help/SKILL.md` | `plugins/pstack/skills/poteto-help/SKILL.md` | remove adapter line |
| `skills/poteto-help/references/prompting.md` | `plugins/pstack/skills/poteto-help/references/prompting.md` | verbatim |
| `skills/poteto-help/references/recipes.md` | `plugins/pstack/skills/poteto-help/references/recipes.md` | verbatim |
| `skills/poteto-mode/SKILL.md` | `plugins/pstack/skills/poteto-mode/SKILL.md` | remove adapter line |
| `skills/poteto-mode/playbooks/authoring-a-skill.md` | `plugins/pstack/skills/poteto-mode/playbooks/authoring-a-skill.md` | verbatim |
| `skills/poteto-mode/playbooks/autonomous-run.md` | `plugins/pstack/skills/poteto-mode/playbooks/autonomous-run.md` | verbatim |
| `skills/poteto-mode/playbooks/autopilot-full.md` | `plugins/pstack/skills/poteto-mode/playbooks/autopilot-full.md` | verbatim |
| `skills/poteto-mode/playbooks/autopilot-stack.md` | `plugins/pstack/skills/poteto-mode/playbooks/autopilot-stack.md` | verbatim |
| `skills/poteto-mode/playbooks/babysit.md` | `plugins/pstack/skills/poteto-mode/playbooks/babysit.md` | verbatim |
| `skills/poteto-mode/playbooks/bug-fix.md` | `plugins/pstack/skills/poteto-mode/playbooks/bug-fix.md` | verbatim |
| `skills/poteto-mode/playbooks/eval.md` | `plugins/pstack/skills/poteto-mode/playbooks/eval.md` | verbatim |
| `skills/poteto-mode/playbooks/feature.md` | `plugins/pstack/skills/poteto-mode/playbooks/feature.md` | verbatim |
| `skills/poteto-mode/playbooks/hillclimb.md` | `plugins/pstack/skills/poteto-mode/playbooks/hillclimb.md` | verbatim |
| `skills/poteto-mode/playbooks/investigation.md` | `plugins/pstack/skills/poteto-mode/playbooks/investigation.md` | verbatim |
| `skills/poteto-mode/playbooks/multi-phase-plan.md` | `plugins/pstack/skills/poteto-mode/playbooks/multi-phase-plan.md` | verbatim |
| `skills/poteto-mode/playbooks/opening-a-pr.md` | `plugins/pstack/skills/poteto-mode/playbooks/opening-a-pr.md` | verbatim |
| `skills/poteto-mode/playbooks/pause-safely.md` | `plugins/pstack/skills/poteto-mode/playbooks/pause-safely.md` | verbatim |
| `skills/poteto-mode/playbooks/perf-issue.md` | `plugins/pstack/skills/poteto-mode/playbooks/perf-issue.md` | verbatim |
| `skills/poteto-mode/playbooks/prototype.md` | `plugins/pstack/skills/poteto-mode/playbooks/prototype.md` | verbatim |
| `skills/poteto-mode/playbooks/refactoring.md` | `plugins/pstack/skills/poteto-mode/playbooks/refactoring.md` | verbatim |
| `skills/poteto-mode/playbooks/runtime-forensics.md` | `plugins/pstack/skills/poteto-mode/playbooks/runtime-forensics.md` | verbatim |
| `skills/poteto-mode/playbooks/session-pickup.md` | `plugins/pstack/skills/poteto-mode/playbooks/session-pickup.md` | verbatim |
| `skills/poteto-mode/playbooks/shipping.md` | `plugins/pstack/skills/poteto-mode/playbooks/shipping.md` | verbatim |
| `skills/poteto-mode/playbooks/trace-forensics.md` | `plugins/pstack/skills/poteto-mode/playbooks/trace-forensics.md` | verbatim |
| `skills/poteto-mode/playbooks/visual-parity.md` | `plugins/pstack/skills/poteto-mode/playbooks/visual-parity.md` | verbatim |
| `skills/poteto-mode/playbooks/worktree-cleanup.md` | `plugins/pstack/skills/poteto-mode/playbooks/worktree-cleanup.md` | verbatim |
| `skills/poteto-mode/references/bugbot-triage.md` | `plugins/pstack/skills/poteto-mode/references/bugbot-triage.md` | verbatim |
| `skills/poteto-mode/scripts/bootstrap.ts` | `plugins/pstack/skills/poteto-mode/scripts/bootstrap.ts` | verbatim |
| `skills/poteto-mode/scripts/bun.lock` | `plugins/pstack/skills/poteto-mode/scripts/bun.lock` | verbatim |
| `skills/poteto-mode/scripts/package.json` | `plugins/pstack/skills/poteto-mode/scripts/package.json` | verbatim |
| `skills/poteto-mode/scripts/watch-pr/cli.test.ts` | `plugins/pstack/skills/poteto-mode/scripts/watch-pr/cli.test.ts` | verbatim |
| `skills/poteto-mode/scripts/watch-pr/cli.ts` | `plugins/pstack/skills/poteto-mode/scripts/watch-pr/cli.ts` | verbatim |
| `skills/poteto-mode/scripts/watch-pr/fakes.test-helper.ts` | `plugins/pstack/skills/poteto-mode/scripts/watch-pr/fakes.test-helper.ts` | verbatim |
| `skills/poteto-mode/scripts/watch-pr/github.test.ts` | `plugins/pstack/skills/poteto-mode/scripts/watch-pr/github.test.ts` | verbatim |
| `skills/poteto-mode/scripts/watch-pr/github.ts` | `plugins/pstack/skills/poteto-mode/scripts/watch-pr/github.ts` | verbatim |
| `skills/poteto-mode/scripts/watch-pr/policy.test.ts` | `plugins/pstack/skills/poteto-mode/scripts/watch-pr/policy.test.ts` | verbatim |
| `skills/poteto-mode/scripts/watch-pr/policy.ts` | `plugins/pstack/skills/poteto-mode/scripts/watch-pr/policy.ts` | verbatim |
| `skills/poteto-mode/scripts/watch-pr/render.ts` | `plugins/pstack/skills/poteto-mode/scripts/watch-pr/render.ts` | verbatim |
| `skills/poteto-mode/scripts/watch-pr/tsconfig.json` | `plugins/pstack/skills/poteto-mode/scripts/watch-pr/tsconfig.json` | verbatim |
| `skills/poteto-mode/scripts/watch-pr/types.compile.ts` | `plugins/pstack/skills/poteto-mode/scripts/watch-pr/types.compile.ts` | verbatim |
| `skills/poteto-mode/scripts/watch-pr/types.ts` | `plugins/pstack/skills/poteto-mode/scripts/watch-pr/types.ts` | verbatim |
| `skills/poteto-mode/scripts/watch-pr/watch-pr` | `plugins/pstack/skills/poteto-mode/scripts/watch-pr/watch-pr` | verbatim |
| `skills/poteto-mode/scripts/worktree-audit.sh` | `plugins/pstack/skills/poteto-mode/scripts/worktree-audit.sh` | verbatim |
| `skills/poteto-mode/worker.md` | `plugins/pstack/skills/poteto-mode/worker.md` | verbatim |
| `skills/principle-attack-the-premise/SKILL.md` | `plugins/pstack/skills/principle-attack-the-premise/SKILL.md` | remove adapter line |
| `skills/principle-boundary-discipline/SKILL.md` | `plugins/pstack/skills/principle-boundary-discipline/SKILL.md` | remove adapter line |
| `skills/principle-build-the-lever/SKILL.md` | `plugins/pstack/skills/principle-build-the-lever/SKILL.md` | remove adapter line |
| `skills/principle-encode-lessons-in-structure/SKILL.md` | `plugins/pstack/skills/principle-encode-lessons-in-structure/SKILL.md` | remove adapter line |
| `skills/principle-exhaust-the-design-space/SKILL.md` | `plugins/pstack/skills/principle-exhaust-the-design-space/SKILL.md` | remove adapter line |
| `skills/principle-experience-first/SKILL.md` | `plugins/pstack/skills/principle-experience-first/SKILL.md` | remove adapter line |
| `skills/principle-explain-the-number/SKILL.md` | `plugins/pstack/skills/principle-explain-the-number/SKILL.md` | remove adapter line |
| `skills/principle-fix-root-causes/SKILL.md` | `plugins/pstack/skills/principle-fix-root-causes/SKILL.md` | remove adapter line |
| `skills/principle-foundational-thinking/SKILL.md` | `plugins/pstack/skills/principle-foundational-thinking/SKILL.md` | remove adapter line |
| `skills/principle-guard-the-context-window/SKILL.md` | `plugins/pstack/skills/principle-guard-the-context-window/SKILL.md` | remove adapter line |
| `skills/principle-laziness-protocol/SKILL.md` | `plugins/pstack/skills/principle-laziness-protocol/SKILL.md` | remove adapter line |
| `skills/principle-make-operations-idempotent/SKILL.md` | `plugins/pstack/skills/principle-make-operations-idempotent/SKILL.md` | remove adapter line |
| `skills/principle-migrate-callers-then-delete-legacy-apis/SKILL.md` | `plugins/pstack/skills/principle-migrate-callers-then-delete-legacy-apis/SKILL.md` | remove adapter line |
| `skills/principle-minimize-reader-load/SKILL.md` | `plugins/pstack/skills/principle-minimize-reader-load/SKILL.md` | remove adapter line |
| `skills/principle-model-the-domain/SKILL.md` | `plugins/pstack/skills/principle-model-the-domain/SKILL.md` | remove adapter line |
| `skills/principle-never-block-on-the-human/SKILL.md` | `plugins/pstack/skills/principle-never-block-on-the-human/SKILL.md` | remove adapter line |
| `skills/principle-outcome-oriented-execution/SKILL.md` | `plugins/pstack/skills/principle-outcome-oriented-execution/SKILL.md` | remove adapter line |
| `skills/principle-prove-it-works/SKILL.md` | `plugins/pstack/skills/principle-prove-it-works/SKILL.md` | remove adapter line |
| `skills/principle-redesign-from-first-principles/SKILL.md` | `plugins/pstack/skills/principle-redesign-from-first-principles/SKILL.md` | remove adapter line |
| `skills/principle-separate-before-serializing-shared-state/SKILL.md` | `plugins/pstack/skills/principle-separate-before-serializing-shared-state/SKILL.md` | remove adapter line |
| `skills/principle-sequence-verifiable-units/SKILL.md` | `plugins/pstack/skills/principle-sequence-verifiable-units/SKILL.md` | remove adapter line |
| `skills/principle-subtract-before-you-add/SKILL.md` | `plugins/pstack/skills/principle-subtract-before-you-add/SKILL.md` | remove adapter line |
| `skills/principle-test-behavior-not-implementation/SKILL.md` | `plugins/pstack/skills/principle-test-behavior-not-implementation/SKILL.md` | remove adapter line |
| `skills/principle-type-system-discipline/SKILL.md` | `plugins/pstack/skills/principle-type-system-discipline/SKILL.md` | remove adapter line |
| `skills/recall/SKILL.md` | `plugins/pstack/skills/recall/SKILL.md` | remove adapter line |
| `skills/reflect/SKILL.md` | `plugins/pstack/skills/reflect/SKILL.md` | remove adapter line |
| `skills/reframe/SKILL.md` | `plugins/pstack/skills/reframe/SKILL.md` | remove adapter line |
| `skills/setup-pstack/SKILL.md` | `plugins/pstack/skills/setup-pstack/SKILL.md` | remove adapter line |
| `skills/sharpen/SKILL.md` | `plugins/pstack/skills/sharpen/SKILL.md` | remove adapter line |
| `skills/show-me-your-work/SKILL.md` | `plugins/pstack/skills/show-me-your-work/SKILL.md` | remove adapter line |
| `skills/show-me-your-work/references/decision-log-template.tsv` | `plugins/pstack/skills/show-me-your-work/references/decision-log-template.tsv` | verbatim |
| `skills/show-me-your-work/scripts/log.sh` | `plugins/pstack/skills/show-me-your-work/scripts/log.sh` | verbatim |
| `skills/statechart/SKILL.md` | `plugins/pstack/skills/statechart/SKILL.md` | remove adapter line |
| `skills/statechart/references/render.md` | `plugins/pstack/skills/statechart/references/render.md` | verbatim |
| `skills/statechart/scripts/backends/cfg.ts` | `plugins/pstack/skills/statechart/scripts/backends/cfg.ts` | verbatim |
| `skills/statechart/scripts/backends/mermaid.ts` | `plugins/pstack/skills/statechart/scripts/backends/mermaid.ts` | verbatim |
| `skills/statechart/scripts/backends/plain-text.ts` | `plugins/pstack/skills/statechart/scripts/backends/plain-text.ts` | verbatim |
| `skills/statechart/scripts/backends/report.ts` | `plugins/pstack/skills/statechart/scripts/backends/report.ts` | verbatim |
| `skills/statechart/scripts/frontends/config.ts` | `plugins/pstack/skills/statechart/scripts/frontends/config.ts` | verbatim |
| `skills/statechart/scripts/frontends/dot.ts` | `plugins/pstack/skills/statechart/scripts/frontends/dot.ts` | verbatim |
| `skills/statechart/scripts/frontends/marks.ts` | `plugins/pstack/skills/statechart/scripts/frontends/marks.ts` | verbatim |
| `skills/statechart/scripts/frontends/messages.ts` | `plugins/pstack/skills/statechart/scripts/frontends/messages.ts` | verbatim |
| `skills/statechart/scripts/frontends/spec.ts` | `plugins/pstack/skills/statechart/scripts/frontends/spec.ts` | verbatim |
| `skills/statechart/scripts/frontends/trace.ts` | `plugins/pstack/skills/statechart/scripts/frontends/trace.ts` | verbatim |
| `skills/statechart/scripts/frontends/value.ts` | `plugins/pstack/skills/statechart/scripts/frontends/value.ts` | verbatim |
| `skills/statechart/scripts/frontends/verdict.ts` | `plugins/pstack/skills/statechart/scripts/frontends/verdict.ts` | verbatim |
| `skills/statechart/scripts/frontends/view.ts` | `plugins/pstack/skills/statechart/scripts/frontends/view.ts` | verbatim |
| `skills/statechart/scripts/ir.ts` | `plugins/pstack/skills/statechart/scripts/ir.ts` | verbatim |
| `skills/statechart/scripts/janitor.ts` | `plugins/pstack/skills/statechart/scripts/janitor.ts` | verbatim |
| `skills/statechart/scripts/kill.ts` | `plugins/pstack/skills/statechart/scripts/kill.ts` | verbatim |
| `skills/statechart/scripts/lean/Extract.lean` | `plugins/pstack/skills/statechart/scripts/lean/Extract.lean` | verbatim |
| `skills/statechart/scripts/lean/backends/lemma-chart.ts` | `plugins/pstack/skills/statechart/scripts/lean/backends/lemma-chart.ts` | verbatim |
| `skills/statechart/scripts/lean/backends/mermaid.ts` | `plugins/pstack/skills/statechart/scripts/lean/backends/mermaid.ts` | verbatim |
| `skills/statechart/scripts/lean/backends/proof-chart.ts` | `plugins/pstack/skills/statechart/scripts/lean/backends/proof-chart.ts` | verbatim |
| `skills/statechart/scripts/lean/backends/report.ts` | `plugins/pstack/skills/statechart/scripts/lean/backends/report.ts` | verbatim |
| `skills/statechart/scripts/lean/frontends/facts.ts` | `plugins/pstack/skills/statechart/scripts/lean/frontends/facts.ts` | verbatim |
| `skills/statechart/scripts/lean/frontends/view.ts` | `plugins/pstack/skills/statechart/scripts/lean/frontends/view.ts` | verbatim |
| `skills/statechart/scripts/lean/ir.ts` | `plugins/pstack/skills/statechart/scripts/lean/ir.ts` | verbatim |
| `skills/statechart/scripts/lean/passes/attribute.ts` | `plugins/pstack/skills/statechart/scripts/lean/passes/attribute.ts` | verbatim |
| `skills/statechart/scripts/lean/passes/blocks.ts` | `plugins/pstack/skills/statechart/scripts/lean/passes/blocks.ts` | verbatim |
| `skills/statechart/scripts/lean/passes/budget.ts` | `plugins/pstack/skills/statechart/scripts/lean/passes/budget.ts` | verbatim |
| `skills/statechart/scripts/lean/passes/check.ts` | `plugins/pstack/skills/statechart/scripts/lean/passes/check.ts` | verbatim |
| `skills/statechart/scripts/lean/passes/contract.ts` | `plugins/pstack/skills/statechart/scripts/lean/passes/contract.ts` | verbatim |
| `skills/statechart/scripts/lean/passes/fold.ts` | `plugins/pstack/skills/statechart/scripts/lean/passes/fold.ts` | verbatim |
| `skills/statechart/scripts/lean/passes/inline.ts` | `plugins/pstack/skills/statechart/scripts/lean/passes/inline.ts` | verbatim |
| `skills/statechart/scripts/lean/passes/mark.ts` | `plugins/pstack/skills/statechart/scripts/lean/passes/mark.ts` | verbatim |
| `skills/statechart/scripts/lean/passes/reduce.ts` | `plugins/pstack/skills/statechart/scripts/lean/passes/reduce.ts` | verbatim |
| `skills/statechart/scripts/lean/passes/trust.ts` | `plugins/pstack/skills/statechart/scripts/lean/passes/trust.ts` | verbatim |
| `skills/statechart/scripts/lean/passes/view-lemmas.ts` | `plugins/pstack/skills/statechart/scripts/lean/passes/view-lemmas.ts` | verbatim |
| `skills/statechart/scripts/lean/pipeline.ts` | `plugins/pstack/skills/statechart/scripts/lean/pipeline.ts` | verbatim |
| `skills/statechart/scripts/lean/run.ts` | `plugins/pstack/skills/statechart/scripts/lean/run.ts` | verbatim |
| `skills/statechart/scripts/lean/toolchain.ts` | `plugins/pstack/skills/statechart/scripts/lean/toolchain.ts` | verbatim |
| `skills/statechart/scripts/package.json` | `plugins/pstack/skills/statechart/scripts/package.json` | verbatim |
| `skills/statechart/scripts/passes/annotate.ts` | `plugins/pstack/skills/statechart/scripts/passes/annotate.ts` | verbatim |
| `skills/statechart/scripts/passes/label.ts` | `plugins/pstack/skills/statechart/scripts/passes/label.ts` | verbatim |
| `skills/statechart/scripts/passes/lift.ts` | `plugins/pstack/skills/statechart/scripts/passes/lift.ts` | verbatim |
| `skills/statechart/scripts/passes/loop-check.ts` | `plugins/pstack/skills/statechart/scripts/passes/loop-check.ts` | verbatim |
| `skills/statechart/scripts/passes/paths.ts` | `plugins/pstack/skills/statechart/scripts/passes/paths.ts` | verbatim |
| `skills/statechart/scripts/passes/reach.ts` | `plugins/pstack/skills/statechart/scripts/passes/reach.ts` | verbatim |
| `skills/statechart/scripts/passes/region-check.ts` | `plugins/pstack/skills/statechart/scripts/passes/region-check.ts` | verbatim |
| `skills/statechart/scripts/passes/regions.ts` | `plugins/pstack/skills/statechart/scripts/passes/regions.ts` | verbatim |
| `skills/statechart/scripts/pipeline.ts` | `plugins/pstack/skills/statechart/scripts/pipeline.ts` | verbatim |
| `skills/statechart/scripts/run.ts` | `plugins/pstack/skills/statechart/scripts/run.ts` | verbatim |
| `skills/statechart/scripts/statechart` | `plugins/pstack/skills/statechart/scripts/statechart` | verbatim |
| `skills/statechart/scripts/statechart.ts` | `plugins/pstack/skills/statechart/scripts/statechart.ts` | verbatim |
| `skills/statechart/scripts/test/ConfigOracle.java` | `plugins/pstack/skills/statechart/scripts/test/ConfigOracle.java` | verbatim |
| `skills/statechart/scripts/test/chart.test.ts` | `plugins/pstack/skills/statechart/scripts/test/chart.test.ts` | verbatim |
| `skills/statechart/scripts/test/charts/Braces.mmd` | `plugins/pstack/skills/statechart/scripts/test/charts/Braces.mmd` | verbatim |
| `skills/statechart/scripts/test/charts/Escapes.mmd` | `plugins/pstack/skills/statechart/scripts/test/charts/Escapes.mmd` | verbatim |
| `skills/statechart/scripts/test/charts/Phases.mmd` | `plugins/pstack/skills/statechart/scripts/test/charts/Phases.mmd` | verbatim |
| `skills/statechart/scripts/test/cli.test.ts` | `plugins/pstack/skills/statechart/scripts/test/cli.test.ts` | verbatim |
| `skills/statechart/scripts/test/config-fuzz.test.ts` | `plugins/pstack/skills/statechart/scripts/test/config-fuzz.test.ts` | verbatim |
| `skills/statechart/scripts/test/corpus.test.ts` | `plugins/pstack/skills/statechart/scripts/test/corpus.test.ts` | verbatim |
| `skills/statechart/scripts/test/corpus/Counter/ChartRun.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/Counter/ChartRun.out` | verbatim |
| `skills/statechart/scripts/test/corpus/Counter/Counter.cfg` | `plugins/pstack/skills/statechart/scripts/test/corpus/Counter/Counter.cfg` | verbatim |
| `skills/statechart/scripts/test/corpus/Counter/Counter.tla` | `plugins/pstack/skills/statechart/scripts/test/corpus/Counter/Counter.tla` | verbatim |
| `skills/statechart/scripts/test/corpus/Counter/chart.mmd` | `plugins/pstack/skills/statechart/scripts/test/corpus/Counter/chart.mmd` | verbatim |
| `skills/statechart/scripts/test/corpus/Counter/graph.dot` | `plugins/pstack/skills/statechart/scripts/test/corpus/Counter/graph.dot` | verbatim |
| `skills/statechart/scripts/test/corpus/Counter/report.md` | `plugins/pstack/skills/statechart/scripts/test/corpus/Counter/report.md` | verbatim |
| `skills/statechart/scripts/test/corpus/Counter/sany.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/Counter/sany.out` | verbatim |
| `skills/statechart/scripts/test/corpus/Counter/verdict-1.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/Counter/verdict-1.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterAction/ChartRun.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterAction/ChartRun.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterAction/CounterAction.cfg` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterAction/CounterAction.cfg` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterAction/CounterAction.tla` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterAction/CounterAction.tla` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterAction/chart.mmd` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterAction/chart.mmd` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterAction/graph.dot` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterAction/graph.dot` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterAction/report.md` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterAction/report.md` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterAction/sany.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterAction/sany.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterAction/verdict-1.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterAction/verdict-1.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterAction/verdict-1.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterAction/verdict-1.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterAction/verdict-2.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterAction/verdict-2.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterAction/verdict-2.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterAction/verdict-2.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterAction/verdict-3.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterAction/verdict-3.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterDeadlock/ChartRun.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterDeadlock/ChartRun.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterDeadlock/CounterDeadlock.cfg` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterDeadlock/CounterDeadlock.cfg` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterDeadlock/CounterDeadlock.tla` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterDeadlock/CounterDeadlock.tla` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterDeadlock/chart.mmd` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterDeadlock/chart.mmd` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterDeadlock/graph.dot` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterDeadlock/graph.dot` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterDeadlock/report.md` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterDeadlock/report.md` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterDeadlock/sany.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterDeadlock/sany.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterDeadlock/verdict-1.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterDeadlock/verdict-1.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterDeadlock/verdict-1.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterDeadlock/verdict-1.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterDeadlock/verdict-2.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterDeadlock/verdict-2.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterDeadlock/verdict-2.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterDeadlock/verdict-2.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterFan/ChartRun.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterFan/ChartRun.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterFan/CounterFan.cfg` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterFan/CounterFan.cfg` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterFan/CounterFan.tla` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterFan/CounterFan.tla` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterFan/chart.mmd` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterFan/chart.mmd` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterFan/graph.dot` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterFan/graph.dot` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterFan/report.md` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterFan/report.md` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterFan/sany.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterFan/sany.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterFan/verdict-1.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterFan/verdict-1.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterFan/verdict-1.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterFan/verdict-1.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterFan/verdict-2.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterFan/verdict-2.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterGuard/ChartRun.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterGuard/ChartRun.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterGuard/ChartRun.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterGuard/ChartRun.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterGuard/CounterGuard.cfg` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterGuard/CounterGuard.cfg` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterGuard/CounterGuard.tla` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterGuard/CounterGuard.tla` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterGuard/chart.mmd` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterGuard/chart.mmd` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterGuard/graph.dot` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterGuard/graph.dot` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterGuard/report.md` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterGuard/report.md` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterGuard/sany.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterGuard/sany.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterGuard/verdict-1.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterGuard/verdict-1.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterGuard/verdict-1.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterGuard/verdict-1.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterGuard/verdict-2.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterGuard/verdict-2.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterGuard/verdict-2.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterGuard/verdict-2.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterInitPast/ChartRun.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterInitPast/ChartRun.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterInitPast/CounterInitPast.cfg` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterInitPast/CounterInitPast.cfg` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterInitPast/CounterInitPast.tla` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterInitPast/CounterInitPast.tla` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterInitPast/chart.mmd` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterInitPast/chart.mmd` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterInitPast/graph.dot` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterInitPast/graph.dot` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterInitPast/report.md` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterInitPast/report.md` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterInitPast/sany.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterInitPast/sany.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterInitPast/verdict-1.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterInitPast/verdict-1.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterInitPast/verdict-1.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterInitPast/verdict-1.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterInitPast/verdict-2.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterInitPast/verdict-2.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterInitPastHolds/ChartRun.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterInitPastHolds/ChartRun.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterInitPastHolds/CounterInitPastHolds.cfg` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterInitPastHolds/CounterInitPastHolds.cfg` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterInitPastHolds/CounterInitPastHolds.tla` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterInitPastHolds/CounterInitPastHolds.tla` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterInitPastHolds/chart.mmd` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterInitPastHolds/chart.mmd` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterInitPastHolds/graph.dot` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterInitPastHolds/graph.dot` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterInitPastHolds/report.md` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterInitPastHolds/report.md` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterInitPastHolds/sany.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterInitPastHolds/sany.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterInitPastHolds/verdict-1.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterInitPastHolds/verdict-1.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterInstance/ChartRun.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterInstance/ChartRun.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterInstance/CounterInstance.cfg` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterInstance/CounterInstance.cfg` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterInstance/CounterInstance.tla` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterInstance/CounterInstance.tla` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterInstance/CounterSteps.tla` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterInstance/CounterSteps.tla` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterInstance/chart.mmd` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterInstance/chart.mmd` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterInstance/graph.dot` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterInstance/graph.dot` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterInstance/report.md` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterInstance/report.md` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterInstance/sany.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterInstance/sany.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterInstance/verdict-1.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterInstance/verdict-1.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterInstance/verdict-1.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterInstance/verdict-1.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterJump/ChartRun.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterJump/ChartRun.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterJump/CounterJump.cfg` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterJump/CounterJump.cfg` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterJump/CounterJump.tla` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterJump/CounterJump.tla` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterJump/chart.mmd` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterJump/chart.mmd` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterJump/graph.dot` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterJump/graph.dot` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterJump/report.md` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterJump/report.md` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterJump/sany.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterJump/sany.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterJump/verdict-1.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterJump/verdict-1.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterJump/verdict-1.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterJump/verdict-1.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterJump/verdict-2.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterJump/verdict-2.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterLoop/ChartRun.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterLoop/ChartRun.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterLoop/CounterLoop.cfg` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterLoop/CounterLoop.cfg` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterLoop/CounterLoop.tla` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterLoop/CounterLoop.tla` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterLoop/chart.mmd` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterLoop/chart.mmd` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterLoop/graph.dot` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterLoop/graph.dot` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterLoop/report.md` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterLoop/report.md` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterLoop/sany.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterLoop/sany.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterLoop/verdict-1.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterLoop/verdict-1.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterLoop/verdict-1.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterLoop/verdict-1.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterOrder/ChartRun.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterOrder/ChartRun.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterOrder/CounterOrder.cfg` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterOrder/CounterOrder.cfg` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterOrder/CounterOrder.tla` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterOrder/CounterOrder.tla` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterOrder/chart.mmd` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterOrder/chart.mmd` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterOrder/graph.dot` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterOrder/graph.dot` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterOrder/report.md` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterOrder/report.md` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterOrder/sany.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterOrder/sany.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterOrder/verdict-1.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterOrder/verdict-1.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterOrder/verdict-1.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterOrder/verdict-1.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterOrder/verdict-2.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterOrder/verdict-2.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterOrder/verdict-2.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterOrder/verdict-2.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterRules/ChartRun.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterRules/ChartRun.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterRules/CounterRules.cfg` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterRules/CounterRules.cfg` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterRules/CounterRules.tla` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterRules/CounterRules.tla` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterRules/Moves.tla` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterRules/Moves.tla` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterRules/chart.mmd` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterRules/chart.mmd` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterRules/graph.dot` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterRules/graph.dot` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterRules/report.md` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterRules/report.md` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterRules/sany.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterRules/sany.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterRules/verdict-1.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterRules/verdict-1.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterRules/verdict-1.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterRules/verdict-1.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterRules/verdict-2.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterRules/verdict-2.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterRules/verdict-2.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterRules/verdict-2.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterRules/verdict-3.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterRules/verdict-3.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterRules/verdict-3.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterRules/verdict-3.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterRules/verdict-4.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterRules/verdict-4.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterStart/ChartRun.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterStart/ChartRun.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterStart/CounterStart.cfg` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterStart/CounterStart.cfg` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterStart/CounterStart.tla` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterStart/CounterStart.tla` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterStart/chart.mmd` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterStart/chart.mmd` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterStart/graph.dot` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterStart/graph.dot` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterStart/report.md` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterStart/report.md` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterStart/sany.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterStart/sany.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterStart/verdict-1.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterStart/verdict-1.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterStart/verdict-1.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterStart/verdict-1.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterStart/verdict-2.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterStart/verdict-2.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterStop/ChartRun.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterStop/ChartRun.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterStop/CounterStop.cfg` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterStop/CounterStop.cfg` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterStop/CounterStop.tla` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterStop/CounterStop.tla` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterStop/chart.mmd` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterStop/chart.mmd` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterStop/graph.dot` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterStop/graph.dot` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterStop/report.md` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterStop/report.md` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterStop/sany.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterStop/sany.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterStop/verdict-1.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterStop/verdict-1.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterTie/ChartRun.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterTie/ChartRun.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterTie/CounterTie.cfg` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterTie/CounterTie.cfg` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterTie/CounterTie.tla` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterTie/CounterTie.tla` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterTie/chart.mmd` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterTie/chart.mmd` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterTie/graph.dot` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterTie/graph.dot` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterTie/report.md` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterTie/report.md` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterTie/sany.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterTie/sany.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterTie/verdict-1.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterTie/verdict-1.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterTie/verdict-1.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterTie/verdict-1.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterTie/verdict-2.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterTie/verdict-2.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterTie/verdict-2.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterTie/verdict-2.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterTie/verdict-3.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterTie/verdict-3.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterTie/verdict-3.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterTie/verdict-3.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterTie/verdict-4.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterTie/verdict-4.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterTieInGraph/ChartRun.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterTieInGraph/ChartRun.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterTieInGraph/CounterTieInGraph.cfg` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterTieInGraph/CounterTieInGraph.cfg` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterTieInGraph/CounterTieInGraph.tla` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterTieInGraph/CounterTieInGraph.tla` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterTieInGraph/chart.mmd` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterTieInGraph/chart.mmd` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterTieInGraph/graph.dot` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterTieInGraph/graph.dot` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterTieInGraph/report.md` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterTieInGraph/report.md` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterTieInGraph/sany.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterTieInGraph/sany.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterTieInGraph/verdict-1.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterTieInGraph/verdict-1.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterTieInGraph/verdict-1.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterTieInGraph/verdict-1.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterTieInGraph/verdict-2.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterTieInGraph/verdict-2.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterView/ChartRun.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterView/ChartRun.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterView/CounterView.cfg` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterView/CounterView.cfg` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterView/CounterView.tla` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterView/CounterView.tla` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterView/chart.mmd` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterView/chart.mmd` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterView/graph.dot` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterView/graph.dot` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterView/report.md` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterView/report.md` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterView/sany.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterView/sany.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterView/verdict-1.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterView/verdict-1.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterView/verdict-1.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterView/verdict-1.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterView/verdict-2.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterView/verdict-2.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterView/verdict-2.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterView/verdict-2.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterView/verdict-3.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterView/verdict-3.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterView/verdict-3.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterView/verdict-3.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterView/verdict-4.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterView/verdict-4.out` | verbatim |
| `skills/statechart/scripts/test/corpus/CounterView/view.mjs` | `plugins/pstack/skills/statechart/scripts/test/corpus/CounterView/view.mjs` | verbatim |
| `skills/statechart/scripts/test/corpus/DieHard/ChartRun.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/DieHard/ChartRun.out` | verbatim |
| `skills/statechart/scripts/test/corpus/DieHard/DieHard.cfg` | `plugins/pstack/skills/statechart/scripts/test/corpus/DieHard/DieHard.cfg` | verbatim |
| `skills/statechart/scripts/test/corpus/DieHard/DieHard.tla` | `plugins/pstack/skills/statechart/scripts/test/corpus/DieHard/DieHard.tla` | verbatim |
| `skills/statechart/scripts/test/corpus/DieHard/chart.mmd` | `plugins/pstack/skills/statechart/scripts/test/corpus/DieHard/chart.mmd` | verbatim |
| `skills/statechart/scripts/test/corpus/DieHard/graph.dot` | `plugins/pstack/skills/statechart/scripts/test/corpus/DieHard/graph.dot` | verbatim |
| `skills/statechart/scripts/test/corpus/DieHard/report.md` | `plugins/pstack/skills/statechart/scripts/test/corpus/DieHard/report.md` | verbatim |
| `skills/statechart/scripts/test/corpus/DieHard/sany.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/DieHard/sany.out` | verbatim |
| `skills/statechart/scripts/test/corpus/DieHard/verdict-1.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/DieHard/verdict-1.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/DieHard/verdict-1.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/DieHard/verdict-1.out` | verbatim |
| `skills/statechart/scripts/test/corpus/DieHard/verdict-2.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/DieHard/verdict-2.out` | verbatim |
| `skills/statechart/scripts/test/corpus/FirstRule/ChartRun.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/FirstRule/ChartRun.out` | verbatim |
| `skills/statechart/scripts/test/corpus/FirstRule/FirstRule.cfg` | `plugins/pstack/skills/statechart/scripts/test/corpus/FirstRule/FirstRule.cfg` | verbatim |
| `skills/statechart/scripts/test/corpus/FirstRule/FirstRule.tla` | `plugins/pstack/skills/statechart/scripts/test/corpus/FirstRule/FirstRule.tla` | verbatim |
| `skills/statechart/scripts/test/corpus/FirstRule/chart.mmd` | `plugins/pstack/skills/statechart/scripts/test/corpus/FirstRule/chart.mmd` | verbatim |
| `skills/statechart/scripts/test/corpus/FirstRule/graph.dot` | `plugins/pstack/skills/statechart/scripts/test/corpus/FirstRule/graph.dot` | verbatim |
| `skills/statechart/scripts/test/corpus/FirstRule/report.md` | `plugins/pstack/skills/statechart/scripts/test/corpus/FirstRule/report.md` | verbatim |
| `skills/statechart/scripts/test/corpus/FirstRule/sany.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/FirstRule/sany.out` | verbatim |
| `skills/statechart/scripts/test/corpus/FirstRule/verdict-1.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/FirstRule/verdict-1.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/FirstRule/verdict-1.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/FirstRule/verdict-1.out` | verbatim |
| `skills/statechart/scripts/test/corpus/FirstRule/verdict-2.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/FirstRule/verdict-2.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/FirstRule/verdict-2.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/FirstRule/verdict-2.out` | verbatim |
| `skills/statechart/scripts/test/corpus/FirstRule/verdict-3.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/FirstRule/verdict-3.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/FirstRule/verdict-3.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/FirstRule/verdict-3.out` | verbatim |
| `skills/statechart/scripts/test/corpus/FirstRule/verdict-4.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/FirstRule/verdict-4.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/FirstRule/verdict-4.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/FirstRule/verdict-4.out` | verbatim |
| `skills/statechart/scripts/test/corpus/HiddenClock/ChartRun.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/HiddenClock/ChartRun.out` | verbatim |
| `skills/statechart/scripts/test/corpus/HiddenClock/HiddenClock.cfg` | `plugins/pstack/skills/statechart/scripts/test/corpus/HiddenClock/HiddenClock.cfg` | verbatim |
| `skills/statechart/scripts/test/corpus/HiddenClock/HiddenClock.tla` | `plugins/pstack/skills/statechart/scripts/test/corpus/HiddenClock/HiddenClock.tla` | verbatim |
| `skills/statechart/scripts/test/corpus/HiddenClock/chart.mmd` | `plugins/pstack/skills/statechart/scripts/test/corpus/HiddenClock/chart.mmd` | verbatim |
| `skills/statechart/scripts/test/corpus/HiddenClock/graph.dot` | `plugins/pstack/skills/statechart/scripts/test/corpus/HiddenClock/graph.dot` | verbatim |
| `skills/statechart/scripts/test/corpus/HiddenClock/report.md` | `plugins/pstack/skills/statechart/scripts/test/corpus/HiddenClock/report.md` | verbatim |
| `skills/statechart/scripts/test/corpus/HiddenClock/sany.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/HiddenClock/sany.out` | verbatim |
| `skills/statechart/scripts/test/corpus/HiddenClock/verdict-1.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/HiddenClock/verdict-1.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/HiddenClock/verdict-1.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/HiddenClock/verdict-1.out` | verbatim |
| `skills/statechart/scripts/test/corpus/Login/ChartRun.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/Login/ChartRun.out` | verbatim |
| `skills/statechart/scripts/test/corpus/Login/Login.cfg` | `plugins/pstack/skills/statechart/scripts/test/corpus/Login/Login.cfg` | verbatim |
| `skills/statechart/scripts/test/corpus/Login/Login.tla` | `plugins/pstack/skills/statechart/scripts/test/corpus/Login/Login.tla` | verbatim |
| `skills/statechart/scripts/test/corpus/Login/chart.mmd` | `plugins/pstack/skills/statechart/scripts/test/corpus/Login/chart.mmd` | verbatim |
| `skills/statechart/scripts/test/corpus/Login/graph.dot` | `plugins/pstack/skills/statechart/scripts/test/corpus/Login/graph.dot` | verbatim |
| `skills/statechart/scripts/test/corpus/Login/report.md` | `plugins/pstack/skills/statechart/scripts/test/corpus/Login/report.md` | verbatim |
| `skills/statechart/scripts/test/corpus/Login/sany.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/Login/sany.out` | verbatim |
| `skills/statechart/scripts/test/corpus/Login/verdict-1.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/Login/verdict-1.out` | verbatim |
| `skills/statechart/scripts/test/corpus/Login/view.mjs` | `plugins/pstack/skills/statechart/scripts/test/corpus/Login/view.mjs` | verbatim |
| `skills/statechart/scripts/test/corpus/LoginGuarded/ChartRun.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/LoginGuarded/ChartRun.out` | verbatim |
| `skills/statechart/scripts/test/corpus/LoginGuarded/LoginGuarded.cfg` | `plugins/pstack/skills/statechart/scripts/test/corpus/LoginGuarded/LoginGuarded.cfg` | verbatim |
| `skills/statechart/scripts/test/corpus/LoginGuarded/LoginGuarded.tla` | `plugins/pstack/skills/statechart/scripts/test/corpus/LoginGuarded/LoginGuarded.tla` | verbatim |
| `skills/statechart/scripts/test/corpus/LoginGuarded/chart.mmd` | `plugins/pstack/skills/statechart/scripts/test/corpus/LoginGuarded/chart.mmd` | verbatim |
| `skills/statechart/scripts/test/corpus/LoginGuarded/graph.dot` | `plugins/pstack/skills/statechart/scripts/test/corpus/LoginGuarded/graph.dot` | verbatim |
| `skills/statechart/scripts/test/corpus/LoginGuarded/report.md` | `plugins/pstack/skills/statechart/scripts/test/corpus/LoginGuarded/report.md` | verbatim |
| `skills/statechart/scripts/test/corpus/LoginGuarded/sany.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/LoginGuarded/sany.out` | verbatim |
| `skills/statechart/scripts/test/corpus/LoginGuarded/verdict-1.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/LoginGuarded/verdict-1.out` | verbatim |
| `skills/statechart/scripts/test/corpus/LoginGuarded/view.mjs` | `plugins/pstack/skills/statechart/scripts/test/corpus/LoginGuarded/view.mjs` | verbatim |
| `skills/statechart/scripts/test/corpus/LoginParallel/ChartRun.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/LoginParallel/ChartRun.out` | verbatim |
| `skills/statechart/scripts/test/corpus/LoginParallel/LoginParallel.cfg` | `plugins/pstack/skills/statechart/scripts/test/corpus/LoginParallel/LoginParallel.cfg` | verbatim |
| `skills/statechart/scripts/test/corpus/LoginParallel/LoginParallel.tla` | `plugins/pstack/skills/statechart/scripts/test/corpus/LoginParallel/LoginParallel.tla` | verbatim |
| `skills/statechart/scripts/test/corpus/LoginParallel/chart.mmd` | `plugins/pstack/skills/statechart/scripts/test/corpus/LoginParallel/chart.mmd` | verbatim |
| `skills/statechart/scripts/test/corpus/LoginParallel/graph.dot` | `plugins/pstack/skills/statechart/scripts/test/corpus/LoginParallel/graph.dot` | verbatim |
| `skills/statechart/scripts/test/corpus/LoginParallel/report.md` | `plugins/pstack/skills/statechart/scripts/test/corpus/LoginParallel/report.md` | verbatim |
| `skills/statechart/scripts/test/corpus/LoginParallel/sany.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/LoginParallel/sany.out` | verbatim |
| `skills/statechart/scripts/test/corpus/LoginParallel/verdict-1.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/LoginParallel/verdict-1.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/LoginParallel/verdict-1.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/LoginParallel/verdict-1.out` | verbatim |
| `skills/statechart/scripts/test/corpus/LoginParallel/verdict-2.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/LoginParallel/verdict-2.out` | verbatim |
| `skills/statechart/scripts/test/corpus/LoginParallel/view.mjs` | `plugins/pstack/skills/statechart/scripts/test/corpus/LoginParallel/view.mjs` | verbatim |
| `skills/statechart/scripts/test/corpus/MediaPlayer/ChartRun.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/MediaPlayer/ChartRun.out` | verbatim |
| `skills/statechart/scripts/test/corpus/MediaPlayer/MediaPlayer.cfg` | `plugins/pstack/skills/statechart/scripts/test/corpus/MediaPlayer/MediaPlayer.cfg` | verbatim |
| `skills/statechart/scripts/test/corpus/MediaPlayer/MediaPlayer.tla` | `plugins/pstack/skills/statechart/scripts/test/corpus/MediaPlayer/MediaPlayer.tla` | verbatim |
| `skills/statechart/scripts/test/corpus/MediaPlayer/chart.mmd` | `plugins/pstack/skills/statechart/scripts/test/corpus/MediaPlayer/chart.mmd` | verbatim |
| `skills/statechart/scripts/test/corpus/MediaPlayer/graph.dot` | `plugins/pstack/skills/statechart/scripts/test/corpus/MediaPlayer/graph.dot` | verbatim |
| `skills/statechart/scripts/test/corpus/MediaPlayer/report.md` | `plugins/pstack/skills/statechart/scripts/test/corpus/MediaPlayer/report.md` | verbatim |
| `skills/statechart/scripts/test/corpus/MediaPlayer/sany.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/MediaPlayer/sany.out` | verbatim |
| `skills/statechart/scripts/test/corpus/MediaPlayer/verdict-1.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/MediaPlayer/verdict-1.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/MediaPlayer/verdict-1.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/MediaPlayer/verdict-1.out` | verbatim |
| `skills/statechart/scripts/test/corpus/MediaPlayer/verdict-2.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/MediaPlayer/verdict-2.out` | verbatim |
| `skills/statechart/scripts/test/corpus/MediaPlayer/view.mjs` | `plugins/pstack/skills/statechart/scripts/test/corpus/MediaPlayer/view.mjs` | verbatim |
| `skills/statechart/scripts/test/corpus/MediaPlayerFixed/ChartRun.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/MediaPlayerFixed/ChartRun.out` | verbatim |
| `skills/statechart/scripts/test/corpus/MediaPlayerFixed/MediaPlayerFixed.cfg` | `plugins/pstack/skills/statechart/scripts/test/corpus/MediaPlayerFixed/MediaPlayerFixed.cfg` | verbatim |
| `skills/statechart/scripts/test/corpus/MediaPlayerFixed/MediaPlayerFixed.tla` | `plugins/pstack/skills/statechart/scripts/test/corpus/MediaPlayerFixed/MediaPlayerFixed.tla` | verbatim |
| `skills/statechart/scripts/test/corpus/MediaPlayerFixed/chart.mmd` | `plugins/pstack/skills/statechart/scripts/test/corpus/MediaPlayerFixed/chart.mmd` | verbatim |
| `skills/statechart/scripts/test/corpus/MediaPlayerFixed/graph.dot` | `plugins/pstack/skills/statechart/scripts/test/corpus/MediaPlayerFixed/graph.dot` | verbatim |
| `skills/statechart/scripts/test/corpus/MediaPlayerFixed/report.md` | `plugins/pstack/skills/statechart/scripts/test/corpus/MediaPlayerFixed/report.md` | verbatim |
| `skills/statechart/scripts/test/corpus/MediaPlayerFixed/sany.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/MediaPlayerFixed/sany.out` | verbatim |
| `skills/statechart/scripts/test/corpus/MediaPlayerFixed/verdict-1.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/MediaPlayerFixed/verdict-1.out` | verbatim |
| `skills/statechart/scripts/test/corpus/MediaPlayerFixed/view.mjs` | `plugins/pstack/skills/statechart/scripts/test/corpus/MediaPlayerFixed/view.mjs` | verbatim |
| `skills/statechart/scripts/test/corpus/MediaPlayerProps/ChartRun.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/MediaPlayerProps/ChartRun.out` | verbatim |
| `skills/statechart/scripts/test/corpus/MediaPlayerProps/MediaPlayer.tla` | `plugins/pstack/skills/statechart/scripts/test/corpus/MediaPlayerProps/MediaPlayer.tla` | verbatim |
| `skills/statechart/scripts/test/corpus/MediaPlayerProps/MediaPlayerProps.cfg` | `plugins/pstack/skills/statechart/scripts/test/corpus/MediaPlayerProps/MediaPlayerProps.cfg` | verbatim |
| `skills/statechart/scripts/test/corpus/MediaPlayerProps/MediaPlayerProps.tla` | `plugins/pstack/skills/statechart/scripts/test/corpus/MediaPlayerProps/MediaPlayerProps.tla` | verbatim |
| `skills/statechart/scripts/test/corpus/MediaPlayerProps/chart.mmd` | `plugins/pstack/skills/statechart/scripts/test/corpus/MediaPlayerProps/chart.mmd` | verbatim |
| `skills/statechart/scripts/test/corpus/MediaPlayerProps/graph.dot` | `plugins/pstack/skills/statechart/scripts/test/corpus/MediaPlayerProps/graph.dot` | verbatim |
| `skills/statechart/scripts/test/corpus/MediaPlayerProps/report.md` | `plugins/pstack/skills/statechart/scripts/test/corpus/MediaPlayerProps/report.md` | verbatim |
| `skills/statechart/scripts/test/corpus/MediaPlayerProps/sany.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/MediaPlayerProps/sany.out` | verbatim |
| `skills/statechart/scripts/test/corpus/MediaPlayerProps/verdict-1.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/MediaPlayerProps/verdict-1.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/MediaPlayerProps/verdict-1.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/MediaPlayerProps/verdict-1.out` | verbatim |
| `skills/statechart/scripts/test/corpus/MediaPlayerProps/verdict-2.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/MediaPlayerProps/verdict-2.out` | verbatim |
| `skills/statechart/scripts/test/corpus/MediaPlayerProps/verdict-3.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/MediaPlayerProps/verdict-3.out` | verbatim |
| `skills/statechart/scripts/test/corpus/MediaPlayerProps/verdict-4.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/MediaPlayerProps/verdict-4.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/MediaPlayerProps/verdict-4.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/MediaPlayerProps/verdict-4.out` | verbatim |
| `skills/statechart/scripts/test/corpus/MediaPlayerProps/verdict-5.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/MediaPlayerProps/verdict-5.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/MediaPlayerProps/verdict-5.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/MediaPlayerProps/verdict-5.out` | verbatim |
| `skills/statechart/scripts/test/corpus/MediaPlayerProps/verdict-6.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/MediaPlayerProps/verdict-6.out` | verbatim |
| `skills/statechart/scripts/test/corpus/MediaPlayerProps/view.mjs` | `plugins/pstack/skills/statechart/scripts/test/corpus/MediaPlayerProps/view.mjs` | verbatim |
| `skills/statechart/scripts/test/corpus/PickWorker/ChartRun.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/PickWorker/ChartRun.out` | verbatim |
| `skills/statechart/scripts/test/corpus/PickWorker/PickWorker.cfg` | `plugins/pstack/skills/statechart/scripts/test/corpus/PickWorker/PickWorker.cfg` | verbatim |
| `skills/statechart/scripts/test/corpus/PickWorker/PickWorker.tla` | `plugins/pstack/skills/statechart/scripts/test/corpus/PickWorker/PickWorker.tla` | verbatim |
| `skills/statechart/scripts/test/corpus/PickWorker/chart.mmd` | `plugins/pstack/skills/statechart/scripts/test/corpus/PickWorker/chart.mmd` | verbatim |
| `skills/statechart/scripts/test/corpus/PickWorker/graph.dot` | `plugins/pstack/skills/statechart/scripts/test/corpus/PickWorker/graph.dot` | verbatim |
| `skills/statechart/scripts/test/corpus/PickWorker/report.md` | `plugins/pstack/skills/statechart/scripts/test/corpus/PickWorker/report.md` | verbatim |
| `skills/statechart/scripts/test/corpus/PickWorker/sany.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/PickWorker/sany.out` | verbatim |
| `skills/statechart/scripts/test/corpus/PickWorker/verdict-1.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/PickWorker/verdict-1.out` | verbatim |
| `skills/statechart/scripts/test/corpus/Shadow/ChartRun.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/Shadow/ChartRun.out` | verbatim |
| `skills/statechart/scripts/test/corpus/Shadow/Shadow.cfg` | `plugins/pstack/skills/statechart/scripts/test/corpus/Shadow/Shadow.cfg` | verbatim |
| `skills/statechart/scripts/test/corpus/Shadow/Shadow.tla` | `plugins/pstack/skills/statechart/scripts/test/corpus/Shadow/Shadow.tla` | verbatim |
| `skills/statechart/scripts/test/corpus/Shadow/ShadowLib.tla` | `plugins/pstack/skills/statechart/scripts/test/corpus/Shadow/ShadowLib.tla` | verbatim |
| `skills/statechart/scripts/test/corpus/Shadow/ShadowSub.tla` | `plugins/pstack/skills/statechart/scripts/test/corpus/Shadow/ShadowSub.tla` | verbatim |
| `skills/statechart/scripts/test/corpus/Shadow/chart.mmd` | `plugins/pstack/skills/statechart/scripts/test/corpus/Shadow/chart.mmd` | verbatim |
| `skills/statechart/scripts/test/corpus/Shadow/graph.dot` | `plugins/pstack/skills/statechart/scripts/test/corpus/Shadow/graph.dot` | verbatim |
| `skills/statechart/scripts/test/corpus/Shadow/report.md` | `plugins/pstack/skills/statechart/scripts/test/corpus/Shadow/report.md` | verbatim |
| `skills/statechart/scripts/test/corpus/Shadow/sany.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/Shadow/sany.out` | verbatim |
| `skills/statechart/scripts/test/corpus/Shadow/verdict-1.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/Shadow/verdict-1.out` | verbatim |
| `skills/statechart/scripts/test/corpus/SpacedNames/ChartRun.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/SpacedNames/ChartRun.out` | verbatim |
| `skills/statechart/scripts/test/corpus/SpacedNames/SpacedNames.cfg` | `plugins/pstack/skills/statechart/scripts/test/corpus/SpacedNames/SpacedNames.cfg` | verbatim |
| `skills/statechart/scripts/test/corpus/SpacedNames/SpacedNames.tla` | `plugins/pstack/skills/statechart/scripts/test/corpus/SpacedNames/SpacedNames.tla` | verbatim |
| `skills/statechart/scripts/test/corpus/SpacedNames/chart.mmd` | `plugins/pstack/skills/statechart/scripts/test/corpus/SpacedNames/chart.mmd` | verbatim |
| `skills/statechart/scripts/test/corpus/SpacedNames/graph.dot` | `plugins/pstack/skills/statechart/scripts/test/corpus/SpacedNames/graph.dot` | verbatim |
| `skills/statechart/scripts/test/corpus/SpacedNames/report.md` | `plugins/pstack/skills/statechart/scripts/test/corpus/SpacedNames/report.md` | verbatim |
| `skills/statechart/scripts/test/corpus/SpacedNames/sany.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/SpacedNames/sany.out` | verbatim |
| `skills/statechart/scripts/test/corpus/SpacedNames/verdict-1.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/SpacedNames/verdict-1.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/SpacedNames/verdict-1.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/SpacedNames/verdict-1.out` | verbatim |
| `skills/statechart/scripts/test/corpus/SpacedNames/verdict-2.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/SpacedNames/verdict-2.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/SpacedNames/verdict-2.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/SpacedNames/verdict-2.out` | verbatim |
| `skills/statechart/scripts/test/corpus/TwoPhase/ChartRun.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/TwoPhase/ChartRun.out` | verbatim |
| `skills/statechart/scripts/test/corpus/TwoPhase/TwoPhase.cfg` | `plugins/pstack/skills/statechart/scripts/test/corpus/TwoPhase/TwoPhase.cfg` | verbatim |
| `skills/statechart/scripts/test/corpus/TwoPhase/TwoPhase.tla` | `plugins/pstack/skills/statechart/scripts/test/corpus/TwoPhase/TwoPhase.tla` | verbatim |
| `skills/statechart/scripts/test/corpus/TwoPhase/chart.mmd` | `plugins/pstack/skills/statechart/scripts/test/corpus/TwoPhase/chart.mmd` | verbatim |
| `skills/statechart/scripts/test/corpus/TwoPhase/graph.dot` | `plugins/pstack/skills/statechart/scripts/test/corpus/TwoPhase/graph.dot` | verbatim |
| `skills/statechart/scripts/test/corpus/TwoPhase/report.md` | `plugins/pstack/skills/statechart/scripts/test/corpus/TwoPhase/report.md` | verbatim |
| `skills/statechart/scripts/test/corpus/TwoPhase/sany.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/TwoPhase/sany.out` | verbatim |
| `skills/statechart/scripts/test/corpus/TwoPhase/verdict-1.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/TwoPhase/verdict-1.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/TwoPhase/verdict-1.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/TwoPhase/verdict-1.out` | verbatim |
| `skills/statechart/scripts/test/corpus/TwoPhase/verdict-2.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/TwoPhase/verdict-2.out` | verbatim |
| `skills/statechart/scripts/test/corpus/TwoPhase/view.mjs` | `plugins/pstack/skills/statechart/scripts/test/corpus/TwoPhase/view.mjs` | verbatim |
| `skills/statechart/scripts/test/corpus/TwoPhaseFixed/ChartRun.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/TwoPhaseFixed/ChartRun.out` | verbatim |
| `skills/statechart/scripts/test/corpus/TwoPhaseFixed/TwoPhaseFixed.cfg` | `plugins/pstack/skills/statechart/scripts/test/corpus/TwoPhaseFixed/TwoPhaseFixed.cfg` | verbatim |
| `skills/statechart/scripts/test/corpus/TwoPhaseFixed/TwoPhaseFixed.tla` | `plugins/pstack/skills/statechart/scripts/test/corpus/TwoPhaseFixed/TwoPhaseFixed.tla` | verbatim |
| `skills/statechart/scripts/test/corpus/TwoPhaseFixed/chart.mmd` | `plugins/pstack/skills/statechart/scripts/test/corpus/TwoPhaseFixed/chart.mmd` | verbatim |
| `skills/statechart/scripts/test/corpus/TwoPhaseFixed/graph.dot` | `plugins/pstack/skills/statechart/scripts/test/corpus/TwoPhaseFixed/graph.dot` | verbatim |
| `skills/statechart/scripts/test/corpus/TwoPhaseFixed/report.md` | `plugins/pstack/skills/statechart/scripts/test/corpus/TwoPhaseFixed/report.md` | verbatim |
| `skills/statechart/scripts/test/corpus/TwoPhaseFixed/sany.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/TwoPhaseFixed/sany.out` | verbatim |
| `skills/statechart/scripts/test/corpus/TwoPhaseFixed/verdict-1.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/TwoPhaseFixed/verdict-1.out` | verbatim |
| `skills/statechart/scripts/test/corpus/TwoPhaseFixed/view.mjs` | `plugins/pstack/skills/statechart/scripts/test/corpus/TwoPhaseFixed/view.mjs` | verbatim |
| `skills/statechart/scripts/test/corpus/TypeGuard/ChartRun.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/TypeGuard/ChartRun.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/TypeGuard/ChartRun.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/TypeGuard/ChartRun.out` | verbatim |
| `skills/statechart/scripts/test/corpus/TypeGuard/TypeGuard.cfg` | `plugins/pstack/skills/statechart/scripts/test/corpus/TypeGuard/TypeGuard.cfg` | verbatim |
| `skills/statechart/scripts/test/corpus/TypeGuard/TypeGuard.tla` | `plugins/pstack/skills/statechart/scripts/test/corpus/TypeGuard/TypeGuard.tla` | verbatim |
| `skills/statechart/scripts/test/corpus/TypeGuard/chart.mmd` | `plugins/pstack/skills/statechart/scripts/test/corpus/TypeGuard/chart.mmd` | verbatim |
| `skills/statechart/scripts/test/corpus/TypeGuard/graph.dot` | `plugins/pstack/skills/statechart/scripts/test/corpus/TypeGuard/graph.dot` | verbatim |
| `skills/statechart/scripts/test/corpus/TypeGuard/report.md` | `plugins/pstack/skills/statechart/scripts/test/corpus/TypeGuard/report.md` | verbatim |
| `skills/statechart/scripts/test/corpus/TypeGuard/sany.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/TypeGuard/sany.out` | verbatim |
| `skills/statechart/scripts/test/corpus/TypeGuard/verdict-1.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/TypeGuard/verdict-1.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/TypeGuard/verdict-1.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/TypeGuard/verdict-1.out` | verbatim |
| `skills/statechart/scripts/test/corpus/TypeGuard/verdict-2.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/TypeGuard/verdict-2.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/TypeGuard/verdict-2.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/TypeGuard/verdict-2.out` | verbatim |
| `skills/statechart/scripts/test/corpus/UserNoDeadlock/ChartRun.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/UserNoDeadlock/ChartRun.out` | verbatim |
| `skills/statechart/scripts/test/corpus/UserNoDeadlock/UserNoDeadlock.cfg` | `plugins/pstack/skills/statechart/scripts/test/corpus/UserNoDeadlock/UserNoDeadlock.cfg` | verbatim |
| `skills/statechart/scripts/test/corpus/UserNoDeadlock/UserNoDeadlock.tla` | `plugins/pstack/skills/statechart/scripts/test/corpus/UserNoDeadlock/UserNoDeadlock.tla` | verbatim |
| `skills/statechart/scripts/test/corpus/UserNoDeadlock/chart.mmd` | `plugins/pstack/skills/statechart/scripts/test/corpus/UserNoDeadlock/chart.mmd` | verbatim |
| `skills/statechart/scripts/test/corpus/UserNoDeadlock/graph.dot` | `plugins/pstack/skills/statechart/scripts/test/corpus/UserNoDeadlock/graph.dot` | verbatim |
| `skills/statechart/scripts/test/corpus/UserNoDeadlock/report.md` | `plugins/pstack/skills/statechart/scripts/test/corpus/UserNoDeadlock/report.md` | verbatim |
| `skills/statechart/scripts/test/corpus/UserNoDeadlock/sany.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/UserNoDeadlock/sany.out` | verbatim |
| `skills/statechart/scripts/test/corpus/UserNoDeadlock/verdict-1.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/UserNoDeadlock/verdict-1.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/UserNoDeadlock/verdict-1.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/UserNoDeadlock/verdict-1.out` | verbatim |
| `skills/statechart/scripts/test/corpus/UserNoDeadlock/verdict-2.exit` | `plugins/pstack/skills/statechart/scripts/test/corpus/UserNoDeadlock/verdict-2.exit` | verbatim |
| `skills/statechart/scripts/test/corpus/UserNoDeadlock/verdict-2.out` | `plugins/pstack/skills/statechart/scripts/test/corpus/UserNoDeadlock/verdict-2.out` | verbatim |
| `skills/statechart/scripts/test/differential.test.ts` | `plugins/pstack/skills/statechart/scripts/test/differential.test.ts` | verbatim |
| `skills/statechart/scripts/test/drawn.ts` | `plugins/pstack/skills/statechart/scripts/test/drawn.ts` | verbatim |
| `skills/statechart/scripts/test/grid/Grid.cfg` | `plugins/pstack/skills/statechart/scripts/test/grid/Grid.cfg` | verbatim |
| `skills/statechart/scripts/test/grid/Grid.tla` | `plugins/pstack/skills/statechart/scripts/test/grid/Grid.tla` | verbatim |
| `skills/statechart/scripts/test/grid/sany.out` | `plugins/pstack/skills/statechart/scripts/test/grid/sany.out` | verbatim |
| `skills/statechart/scripts/test/java.ts` | `plugins/pstack/skills/statechart/scripts/test/java.ts` | verbatim |
| `skills/statechart/scripts/test/labels.ts` | `plugins/pstack/skills/statechart/scripts/test/labels.ts` | verbatim |
| `skills/statechart/scripts/test/lean-attribute.test.ts` | `plugins/pstack/skills/statechart/scripts/test/lean-attribute.test.ts` | verbatim |
| `skills/statechart/scripts/test/lean-cli.test.ts` | `plugins/pstack/skills/statechart/scripts/test/lean-cli.test.ts` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/BranchFold/BranchFold.lean` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/BranchFold/BranchFold.lean` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/BranchFold/expected.exit` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/BranchFold/expected.exit` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/BranchFold/facts.json` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/BranchFold/facts.json` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/BranchFold/lemmas.mmd` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/BranchFold/lemmas.mmd` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/BranchFold/proof.mmd` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/BranchFold/proof.mmd` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/BranchFold/report.md` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/BranchFold/report.md` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/Clean/Clean.lean` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/Clean/Clean.lean` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/Clean/expected.exit` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/Clean/expected.exit` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/Clean/facts.json` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/Clean/facts.json` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/Clean/lemmas.mmd` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/Clean/lemmas.mmd` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/Clean/proof.mmd` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/Clean/proof.mmd` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/Clean/report.md` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/Clean/report.md` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/CustomAxiom/CustomAxiom.lean` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/CustomAxiom/CustomAxiom.lean` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/CustomAxiom/expected.exit` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/CustomAxiom/expected.exit` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/CustomAxiom/facts.json` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/CustomAxiom/facts.json` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/CustomAxiom/lemmas.mmd` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/CustomAxiom/lemmas.mmd` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/CustomAxiom/proof.mmd` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/CustomAxiom/proof.mmd` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/CustomAxiom/report.md` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/CustomAxiom/report.md` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/EquationArms/EquationArms.lean` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/EquationArms/EquationArms.lean` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/EquationArms/expected.exit` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/EquationArms/expected.exit` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/EquationArms/facts.json` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/EquationArms/facts.json` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/EquationArms/lemmas.mmd` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/EquationArms/lemmas.mmd` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/EquationArms/proof.mmd` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/EquationArms/proof.mmd` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/EquationArms/report.md` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/EquationArms/report.md` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/ErrorTactic/ErrorTactic.lean` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/ErrorTactic/ErrorTactic.lean` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/ErrorTactic/expected.exit` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/ErrorTactic/expected.exit` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/ErrorTactic/facts.json` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/ErrorTactic/facts.json` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/ErrorTactic/lemmas.mmd` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/ErrorTactic/lemmas.mmd` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/ErrorTactic/proof.mmd` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/ErrorTactic/proof.mmd` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/ErrorTactic/report.md` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/ErrorTactic/report.md` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/InlineSubproof/InlineSubproof.lean` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/InlineSubproof/InlineSubproof.lean` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/InlineSubproof/expected.exit` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/InlineSubproof/expected.exit` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/InlineSubproof/facts.json` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/InlineSubproof/facts.json` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/InlineSubproof/lemmas.mmd` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/InlineSubproof/lemmas.mmd` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/InlineSubproof/proof.mmd` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/InlineSubproof/proof.mmd` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/InlineSubproof/report.md` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/InlineSubproof/report.md` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/Mutual/Mutual.lean` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/Mutual/Mutual.lean` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/Mutual/expected.exit` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/Mutual/expected.exit` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/Mutual/facts.json` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/Mutual/facts.json` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/Mutual/lemmas.mmd` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/Mutual/lemmas.mmd` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/Mutual/proof.mmd` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/Mutual/proof.mmd` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/Mutual/report.md` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/Mutual/report.md` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/NativeDecide/NativeDecide.lean` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/NativeDecide/NativeDecide.lean` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/NativeDecide/expected.exit` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/NativeDecide/expected.exit` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/NativeDecide/facts.json` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/NativeDecide/facts.json` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/NativeDecide/lemmas.mmd` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/NativeDecide/lemmas.mmd` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/NativeDecide/proof.mmd` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/NativeDecide/proof.mmd` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/NativeDecide/report.md` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/NativeDecide/report.md` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/TermMode/TermMode.lean` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/TermMode/TermMode.lean` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/TermMode/expected.exit` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/TermMode/expected.exit` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/TermMode/facts.json` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/TermMode/facts.json` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/TermMode/lemmas.mmd` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/TermMode/lemmas.mmd` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/TermMode/report.md` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/TermMode/report.md` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/WithSorry/WithSorry.lean` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/WithSorry/WithSorry.lean` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/WithSorry/expected.exit` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/WithSorry/expected.exit` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/WithSorry/facts.json` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/WithSorry/facts.json` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/WithSorry/lemmas.mmd` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/WithSorry/lemmas.mmd` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/WithSorry/proof.mmd` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/WithSorry/proof.mmd` | verbatim |
| `skills/statechart/scripts/test/lean-corpus/WithSorry/report.md` | `plugins/pstack/skills/statechart/scripts/test/lean-corpus/WithSorry/report.md` | verbatim |
| `skills/statechart/scripts/test/lean-deps.test.ts` | `plugins/pstack/skills/statechart/scripts/test/lean-deps.test.ts` | verbatim |
| `skills/statechart/scripts/test/lean-live.test.ts` | `plugins/pstack/skills/statechart/scripts/test/lean-live.test.ts` | verbatim |
| `skills/statechart/scripts/test/lean-render.test.ts` | `plugins/pstack/skills/statechart/scripts/test/lean-render.test.ts` | verbatim |
| `skills/statechart/scripts/test/lean-steps.test.ts` | `plugins/pstack/skills/statechart/scripts/test/lean-steps.test.ts` | verbatim |
| `skills/statechart/scripts/test/lean-view.test.ts` | `plugins/pstack/skills/statechart/scripts/test/lean-view.test.ts` | verbatim |
| `skills/statechart/scripts/test/messages.test.ts` | `plugins/pstack/skills/statechart/scripts/test/messages.test.ts` | verbatim |
| `skills/statechart/scripts/test/pipeline.test.ts` | `plugins/pstack/skills/statechart/scripts/test/pipeline.test.ts` | verbatim |
| `skills/statechart/scripts/test/plain-tlc.test.ts` | `plugins/pstack/skills/statechart/scripts/test/plain-tlc.test.ts` | verbatim |
| `skills/statechart/scripts/test/render.test.ts` | `plugins/pstack/skills/statechart/scripts/test/render.test.ts` | verbatim |
| `skills/statechart/scripts/test/tlc-out.test.ts` | `plugins/pstack/skills/statechart/scripts/test/tlc-out.test.ts` | verbatim |
| `skills/statechart/scripts/test/tlc.ts` | `plugins/pstack/skills/statechart/scripts/test/tlc.ts` | verbatim |
| `skills/statechart/scripts/tsconfig.json` | `plugins/pstack/skills/statechart/scripts/tsconfig.json` | verbatim |
| `skills/statechart/scripts/worker.ts` | `plugins/pstack/skills/statechart/scripts/worker.ts` | verbatim |
| `skills/swarm/SKILL.md` | `plugins/pstack/skills/swarm/SKILL.md` | remove adapter line |
| `skills/tdd/SKILL.md` | `plugins/pstack/skills/tdd/SKILL.md` | remove adapter line |
| `skills/teach/SKILL.md` | `plugins/pstack/skills/teach/SKILL.md` | remove adapter line |
| `skills/technical-writing/SKILL.md` | `plugins/pstack/skills/technical-writing/SKILL.md` | remove adapter line |
| `skills/typescript-best-practices/SKILL.md` | `plugins/pstack/skills/typescript-best-practices/SKILL.md` | remove adapter line |
| `skills/typescript-best-practices/references/patterns.md` | `plugins/pstack/skills/typescript-best-practices/references/patterns.md` | verbatim |
| `skills/unslop/SKILL.md` | `plugins/pstack/skills/unslop/SKILL.md` | remove adapter line |
| `skills/why/SKILL.md` | `plugins/pstack/skills/why/SKILL.md` | remove adapter line |
