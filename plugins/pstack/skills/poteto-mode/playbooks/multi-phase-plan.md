### Multi-phase or multi-PR plan

**Deliver a plan only.** Keep the work within the requested scope. A plan does not authorize prototypes, branches, scheduling, publication or implementation. If the request is read-only, return the plan in chat.

1. For a small change with an obvious approach, give a short plan and verification level in chat. For a local plan without PRs, list stages, dependencies and verification in the response or requested file. Reserve the PR checklist and checker below for multi-PR work.
2. Use existing evidence first. Run `playbooks/prototype.md` only for unresolved technical choices within the authorized scope. Mark remaining unknowns in Appendix A. For prototypes actually run, include the revision and available evidence there. Ask the operator only about a product or preference call that no run can settle. Give options (the **never-block-on-the-human** principle skill).
3. Explore locally unless authorized parallel investigation will help. Resolve roles under CODEX.md. Ask each worker for only the relevant files, conventions, test commands and entry points.
4. For multi-PR plans use the skeleton below. Fill every placeholder. When saving a plan is in scope and the operator has not named a path, use `<repo>/.codex/pstack-runs/<run-name>/docs/`. Keep every heading and every sub-block in the order shown. One section per PR. One PR is one change with its own evidence (the **sequence-verifiable-units** principle skill). Name the execution playbook in **How to read this**. Pick `playbooks/autopilot-full.md` when the run may merge. Pick `playbooks/autopilot-stack.md` when the operator lands the PRs. A standing program takes `playbooks/orchestrate.md`.
5. Write under `$technical-writing` in full, then `$unslop`. The body is one Diátaxis mode, how-to. Appendices hold explanation and reference. Each heading states the task or the finding. No long dashes. No mid-sentence colons.
6. For a saved multi-PR plan run `node <plugin-root>/skills/poteto-mode/scripts/check-plan.mjs <plan.md>` and fix every line it prints (the **encode-lessons-in-structure** principle skill).
7. Hand back the plan and, when saved, the path and checker output. Stop. Execution starts on the operator's explicit go, under the execution playbook the plan names.

**Verification.** Apply [verification by risk](../../../docs/verification.md) per PR. Preserve the headings. The skeleton shows L4, the strict option. Keep the checker's fixed labels in English and write the explanations in the operator's language. Replace its verification blocks as follows.

- Start **Verify, unit.** with `L0.` through `L4.` and a reason. Include at least one static or unit check. Keep one `Independent review.` box at L3 and two with different focuses at L4. These checks are separate from operator review.
- For L0 or L1 with no live check, use `**Verify, live.** N/A. <reason>` with no boxes. For L0 to L3 with live checks, use `**Verify, live.** At the PR head.` and number boxes consecutively from `Lane 1.` with a scenario, `Save` path and `Pass when` predicate. Include at least one live lane at L2 and two at L3. At L4 retain all ten lanes, the regression against trunk and at least two distinct named environments. Use the resolved `swarm workers` choice in place of `inherit-parent` when configured and allowed. Omit both overrides for inheritance.
- Keep **Verify, perf.** with all four boxes at L4 and for any performance impact or claim. Otherwise write `**Verify, perf.** N/A. <reason>` with no boxes.
- Keep the operator review gate for interaction changes. Otherwise use `**Review gate.** None. <reason>` with no boxes. Adapt the shared boot and merge steps to the checks and authorizations that apply. Leave required checks open when blocked.

**Control skill.** Pick it by surface. Browser, Electron, and web UIs use the available Codex browser or computer-use skill. CLIs and TUIs use terminal tools or a project verification skill. Native mobile uses whatever simulator-driving skill the repo has. A PR that touches two surfaces gets lanes on both. A surface with no control skill is a risk in Appendix C, and its live block still names how each lane drives it.

````markdown
# <Program> plan

<Under ten lines. What changes, for whom, the rule the program enforces, and the PR ids in order.>

## How to read this

One box is one unit of work. Every box names the evidence that checks it. A nested box is a sub-step of the box above it. Check a box only when its evidence exists, a file, a log line, a screenshot, a test run, or a SHA. The body is a how-to. The appendices explain and record.

The program runs `<plugin-root>/skills/poteto-mode/playbooks/<execution playbook>.md`. <Who merges, and which PR ids are the operator's items that stop at merge-ready.>

Verify each PR at its declared level. Record the final version, environment, verifier, command or steps, expected and observed result and evidence for every check. Mark failed, blocked and untested checks separately. Only a passing result closes a required check.

## Program checklist

### Arm the program

- [ ] State the protocol and this plan to the operator, then stop. Start execution only on the operator's explicit go.
- [ ] On the operator's go, save the durable program objective with this exact text. Create a Codex goal only if the operator explicitly requests one. "<The plan path, the PR ids in order, the verification rule, who merges, and the done condition.>"
- [ ] Read the workflow files from the installed pstack plugin at program start. Re-read affected instructions if they change or context is lost. Resolve the project control skill from the current trunk separately.
  - [ ] `<plugin-root>/skills/poteto-mode/playbooks/<execution playbook>.md`
  - [ ] `<plugin-root>/skills/swarm/SKILL.md`
  - [ ] `git show origin/main:<control skill path>`
  - [ ] `<plugin-root>/skills/poteto-mode/playbooks/opening-a-pr.md`
  - [ ] `<plugin-root>/skills/<each other leaf skill the program uses>`
- [ ] Record whether the operator requested an hourly audit tick. Schedule a Codex heartbeat only if requested and supported. Otherwise record that no future wake is armed and skip the tick prompt. Never leave the cadence to memory.
- [ ] For an authorized tick, use this prompt. "Re-read the installed execution playbook and the durable program objective (and the Codex goal when explicitly requested). Audit the operation against both and fix drift in this tick. Probe every active lane and judge progress by side effects only. Confirm a stuck writer has stopped and released its checkout and devices before reassigning those resources. Then post a status message to the operator only for tracked changes not already reported, such as a PR opened, a new code-ready head, a round or verdict, a merge, a stuck agent and the action taken, a blocker added or cleared, or a decision the operator must make. Name those changes only. Do not repeat the queue table, merged list, or unchanged blockers. Stay quiet if nothing changed. Log the tick and what it reported, or none, in the decision trail."
- [ ] On the operator's hold or stand-down, send every owner a zero-writes order at once.

### Spawn owners

- [ ] Assign one owner per PR within the allowed scope and available capacity. Keep an independent verifier for each PR before merge.
- [ ] Follow this dependency graph. Start dependent work only after its parent merges, or base it on the parent branch when the execution playbook stacks.
  - [ ] <PR id> and <PR id> are independent and first. Both branch from `main`.
  - [ ] <PR id> after <PR id>.
- [ ] Hold the file boundaries. <PR id or class> touches only `<glob>`.
- [ ] Hold the review gate. <PR ids> change an interaction. They wait for the operator's review in chat with screenshots and a video before merge.

### PR mechanics, for every PR

Keep only the operations covered by the request under CODEX.md. Without publication scope, run local checks, report the evidence and leave remote actions out of the checklist.

- [ ] Resolve the forge once. Default to `gh`; if `command -v origin` succeeds and Origin can resolve the repository, use `origin pr` for every PR operation. Record any fallback to `gh`. Never require `gt`.
- [ ] Unless the operator requested a draft, open the PR ready per **Opening a PR**. For ready PRs, use a built-in PR tool for operations it supports, otherwise use `origin pr create --status open --base <base-branch>` or `gh pr create --base <base-branch>` according to the resolved forge. A stack child targets its parent branch.
- [ ] Run the repo's lint and typecheck once before the PR-facing push. Push with hooks on.
- [ ] Run a focused diff cleanup before each commit and `$no-comments` before review.
- [ ] Triage every Bugbot and security-reviewer comment per `../references/bugbot-triage.md`.
- [ ] Rebase onto current trunk before the code-ready report and babysit. Keep that merge base in fix rounds. Rebase again only at merge prep, on a `git merge-tree` conflict with trunk, or on a CI failure that comes from a change on trunk.

### Verdict and merge, for every PR

- [ ] Verify the declared checks at the code-ready head. Run the planned lanes under `<plugin-root>/skills/swarm/SKILL.md` only where delegation is appropriate and allowed. The root audits actual evidence before issuing the verdict.
- [ ] Reassess scope after every change. Repeat affected checks on the final version. Retain earlier evidence only under `playbooks/shipping.md` with documented equivalence. Require passing results for all applicable checks and green CI on the final PR head.
- [ ] <The merge or append rule from the execution playbook, subject to authorization.>

### Boot recipe, for every live lane

Run the planned scenarios in capacity-bounded waves. Isolate writers in separate worktrees and serialize shared devices, browser profiles and simulators. For PRs without live checks, record the reason and skip this section.

- [ ] In an isolated worktree, confirm the tested revision matches `<head SHA>`.
- [ ] <Start the backend and the surface. Wait for ready.>
- [ ] <Deliver input through the control skill. Name the read-only diagnostics.>
- [ ] Save each lane's screenshot or log under a unique run and revision path and return the paths with the report.

## <Task as a verb phrase> (<PR id>)

**Depends on.** <PR id, or None.>

**Files.**

- [ ] Edit `<path>`.
- [ ] Create `<path>`.
- [ ] Delete `<path>`.

**Build.**

- [ ] <One change. Name the symbol and the file.>

**You see.**

- [ ] <One observable result, with the exact log line or screen state.>

**Verify, unit.** L4. <Why this change requires strict verification.>

- [ ] <Test file and the case it gains.> Run `<command>`.
- [ ] Independent review. Check the final diff and regression coverage.
- [ ] Independent review. Audit live and performance evidence against the tested build.

**Verify, live.** Ten lanes on `inherit-parent` at the PR head, per the boot recipe.

- [ ] Lane 1. Regression lane against trunk. Environment `<first environment>`. Run <the same load-bearing scenario> at trunk and head. If trunk lacks the feature, record that and gate <the behavior the diff adds plus the end state the user waits for>. Save `<slug>.png`. Pass when <predicate>.
- [ ] Lane 2. Environment `<second environment>`. <Scenario.> Save `<slug>.png`. Pass when <predicate>.
- [ ] Lane 3. <Scenario.> Save `<slug>.png`. Pass when <predicate>.
- [ ] Lane 4. <Scenario.> Save `<slug>.png`. Pass when <predicate>.
- [ ] Lane 5. <Scenario.> Save `<slug>.png`. Pass when <predicate>.
- [ ] Lane 6. <Scenario.> Save `<slug>.png`. Pass when <predicate>.
- [ ] Lane 7. <Scenario.> Save `<slug>.png`. Pass when <predicate>.
- [ ] Lane 8. <Scenario.> Save `<slug>.png`. Pass when <predicate>.
- [ ] Lane 9. <Scenario.> Save `<slug>.png`. Pass when <predicate>.
- [ ] Lane 10. <Scenario.> Save `<slug>.png`. Pass when <predicate>.

**Verify, perf.** Required.

- [ ] Metric. <What is measured at both trunk and head. If trunk lacks the feature, also name the diff-added work and the end-to-end state the user waits for.>
- [ ] Probe. <The command or procedure, run at trunk and at the head, interleaved. Both sides must produce the metric.>
- [ ] Baseline. Record the trunk <value> first.
- [ ] Rule. <Head against trunk, with the number that fails. If the scenarios differ, add absolute budgets for the diff-added work and the user-visible end state instead of an invalid ratio.>

**Review gate.** The operator reviews before merge.

- [ ] Copy lane <n> screenshots into `<media path>/<pr-id>-review-<slug>.png`.
- [ ] Record a 30 to 60 second video of the change in the lane's verification environment. Save it as `<media path>/<pr-id>-review.mp4`.
- [ ] Post the screenshots and the video in chat. Stop at merge-ready. Wait for the operator's click.

**Merge.**

- [ ] Root's clean verdict at the exact head SHA.
- [ ] Bugbot triage done.
- [ ] Confirm the verdict and green CI cover the final head and base after any rebase.
- [ ] <The owner squash-merges its own PR, or the root appends it to the base-branch stack and the operator lands it bottom-up.>

## Close the program

- [ ] Confirm evidence for every applicable box. Report and leave open any unmet requirements.
- [ ] Reply to the operator with the report the execution playbook names.

## Appendix A. Prototype evidence

<Each open question a prototype answered, with the branch, the SHA, and the artifact links. Each question that stays unproven.>

## Appendix B. Alternatives rejected

<Each approach weighed and why it lost.>

## Appendix C. Risks

<Each risk with the PR it lands in and what the owner watches.>

## Appendix D. Links and reading list

<Docs to read before editing. Which PRs get `<plugin-root>/skills/how/SKILL.md` and `<plugin-root>/skills/interrogate/SKILL.md`. The trail per `<plugin-root>/skills/show-me-your-work/SKILL.md`.>
````

**Reply** with the plan or its path, PR dependencies, levels and review gates. Report prototype evidence, remaining unknowns and any checker result.
