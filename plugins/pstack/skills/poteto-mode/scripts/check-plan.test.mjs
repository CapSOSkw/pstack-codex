import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const validator = fileURLToPath(new URL('./check-plan.mjs', import.meta.url));
const playbook = fs.readFileSync(new URL('../playbooks/multi-phase-plan.md', import.meta.url), 'utf8');
const skeleton = playbook.match(/````markdown\n([\s\S]*?)\n````/u)?.[1];
assert.ok(skeleton, 'the shipped playbook contains its runnable plan skeleton');

function populatedPlan() {
  const fields = new Map([
    ['Program', 'Search accessibility'],
    ['Task as a verb phrase', 'Expose search completion to screen readers'],
    ['plugin-root', '/opt/pstack'],
    ['execution playbook', 'autopilot-full'],
    ['control skill path', '.agents/skills/verify-search/SKILL.md'],
    ['each other leaf skill the program uses', 'interrogate/SKILL.md'],
    ['PR id', 'PR-1'], ['PR ids', 'PR-1'], ['PR id or class', 'PR-1'],
    ['PR id, or None.', 'None.'], ['pr-id', '1'],
    ['base-branch', 'main'], ['head-branch', 'search-accessibility'],
    ['head SHA', 'a'.repeat(40)], ['n', '1'],
    ['path', 'src/search.ts'], ['glob', 'src/search*'],
    ['slug', 'search-complete'], ['media path', '/tmp/search-evidence'],
    ['command', 'npm test -- search'], ['value', '20 milliseconds'],
    ['first environment', 'desktop'], ['second environment', 'mobile'],
    ['predicate', 'the results and accessible status agree'],
    ['Scenario.', 'Submit a keyboard-only search and inspect the accessible status.'],
    ['the same load-bearing scenario', 'a keyboard-only search'],
    ['the behavior the diff adds plus the end state the user waits for', 'the accessible completion status'],
    ['One change. Name the symbol and the file.', 'Update announceResults in src/search.ts.'],
    ['One observable result, with the exact log line or screen state.', 'The accessible status reads Search complete.'],
    ['Test file and the case it gains.', 'search.test.ts gains a completion-announcement case.'],
  ]);
  // These fixtures exercise the published structural contract, not whether a
  // real implementation has satisfied the evidence described in its plan.
  let populated = skeleton;
  while (/<[^<>]+>/u.test(populated)) {
    populated = populated.replace(/<([^<>]+)>/gu, (_match, field) => fields.get(field) ?? 'The operator verifies the search completion evidence before merge.');
  }
  return populated
    .replace('  - [ ] PR-1 and PR-1 are independent and first. Both branch from `main`.\n  - [ ] PR-1 after PR-1.', '  - [ ] PR-1 is independent and branches from `main`.')
    .replace('PR-1 change an interaction.', 'PR-1 changes an interaction.');
}

function check(plan) {
  const temporary = fs.mkdtempSync(path.join(os.tmpdir(), 'pstack-plan-test-'));
  try {
    const file = path.join(temporary, 'plan with spaces.md');
    fs.writeFileSync(file, plan);
    const result = spawnSync(process.execPath, [validator, file], { encoding: 'utf8', timeout: 5000 });
    assert.ifError(result.error);
    assert.equal(result.signal, null);
    return result;
  } finally {
    fs.rmSync(temporary, { recursive: true, force: true });
  }
}

test('populated shipped plan skeleton satisfies its validator', () => {
  const plan = populatedPlan();
  assert.doesNotMatch(plan, /<[^<>]+>/u);
  const result = check(plan);
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /1 PR sections, 0 problems/u);
});

test('a populated plan with a missing review gate is rejected', () => {
  const plan = populatedPlan().replace(/\*\*Review gate\.\*\*[\s\S]*?(?=\*\*Merge\.\*\*)/u, '');
  const result = check(plan);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /expected \[.*Review gate\./u);
});

test('an interaction review gate without operator evidence is rejected', () => {
  const plan = populatedPlan().replace(/\*\*Review gate\.\*\*[\s\S]*?(?=\*\*Merge\.\*\*)/u, '**Review gate.** Review required.\n\n- [ ] Approve it.\n\n');
  const result = check(plan);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Review gate lacks "operator"/u);
});

for (const configured of ['example-model', 'inherit-parent']) {
  test(`configured worker choice ${configured} is accepted`, () => {
    const plan = populatedPlan().replaceAll('`inherit-parent`', `\`${configured}\``);
    const result = check(plan);
    assert.equal(result.status, 0, result.stderr);
  });
}

test('an unfilled worker model placeholder is rejected', () => {
  const result = check(populatedPlan().replaceAll('`inherit-parent`', '`<swarm workers model>`'));
  assert.equal(result.status, 1);
  assert.match(result.stderr, /must name ten lanes/);
});

test('a plan without the hourly audit cadence is rejected', () => {
  const result = check(populatedPlan().replace('hourly audit tick', 'audit tick when remembered'));
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Program checklist lacks "hourly audit tick"/u);
});

function planAt(level, count) {
  const live = count === 0 ? 'N/A. Static or local check only.' : 'At the PR head.\n' +
    Array.from({ length: count }, (_, i) => `- [ ] Lane ${i + 1}. Save \`run-${i}.log\`. Pass when the probe passes.`).join('\n');
  return populatedPlan()
    .replace('L4.', `L${level}.`)
    .replace(/^- \[ \] Independent review\. Audit.*\n/mu, '')
    .replace(/\*\*Verify, live\.\*\*[\s\S]*?(?=\*\*Review gate\.\*\*)/u,
      `**Verify, live.** ${live}\n\n**Verify, perf.** N/A. No performance impact.\n\n`);
}

test('lower levels allow justified exclusions and scale live verification', () => {
  for (const [level, count] of [[0, 0], [1, 0], [2, 1], [3, 2]]) {
    const plan = planAt(level, count);
    const result = check(level < 3 ? plan.replace(/^- \[ \] Independent review\..*\n/mu, '') : plan);
    assert.equal(result.status, 0, result.stderr);
  }
});

test('invalid level, unjustified exclusions and missing live checks fail', () => {
  for (const plan of [
    planAt(5, 1), planAt(2, 0), planAt(3, 1), planAt(0, 0).replace(/N\/A\..*/u, 'N/A.'),
    planAt(1, 0).replace('N/A. No performance impact.', 'N/A. No performance impact.\n- [ ] Probe.'),
    planAt(3, 2).replace('Lane 2.', 'Lane 1.'),
    planAt(3, 2).replace('Independent review.', 'Self review.'),
    planAt(2, 1).replace('Save `run-0.log`.', ''),
    planAt(2, 1).replace('Pass when', 'Review if'),
  ]) assert.equal(check(plan).status, 1);
});

test('strict plans require a regression, two environments, both audits, ten lanes and performance', () => {
  const plan = populatedPlan();
  for (const changed of [
    plan.replace('Regression lane against trunk.', ''),
    plan.replace('Save `search-complete.png`', 'Save `<slug>.png`'),
    plan.replace('Pass when the results and accessible status agree', 'Pass when <predicate>'),
    plan.replace(/^- \[ \] Metric\. .*$/mu, '- [ ] Metric.'),
    plan.replace(/\*\*Review gate\.\*\*[\s\S]*?(?=\*\*Merge\.\*\*)/u, '**Review gate.** None.\n\n'),
    plan.replace('Environment `mobile`', 'Environment `desktop`'),
    plan.replace('Independent review.', 'Self review.'),
    plan.replace(/^- \[ \] Lane 10\..*$/mu, ''),
    plan.replace(/\*\*Verify, perf\.\*\*[\s\S]*?(?=\*\*Review gate\.\*\*)/u,
      '**Verify, perf.** N/A. Skip.\n\n'),
  ]) assert.equal(check(changed).status, 1);
});

test('legacy plans keep the original ten-lane verification rules', () => {
  const rule = 'Tests alone are not sufficient verification. A PR is verified only when its unit, live, and perf boxes are all checked.';
  const plan = populatedPlan()
    .replace('Verify each PR at its declared level.', rule)
    .replace(/\*\*Verify, unit\.\*\* L4\..*/u, `**Verify, unit.** ${rule}`)
    .replace('**Verify, live.**', `**Verify, live.** ${rule}`)
    .replace('**Verify, perf.** Required.', `**Verify, perf.** ${rule}`)
    .replaceAll(/Environment `[^`]+`\./gu, '')
    .replaceAll(/^- \[ \] Independent review\..*\n/gmu, '');
  const result = check(plan);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(check(plan.replace('Lane 10.', 'Lane 11.')).status, 1);
  assert.equal(check(plan.replace('Metric.', 'Omitted.')).status, 1);
});
