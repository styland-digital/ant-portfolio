#!/usr/bin/env node
/**
 * Local CI in Docker — the gate that replaces GitHub Actions (no credits).
 *
 *   pnpm ci:docker            run every gate on a clean snapshot of HEAD
 *   pnpm ci:docker --report   also publish the result as the `ci/docker` commit status on GitHub
 *
 * Steps: snapshot HEAD (git archive) → build ci/Dockerfile → run ci/run-ci.sh in the container
 * (pnpm store in a persistent Docker volume) → TruffleHog on the git history → commitlint on main..HEAD
 * → clean-up: the snapshot and stale CI images are removed, passed or failed (`pnpm ci:docker:clean`
 * removes the rest).
 */
import { execFileSync, spawnSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

import {
  CACHE_VOLUME,
  diskUsage,
  IMAGE,
  LABEL,
  SNAPSHOTS,
  STORE_VOLUME,
  tidy,
  TRUFFLEHOG,
} from './docker-resources.mjs'

const CONTEXT = 'ci/docker'
const report = process.argv.includes('--report')

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim()
const run = (cmd, args, opts = {}) =>
  spawnSync(cmd, args, { stdio: 'inherit', ...opts }).status === 0
const docker = (...args) => run('docker', args)

const sha = git('rev-parse', 'HEAD')
// The real git directory: in a worktree, `.git` is only a pointer file TruffleHog cannot clone.
const gitDir = resolve(git('rev-parse', '--git-common-dir'))
const branch = git('rev-parse', '--abbrev-ref', 'HEAD')
const snapshot = join(SNAPSHOTS, sha.slice(0, 12))

function status(state, description) {
  if (!report) return
  const slug = git('remote', 'get-url', 'origin').replace(/^.*github\.com[/:]|\.git$/g, '')
  // No shell: it would split the description on spaces. A failed report must not pass silently.
  const result = spawnSync(
    'gh',
    [
      'api',
      '-X',
      'POST',
      `repos/${slug}/statuses/${sha}`,
      '-f',
      `state=${state}`,
      '-f',
      `context=${CONTEXT}`,
      '-f',
      `description=${description.slice(0, 140)}`,
    ],
    { encoding: 'utf8' },
  )
  if (result.status !== 0) {
    console.error(`✖ Could not publish the ${CONTEXT} status: ${result.stderr || result.error}`)
    process.exit(1)
  }
  console.log(`↗ ${CONTEXT}: ${state} on ${sha.slice(0, 12)}`)
}

/** Leaves the disk as it was before the run (see docker-resources.mjs), then reports Docker's use. */
function cleanUp() {
  // Lighthouse reports outlive the snapshot, for diagnosis (.ci/ is git-ignored).
  const reports = join(snapshot, '.lighthouseci')
  if (existsSync(reports)) cpSync(reports, join('.ci', 'lighthouseci'), { recursive: true })
  tidy(snapshot)
  const usage = diskUsage()
  if (usage) console.log(`🧹 Snapshot and stale CI images removed. Docker disk use: ${usage}`)
}

function fail(reason) {
  console.error(`\n✖ Local CI failed: ${reason}`)
  cleanUp()
  status('failure', `Failed: ${reason}`)
  process.exit(1)
}

if (git('status', '--porcelain')) {
  console.warn('⚠ Uncommitted changes are NOT tested: the CI runs on HEAD only.\n')
}
console.log(`▶ Local CI on ${sha.slice(0, 12)} (${git('rev-parse', '--abbrev-ref', 'HEAD')})`)
status('pending', 'Local Docker CI running')

// 1. Clean snapshot of HEAD.
rmSync(snapshot, { recursive: true, force: true })
mkdirSync(snapshot, { recursive: true })
// Piped through stdin and extracted from inside the folder: GNU tar on Windows would read a
// "C:\…" argument as a remote host.
const archive = execFileSync('git', ['archive', '--format=tar', 'HEAD'], { maxBuffer: 1024 ** 3 })
const extract = spawnSync('tar', ['-xf', '-'], {
  cwd: snapshot,
  input: archive,
  stdio: ['pipe', 'inherit', 'inherit'],
})
if (extract.status !== 0) fail('snapshot extraction')

// 2. Image (cached after the first build).
if (!docker('build', '-q', '--label', LABEL, '-t', IMAGE, 'ci')) fail('docker build')

// 3. All gates in the container.
const started = Date.now()
const ok = docker(
  'run',
  '--rm',
  '--init',
  '--ipc=host',
  '-v',
  `${snapshot}:/src`,
  '-v',
  `${STORE_VOLUME}:/pnpm-store`,
  '-v',
  `${CACHE_VOLUME}:/root/.cache/pnpm`,
  IMAGE,
)
const summary = (() => {
  try {
    return readFileSync(join(snapshot, '.ci-summary'), 'utf8')
  } catch {
    return ''
  }
})()
if (!ok)
  fail(
    summary
      .split('\n')
      .find((l) => l.startsWith('✖'))
      ?.slice(2)
      .trim() ?? 'container gates',
  )

// 4. Secrets across the branch history (verified + unknown findings fail).
const base = spawnSync('git', ['merge-base', 'HEAD', 'origin/main'], {
  encoding: 'utf8',
}).stdout.trim()
if (
  !docker(
    'run',
    '--rm',
    '-v',
    `${gitDir}:/repo/.git:ro`,
    TRUFFLEHOG,
    'git',
    'file:///repo',
    ...(base ? ['--since-commit', base] : []),
    '--branch',
    branch,
    '--results=verified,unknown',
    '--fail',
    '--no-update',
  )
) {
  fail('secrets in git history (trufflehog)')
}

// 5. Conventional commits on the branch.
if (base && !run('pnpm', ['exec', 'commitlint', '--from', base, '--to', 'HEAD'], { shell: true })) {
  fail('commit messages (commitlint)')
}

const minutes = ((Date.now() - started) / 60000).toFixed(1)
mkdirSync('.ci', { recursive: true })
writeFileSync(
  join('.ci', `${sha.slice(0, 12)}.txt`),
  `${summary}\nsha ${sha}\n${new Date().toISOString()}\n`,
)
console.log(`\n${summary}\n✔ Local CI passed in ${minutes} min`)
status('success', `All gates passed in ${minutes} min (Docker)`)
cleanUp()
