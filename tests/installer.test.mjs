import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import {
  cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync,
  readdirSync, renameSync, rmSync, writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const root = fileURLToPath(new URL('../', import.meta.url));
const bin = join(root, 'bin/pstack-install.mjs');
const plugin = join(root, 'plugins/pstack');
const json = file => JSON.parse(readFileSync(file, 'utf8'));
const version = json(join(plugin, '.codex-plugin/plugin.json')).version;

function fixture(t) {
  const home = realpathSync(mkdtempSync(join(tmpdir(), 'pstack cli ')));
  t.after(() => rmSync(home, { recursive: true, force: true, maxRetries: 8, retryDelay: 300 }));
  const env = {
    ...process.env, USERPROFILE: home, HOME: home, CODEX_HOME: join(home, '.codex'),
    GEMINI_CLI_HOME: home, LOCALAPPDATA: join(home, 'local'), APPDATA: join(home, 'roaming'),
    XDG_CONFIG_HOME: join(home, '.config'), XDG_DATA_HOME: join(home, '.local/share'),
    XDG_CACHE_HOME: join(home, '.cache'), npm_config_cache: join(home, 'npm-cache'),
    npm_config_offline: 'true', npm_config_update_notifier: 'false',
  };
  mkdirSync(env.CODEX_HOME);
  function run(args, success = true, environment = env) {
    const result = spawnSync(process.execPath, args, {
      env: environment, cwd: home, encoding: 'utf8', timeout: 90000, windowsHide: true,
    });
    assert.ifError(result.error);
    assert.equal(result.status, success ? 0 : 1, result.stdout + result.stderr);
    return result.stdout + result.stderr;
  }
  return { home, env, run };
}

test('argument errors and missing CLIs never initialize a profile', t => {
  const {home, env, run} = fixture(t);
  const isolated = {...env, PATH: home};
  assert.match(run([bin, '--help'], true, isolated), /update.*uninstall/);
  assert.match(run([bin, 'unknown'], false, isolated), /install, update/);
  assert.match(run([bin], false, isolated), /Install Codex CLI/);
  assert.equal(existsSync(join(home, '.pstack')), false);
});

test('the npm payload includes both hidden manifests and every bundled resource', t => {
  const {home, env} = fixture(t);
  const npm = process.env.npm_execpath;
  if (!npm) return t.skip('run via npm test');
  const result = spawnSync(process.execPath, [npm, 'pack', '--json', '--ignore-scripts', '--pack-destination', home], {
    env, cwd: root, encoding: 'utf8', maxBuffer: 8 * 1024 * 1024,
  });
  assert.equal(result.status, 0, result.stderr);
  const [pack] = JSON.parse(result.stdout);
  const paths = new Set(pack.files.map(f => f.path));
  assert.ok(paths.has('.agents/plugins/marketplace.json'));
  assert.ok(paths.has('bin/pstack-install.mjs'));
  const files = readdirSync(plugin, {recursive: true, withFileTypes: true});
  for (const item of files) {
    if (!item.isFile()) continue;
    const path = join(item.parentPath ?? item.path, item.name).slice(root.length).replaceAll('\\', '/');
    if (!path.includes('/node_modules/')) assert.ok(paths.has(path), path);
  }
  assert.equal(pack.version, version.replace('+', '-'));
});

test('native migration, shared runtime, rollback and uninstall', {
  skip: process.env.PSTACK_TEST_INSTALLER !== '1', timeout: 240000,
}, t => {
  const {home, run, env} = fixture(t);
  const state = join(home, '.pstack/npx/install.json');
  const agy = join(home, '.gemini/config/plugins/pstack');
  const cache = tag => join(env.CODEX_HOME, 'plugins/cache/pstack-npx/pstack', tag);
  const pins = [join(env.CODEX_HOME, 'pstack-models.md'), join(home, '.gemini/config/pstack-models.md')];
  for (const file of pins) {
    mkdirSync(join(file, '..'), {recursive: true});
    writeFileSync(file, 'feature: auto\n');
  }
  const release = join(home, 'checkout');
  cpSync(join(root, '.agents'), join(release, '.agents'), {recursive: true});
  cpSync(join(root, 'bin'), join(release, 'bin'), {recursive: true});
  const copy = join(release, 'plugins/pstack');
  cpSync(plugin, copy, {recursive: true, filter: file => !file.endsWith('node_modules')});
  function setVersion(tag) {
    for (const path of ['.codex-plugin/plugin.json', '.antigravity-plugin/plugin.json']) {
      const file = join(copy, path);
      writeFileSync(file, JSON.stringify({...json(file), version: tag}));
    }
  }
  setVersion('0.15.36+capsoskw.3');
  const native = (name, ...args) => {
    const code = 'import sys,shutil,subprocess;sys.exit(subprocess.call([shutil.which(sys.argv[1]),*sys.argv[2:]]))';
    const python = process.env.PSTACK_PYTHON || (process.platform === 'win32' ? 'python' : 'python3');
    const r = spawnSync(python, ['-c', code, name, 'plugin', ...args], {cwd: home, env, encoding: 'utf8'});
    assert.equal(r.status, 0, r.stderr);
    return r.stdout;
  };
  native('codex', 'marketplace', 'add', release);
  native('codex', 'add', 'pstack@capsoskw-pstack');
  native('agy', 'install', copy);
  const marker = 'local-edits.txt';
  writeFileSync(join(agy, marker), 'keep this');
  assert.match(run([bin, '--dry-run']), /Preview only/);
  assert.ok(!existsSync(state));
  assert.match(run([bin, 'update']), /Installed/);
  assert.equal(realpathSync(agy), realpathSync(cache(version)));
  assert.equal(json(state).version, version);
  const backups = join(home, '.pstack/backups');
  const [first] = readdirSync(backups);
  assert.equal(readFileSync(join(backups, first, 'agy', marker), 'utf8'), 'keep this');
  assert.equal(json(join(backups, first, 'capsoskw-pstack/.codex-plugin/plugin.json')).version, '0.15.36+capsoskw.3');
  assert.match(run([bin]), /Already up to date/);
  assert.deepEqual(readdirSync(backups), [first]);
  const installed = JSON.parse(native('codex', 'list', '--json')).installed.filter(p => p.name === 'pstack');
  assert.deepEqual(installed.map(p => p.pluginId), ['pstack@pstack-npx']);

  // This validates as an AGY plugin but fails our post-install agent roster check.
  const future = '99.0.0+capsoskw.1';
  setVersion(future);
  const agent = join(copy, 'agents/comment-sicko.md');
  const other = join(copy, 'agents/another-reviewer.md');
  const original = readFileSync(agent, 'utf8');
  renameSync(agent, other);
  writeFileSync(other, original.replace('name: comment-sicko', 'name: another-reviewer'));
  const newBin = join(release, 'bin/pstack-install.mjs');
  assert.match(run([newBin, 'update'], false), /AGY failed.*\nReverted installer changes/);
  assert.equal(realpathSync(agy), realpathSync(cache(version)));
  assert.equal(json(state).version, version);
  assert.match(run([bin, 'status']), /Already up to date/);
  renameSync(other, agent);
  writeFileSync(agent, original);
  run([newBin, 'update']);
  assert.equal(realpathSync(agy), realpathSync(cache(future)));
  assert.match(run([bin, 'update'], false), /newer/);
  run([newBin, 'uninstall']);
  assert.ok(!existsSync(state) && !existsSync(agy));
  assert.ok(existsSync(agent));
  for (const file of pins) assert.equal(readFileSync(file, 'utf8'), 'feature: auto\n');
  assert.match(run([bin, 'uninstall']), /No npx installation/);
  const foreign = join(agy, '.antigravity-plugin/plugin.json');
  mkdirSync(join(agy, '.antigravity-plugin'), {recursive: true});
  const unrelated = JSON.stringify({name: 'pstack', version: '0.1.0', repository: 'https://example.org/other'});
  writeFileSync(foreign, unrelated);
  assert.match(run([bin, 'update'], false), /Unknown AGY plugin origin|Unrecognized files/);
  assert.equal(readFileSync(foreign, 'utf8'), unrelated);
  assert.ok(!existsSync(state));
});
