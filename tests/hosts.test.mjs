import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const plugin = fileURLToPath(new URL('../plugins/pstack/', import.meta.url));
const helper = join(plugin, 'skills/setup-pstack/scripts/configure.mjs');

test('host previews, pins and stale writes are isolated', t => {
  const home = mkdtempSync(join(tmpdir(), 'pstack profiles '));
  t.after(() => rmSync(home, {recursive: true, force: true}));
  const env = {...process.env, HOME: home, USERPROFILE: home, CODEX_HOME: join(home, 'custom codex')};
  function run(host, patch, digest, expected = 0) {
    const args = [helper, '--host', host];
    if (digest) args.push('--apply', digest);
    const result = spawnSync(process.execPath, args, {env, encoding: 'utf8', input: JSON.stringify(patch)});
    assert.equal(result.status, expected, result.stderr);
    return expected ? result.stderr : JSON.parse(result.stdout);
  }
  const codex = run('codex', {});
  const agy = run('agy', {});
  assert.equal(codex.config, join(env.CODEX_HOME, 'pstack-models.md'));
  assert.equal(agy.config, join(home, '.gemini', 'config', 'pstack-models.md'));
  for (const snapshot of [codex, agy]) {
    assert.equal(existsSync(snapshot.config), false);
    assert.equal(snapshot.effective['interrogate reviewers'].split(',').length, 3);
    assert.equal(snapshot.effective['arena runners'].split(',').length, 3);
    assert.equal(snapshot.effective['arena cross-judge pool'].split(',').length, 2);
    assert.equal(new Set(snapshot.effective['arena runners'].split(', ')).size, 3);
    assert.match(snapshot.effective.feature, snapshot.host === 'agy' ? /^gemini-/ : /^gpt-/);
  }
  assert.match(agy.effective['arena runners'], /gemini-4-neon-xhigh @ xhigh$/);
  const patch = {roles: {feature: 'inherit-parent'}};
  const preview = run('agy', patch);
  assert.match(run('codex', patch, preview.digest, 1), /Stale preview/);
  assert.equal(run('agy', patch, preview.digest).applied, true);
  assert.equal(run('agy', {}).effective.feature, 'inherit-parent');
  assert.equal(existsSync(codex.config), false);
  assert.match(run('agy', patch, preview.digest, 1), /Stale preview/);
  assert.match(run('invalid', {}, null, 1), /--host/);
  writeFileSync(agy.config, '# keep\nfeature, refactoring: auto\n');
  const reset = {roles: {feature: null}};
  run('agy', reset, run('agy', reset).digest);
  assert.equal(readFileSync(agy.config, 'utf8'), '# keep\nrefactoring: auto\n');
  assert.equal(run('agy', {}).effective.feature, agy.effective.feature);
});

test('next remains an explicit advisory skill on both hosts', () => {
  const text = readFileSync(join(plugin, 'skills/next/SKILL.md'), 'utf8');
  for (const command of ['$pstack:next', '/pstack:next']) assert.ok(text.includes(command));
  assert.match(text, /Stay read-only/);
  assert.match(text, /Do not carry out/);
  assert.match(text, /omit the prompt/);
  const runtime = readFileSync(join(plugin, 'RUNTIME.md'), 'utf8');
  assert.match(runtime, /worker\.md before anything else/);
  assert.match(runtime, /CODEX\.md/);
  assert.match(runtime, /AGY\.md/);
});
