import { createHash, randomUUID } from 'node:crypto'
import { lstatSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join, resolve } from 'node:path'

const args = process.argv.slice(2)
const host = args[0] === '--host' ? args.splice(0, 2)[1] : 'codex'
if (!['codex', 'agy'].includes(host)) {
  console.error('Expected --host codex or --host agy')
  process.exit(1)
}
const config = resolve(host === 'agy' ? join(homedir(), '.gemini', 'config')
  : process.env.CODEX_HOME || join(homedir(), '.codex'), 'pstack-models.md')
const defaults = JSON.parse(readFileSync(new URL('../../../docs/model-defaults.json', import.meta.url), 'utf8'))[host]
const panels = new Set(['interrogate reviewers', 'arena runners', 'arena cross-judge pool'])
const roles = new Set([
  ...panels, 'feature', 'refactoring', 'bug-fix', 'perf-issue', 'hillclimb', 'swarm workers',
  'judgment and prose', 'hardest tasks', 'how explorer', 'how explainer', 'why investigators',
  'why synthesizer', 'reflect tooling', 'reflect judgment, divergent, synthesizer',
])

function assignments(pins) {
  const effective = {}
  for (const role of roles) {
    const seats = role === 'arena cross-judge pool' ? defaults.judges : defaults.panel
    effective[role] = pins[role] ?? (panels.has(role) ? seats.join(', ') : defaults.exceptions[role] ?? defaults.default)
  }
  return effective
}

function readConfig() {
  const stat = lstatSync(config, { throwIfNoEntry: false })
  if (!stat) return null
  if (!stat.isFile()) throw Error('Expected a regular configuration file')
  return new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(readFileSync(config))
}

function checkRole(role, value) {
  if (!roles.has(role)) throw Error('Unknown role: ' + role)
  if (value === null) return
  if (typeof value !== 'string' || /[\r\n]/.test(value)) throw Error('Invalid value for ' + role)
  const entries = value.split(',').map(entry => entry.trim())
  if (!panels.has(role) && entries.length !== 1) throw Error('Expected one model for ' + role)
  for (const entry of entries) {
    if (['inherit-parent', 'auto'].includes(entry)) continue
    if (!/^(?!(?:inherit-parent|auto)\s)[^\s,@#]+\s+@\s+[\w-]+$/.test(entry)) {
      throw Error('Expected model @ effort or an inheritance alias for ' + role)
    }
  }
}

function object(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function prepare(original, patch) {
  if (!object(patch) || Object.keys(patch).some(k => k !== 'roles')) {
    throw Error('Expected a JSON object with optional roles')
  }
  if ('roles' in patch && !object(patch.roles)) throw Error('Expected a roles object')
  const updates = new Map(Object.entries(patch.roles ?? {}))
  for (const [role, value] of updates) checkRole(role, value)

  const bom = original.startsWith('\uFEFF') ? '\uFEFF' : ''
  const body = original.slice(bom.length)
  const newline = body.includes('\r\n') ? '\r\n' : '\n'
  const lines = body ? body.split(newline) : []
  if (lines.some(line => /[\r\n]/.test(line))) throw Error('Mixed or unsupported line endings')
  if (lines.at(-1) === '') lines.pop()
  const result = []
  const seen = new Set()
  const pins = {}
  for (const line of lines) {
    const entry = line.match(/^\s*([^:#]+?):\s*(.*?)(\s+#.*)?\s*$/)
    const role = entry?.[1].trim()
    const combined = role === 'feature, refactoring'
    if (!combined && !roles.has(role)) {
      result.push(line)
      continue
    }

    const names = combined ? ['feature', 'refactoring'] : [role]
    const edit = names.some(name => updates.has(name))
    if (!edit) result.push(line)
    for (const name of names) {
      if (seen.has(name)) throw Error('Duplicate role: ' + name)
      seen.add(name)
      const value = updates.has(name) ? updates.get(name) : entry[2]
      updates.delete(name)
      checkRole(name, value)
      if (value !== null) pins[name] = value
    }

    if (!edit) continue
    if (combined) {
      if (entry[3]) result.push(entry[3].trimStart())
      for (const name of names) {
        if (pins[name] !== undefined) result.push(name + ': ' + pins[name])
      }
    } else if (pins[role] !== undefined) {
      result.push(pins[role] === entry[2] ? line : role + ': ' + pins[role] + (entry[3] ?? ''))
    } else if (entry[3]) {
      result.push(entry[3].trimStart())
    }
  }

  for (const [role, value] of updates) {
    if (value === null) continue
    pins[role] = value
    result.push(role + ': ' + value)
  }
  const endsWithNewline = !original || original.endsWith('\n')
  const text = bom + result.join(newline) + (result.length && endsWithNewline ? newline : '')
  return { text, pins, effective: assignments(pins) }
}

function main() {
  if (args.length && (args[0] !== '--apply' || args.length !== 2)) throw Error('Usage: configure.mjs [--host codex|agy] [--apply <preview digest>]')
  const previous = readConfig()
  const { text, pins, effective } = prepare(previous ?? '', JSON.parse(readFileSync(0, 'utf8')))
  const digest = createHash('sha256').update(JSON.stringify([config, previous, text])).digest('hex')
  const changed = text !== (previous ?? '')
  if (args.length && args[1] !== digest) throw Error('Stale preview. Review the current configuration and patch again.')
  if (args.length && changed) {
    mkdirSync(dirname(config), { recursive: true, mode: 0o700 })
    const temp = config + '.' + randomUUID() + '.tmp'
    try {
      writeFileSync(temp, text, { flag: 'wx', mode: 0o600 })
      if (readConfig() !== previous) throw Error('Configuration changed during update')
      renameSync(temp, config)
    } finally {
      rmSync(temp, { force: true })
    }
  }
  console.log(JSON.stringify({ host, config, pins, effective, digest, changed, applied: !!args.length && changed }))
}

try {
  main()
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
