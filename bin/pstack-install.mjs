#!/usr/bin/env node
import {
  accessSync, constants, cpSync, existsSync, lstatSync, mkdirSync, mkdtempSync,
  readFileSync, readdirSync, readlinkSync, realpathSync, renameSync, rmdirSync,
  symlinkSync, unlinkSync, writeFileSync,
} from 'node:fs';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { homedir } from 'node:os';
import { basename, delimiter, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const source = join(root, 'plugins', 'pstack');
const home = homedir();
const base = join(home, '.pstack');
const managed = join(base, 'npx');
const stateFile = join(managed, 'install.json');
const codexHome = resolve(process.env.CODEX_HOME || join(home, '.codex'));
const agyPlugin = join(home, '.gemini', 'config', 'plugins', 'pstack');
const marketplace = 'pstack-npx';
const id = 'pstack@' + marketplace;
const repo = 'https://github.com/CapSOSkw/pstack-codex';
const known = new Map([
  ['capsoskw-pstack', repo],
  ['pstack-codex', 'https://github.com/ScriptedAlchemy/pstack-codex'],
  [marketplace, repo],
]);
const win = process.platform === 'win32';
const read = path => JSON.parse(readFileSync(path, 'utf8'));
const stat = path => lstatSync(path, { throwIfNoEntry: false });
const ensure = path => mkdirSync(path, { recursive: true, mode: 0o700 });
const manifest = (path, host) => read(join(path, '.' + host + '-plugin', 'plugin.json'));
const version = manifest(source, 'codex').version;
const skills = readdirSync(join(source, 'skills')).filter(name => existsSync(join(source, 'skills', name, 'SKILL.md')));
const cache = (market, tag) => join(codexHome, 'plugins', 'cache', market, 'pstack', tag);
const bundle = path => join(path, 'plugins', 'pstack');

function requireThat(condition, message) {
  if (!condition) throw new Error(message);
}

function samePath(a, b) {
  const normalize = path => win ? resolve(path).replace(/^\\\\\?\\/, '').toLowerCase() : resolve(path);
  if (normalize(a) === normalize(b)) return true;
  // The CLI can expand Windows 8.3 paths or resolve macOS's /var alias.
  return existsSync(a) && existsSync(b) &&
    normalize(realpathSync.native(a)) === normalize(realpathSync.native(b));
}

function executable(command) {
  for (const dir of process.env.PATH.split(delimiter).filter(Boolean)) {
    const file = join(dir, command + (win ? '.exe' : ''));
    try {
      accessSync(file, constants.X_OK);
      if (stat(file).isFile() || stat(file).isSymbolicLink()) return [file];
    } catch { /* Continue along PATH. */ }
    // Use npm's JS entrypoint without cmd.exe or shell command interpolation.
    if (win && existsSync(join(dir, command + '.cmd'))) {
      const js = join(dir, 'node_modules', '@openai', 'codex', 'bin', 'codex.js');
      if (command === 'codex' && existsSync(js)) return [process.execPath, js];
      throw new Error('Unsupported Windows launcher for ' + command + ' in ' + dir);
    }
  }
}

function client(name) {
  const bin = executable(name);
  if (!bin) return null;
  return (...args) => {
    const result = spawnSync(bin[0], [...bin.slice(1), 'plugin', ...args], {
      encoding: 'utf8', windowsHide: true, timeout: 90000, maxBuffer: 16 * 1024 * 1024,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    if (result.error) throw result.error;
    requireThat(result.status === 0, name + ' plugin ' + args.join(' ') + ' failed. ' +
      (result.stderr || result.stdout || result.signal || 'no diagnostics').trim());
    return args.includes('--json') ? JSON.parse(result.stdout) : result.stdout;
  };
}

function compare(a, b) {
  const parse = tag => {
    const match = /^(\d+)\.(\d+)\.(\d+)(?:\+capsoskw\.(\d+)|\+codex\.\d+)?$/.exec(tag);
    requireThat(match, 'Unrecognized pstack version: ' + tag);
    return match.slice(1).map(x => Number(x || 0));
  };
  const other = parse(b);
  return parse(a).map((x, i) => x - other[i]).find(n => n !== 0) || 0;
}

function digest(dir) {
  const hash = createHash('sha256');
  function visit(path, prefix) {
    for (const name of readdirSync(path).sort()) {
      if (name === 'node_modules' || name === '.DS_Store') continue;
      const file = join(path, name);
      const entry = stat(file);
      if (entry.isDirectory()) visit(file, prefix + name + '/');
      else {
        requireThat(entry.isFile(), 'Unexpected link or special file: ' + file);
        hash.update(JSON.stringify([prefix + name, entry.size])).update(readFileSync(file));
      }
    }
  }
  visit(dir, '');
  return hash.digest('hex');
}

function inspect(codex, agy, uninstall) {
  const state = existsSync(stateFile) ? read(stateFile) : null;
  requireThat(!stat(managed) || (stat(managed).isDirectory() && state?.owner === repo),
    'Refusing to replace an unmanaged directory: ' + managed);
  if (state) {
    compare(state.version, version);
    requireThat(!state.codex || (codex && samePath(state.codexHome, codexHome)),
      'Run with the original Codex CLI and CODEX_HOME: ' + state.codexHome);
    requireThat(!state.agy || agy, 'The previous installation also manages AGY. Restore agy on PATH.');
  }

  const entries = codex ? codex('list', '--json').installed.filter(p => p.name === 'pstack') : [];
  const markets = codex ? codex('marketplace', 'list', '--json').marketplaces : [];
  const market = markets.find(m => m.name === marketplace);
  requireThat(!market || (state && samePath(market.root, managed)), 'Another source owns ' + marketplace);
  const installed = entries.find(p => p.pluginId === id);
  const cacheRoot = join(codexHome, 'plugins', 'cache', marketplace, 'pstack');
  if (codex && !state?.codex && stat(cacheRoot)) {
    requireThat(stat(cacheRoot).isDirectory() && !readdirSync(cacheRoot).length,
      'Unmanaged Codex cache. Leaving it untouched: ' + cacheRoot);
  }
  const legacy = entries.filter(p => p.pluginId !== id);
  requireThat(legacy.length <= 1, 'Multiple legacy Codex plugins. Resolve duplicate pstack installations first.');
  for (const p of entries) {
    const expected = known.get(p.marketplaceName);
    requireThat(expected && p.enabled && p.pluginId === 'pstack@' + p.marketplaceName,
      'Refusing to replace an unknown or disabled plugin: ' + p.pluginId);
    requireThat(p.pluginId !== id || state?.codex, 'Unmanaged Codex installation: ' + id);
    compare(p.version, version);
    const path = cache(p.marketplaceName, p.version);
    requireThat(stat(path)?.isDirectory(), 'Expected a native Codex installation at ' + path);
    const info = manifest(path, 'codex');
    requireThat(info.name === 'pstack' && info.repository === expected && info.version === p.version,
      'Unknown Codex plugin origin: ' + path);
  }
  const listing = agy ? (agy('list', '--json') || []).filter(p => p.name === 'pstack') : [];
  const existing = listing[0];
  requireThat(listing.length <= 1 && (!existing || (existing.enabled && samePath(existing.path, agyPlugin))),
    'Refusing to replace a disabled or nonstandard AGY installation.');
  const entry = agy && stat(agyPlugin);
  const previous = state?.codex ? cache(marketplace, state.version) : bundle(managed);
  if (entry?.isSymbolicLink()) {
    const target = resolve(dirname(agyPlugin), readlinkSync(agyPlugin));
    const old = legacy[0];
    const owned = state?.agy && samePath(target, previous);
    const recognized = old && samePath(target, cache(old.marketplaceName, old.version));
    requireThat(owned || recognized, 'Refusing to retarget an unknown AGY link: ' + agyPlugin);
  } else if (entry) {
    requireThat(entry.isDirectory() && existing, 'Unrecognized files at ' + agyPlugin);
    const info = manifest(agyPlugin, 'antigravity');
    requireThat(info.name === 'pstack' && info.repository === repo && info.version === existing.version,
      'Unknown AGY plugin origin: ' + agyPlugin);
  }
  if (!uninstall) {
    for (const tag of [state?.version, ...entries.map(e => e.version), existing?.version].filter(Boolean)) {
      requireThat(compare(tag, version) <= 0, 'Installed pstack ' + tag + ' is newer. Fetch the latest installer.');
    }
  } else if (state) {
    requireThat(!state.agy || !entry || (entry.isSymbolicLink() &&
      samePath(resolve(dirname(agyPlugin), readlinkSync(agyPlugin)), previous)),
      'AGY installation changed. Leaving it untouched.');
  }
  return { state, installed, legacy: legacy[0], market, existing, entry };
}

function install({ codex, agy, action, preview }) {
  const uninstall = action === 'uninstall';
  const { state, installed, legacy, market, existing, entry } = inspect(codex, agy, uninstall);
  const runtime = codex ? cache(marketplace, version) : bundle(managed);
  const target = uninstall ? 'remove npx-managed plugin only' : version;
  console.log('pstack ' + action + ' → ' + target);
  if (codex) console.log('Codex: ' + ([installed, legacy].filter(Boolean).map(p => p.pluginId + ' ' + p.version).join(', ') || 'not installed'));
  if (agy) console.log('AGY: ' + (existing?.version || 'not installed'));
  if (uninstall && !state) return console.log('No npx installation. Existing plugins left untouched.');
  if (!uninstall) {
    requireThat(manifest(source, 'antigravity').version === version &&
      ['poteto-mode', 'next', 'reframe', 'no-prose'].every(name => skills.includes(name)),
      'Incomplete or inconsistent pstack package.');
    if (agy) agy('validate', source, '--strict', '--json');
    console.log('Shared runtime: ' + runtime);
  }
  const hash = uninstall ? null : digest(source);
  function verifyAgy() {
    const found = agy('list', '--json')?.find(x => x.name === 'pstack');
    requireThat(found?.enabled && found.version === version && samePath(found.path, agyPlugin) &&
      found.skills.length === skills.length && skills.every(n => found.skills.includes(n)) &&
      ['comment-sicko', 'poteto-agent'].every(n => found.agents.includes(n)) &&
      samePath(realpathSync(agyPlugin), realpathSync(runtime)), 'AGY failed to load the shared plugin.');
  }
  if (!uninstall && state?.hash === hash && state.codex === !!codex && state.agy === !!agy &&
      !legacy && (!codex || (market && installed?.version === version)) &&
      (!agy || (entry?.isSymbolicLink() && existing)) && existsSync(runtime) &&
      digest(runtime) === hash && digest(bundle(managed)) === hash) {
    if (agy) verifyAgy();
    return console.log('Already up to date.');
  }
  if (preview) return console.log('Preview only. No install changes.');
  apply({ codex, agy, uninstall, state, installed, legacy, market, entry, runtime, hash, verifyAgy });
}

function apply({ codex, agy, uninstall, state, installed, legacy, market, entry, runtime, hash, verifyAgy }) {
  const backups = join(base, 'backups');
  ensure(backups);
  const backup = mkdtempSync(join(backups, new Date().toISOString().replace(/[:.]/g, '-') + '-'));
  const next = join(backup, 'incoming');
  const prior = join(backup, 'previous');
  const undo = [];
  const log = msg => console.log('pstack: ' + msg);

  function move(from, to) {
    renameSync(from, to);
    undo.push(() => renameSync(to, from));
  }
  function backupCache(p) {
    const dir = cache(p.marketplaceName, p.version);
    const copy = join(backup, p.marketplaceName);
    cpSync(dir, copy, { recursive: true, verbatimSymlinks: true });
  }
  function register() {
    codex('marketplace', 'add', managed);
  }
  function removeLink() {
    requireThat(stat(agyPlugin)?.isSymbolicLink(), 'AGY path changed during installation.');
    unlinkSync(agyPlugin);
  }
  function link(target) {
    symlinkSync(target, agyPlugin, win ? 'junction' : 'dir');
  }

  try {
    if (!uninstall) {
      // npx can evict its own checkout. Codex needs a durable marketplace source.
      const catalog = read(join(root, '.agents/plugins/marketplace.json'));
      catalog.name = marketplace;
      ensure(join(next, '.agents', 'plugins'));
      writeFileSync(join(next, '.agents/plugins/marketplace.json'), JSON.stringify(catalog, null, 2));
      cpSync(source, bundle(next), { recursive: true,
        filter: path => !['node_modules', '.DS_Store'].includes(basename(path)) });
      requireThat(digest(bundle(next)) === hash, 'Staged package is incomplete.');
      writeFileSync(join(next, 'install.json'), JSON.stringify({
        owner: repo, version, hash, codex: !!codex, agy: !!agy, codexHome,
      }, null, 2));
    }
    if (installed) backupCache(installed);
    if (legacy && !uninstall) backupCache(legacy);
    if (entry && (!uninstall || state.agy)) {
      if (entry.isSymbolicLink()) {
        const target = resolve(dirname(agyPlugin), readlinkSync(agyPlugin));
        removeLink();
        undo.push(() => link(target));
      } else {
        move(agyPlugin, join(backup, 'agy'));
      }
    }

    if (uninstall) {
      if (installed) {
        codex('remove', id);
        undo.push(() => codex('add', id));
      }
      if (market) {
        codex('marketplace', 'remove', marketplace);
        undo.push(register);
      }
      move(managed, prior);
      log('Uninstalled. Personal model files and previous marketplace sources were kept.');
    } else {
      if (state) move(managed, prior);
      move(next, managed);
      if (codex) {
        if (!market) {
          register();
          undo.push(() => codex('marketplace', 'remove', marketplace));
        }
        if (!installed) {
          codex('add', id);
          undo.push(() => codex('remove', id));
        } else {
          // Restore the previous marketplace before re-adding its cached release.
          undo.unshift(() => codex('add', id));
          codex('add', id);
        }
        const result = codex('list', '--marketplace', marketplace, '--json').installed;
        requireThat(result.some(p => p.pluginId === id && p.enabled && p.version === version),
          'Codex did not register the requested release.');
        requireThat(stat(runtime)?.isDirectory() && digest(runtime) === hash,
          'Installed Codex files differ from the release.');
      }
      if (agy) {
        ensure(dirname(agyPlugin));
        link(runtime);
        undo.push(removeLink);
        verifyAgy();
      }
      // Retire the legacy registration only after both new entries have been verified.
      if (legacy) codex('remove', legacy.pluginId);
      log('Installed ' + version + ' (' + skills.length + ' skills). Start a new session.');
      if (codex) log('Codex: $pstack:poteto-mode and $pstack:next');
      if (agy) log('AGY: /pstack:poteto-mode and /pstack:next');
    }
  } catch (error) {
    const failures = [];
    for (const restore of undo.reverse()) {
      try { restore(); } catch (e) { failures.push(e.message); }
    }
    throw new Error(error.message + '\n' + (failures.length
      ? 'Rollback needs attention: ' + failures.join(' / ')
      : 'Reverted installer changes.') + '\nRecovery directory: ' + backup);
  }
  if (readdirSync(backup).length) log('Backup: ' + backup);
  else rmdirSync(backup);
}

function main() {
  const args = process.argv.slice(2);
  if (args.includes('--help') || args.includes('-h')) {
    console.log('pstack-install [install|update|status|uninstall] [--dry-run]');
    return;
  }
  const positional = args.filter(a => a !== '--dry-run');
  const action = positional[0] || 'install';
  requireThat(positional.length <= 1 && ['install', 'update', 'status', 'uninstall'].includes(action),
    'Use install, update, status or uninstall. --dry-run previews changes.');
  const codex = client('codex');
  const agy = client('agy');
  requireThat(codex || agy, 'Install Codex CLI or Antigravity CLI first.');
  const preview = action === 'status' || args.includes('--dry-run');
  if (preview) return install({ codex, agy, action, preview });
  ensure(base);
  const lock = join(base, 'install.lock');
  requireThat(!stat(lock), 'Another installation may be running. Check ' + lock);
  mkdirSync(lock);
  try {
    install({ codex, agy, action, preview });
  } finally {
    rmdirSync(lock);
  }
}

try {
  main();
} catch (error) {
  console.error('pstack: ' + error.message);
  process.exitCode = 1;
}
