#!/usr/bin/env node
/** SessionStart — prints the working context so every session starts oriented. */
import { execFileSync } from 'node:child_process'

const git = (...args) => {
  try {
    return execFileSync('git', args, { encoding: 'utf8' }).trim()
  } catch {
    return '?'
  }
}

const branch = git('rev-parse', '--abbrev-ref', 'HEAD')
const dirty = git('status', '--porcelain').split('\n').filter(Boolean).length
console.log(
  [
    `Branch: ${branch} · ${dirty} uncommitted file(s)`,
    branch === 'main'
      ? '⚠ You are on main: create a feature branch before editing (git switch -c feat/...).'
      : '',
    'Gates: `pnpm verify` before commit · `pnpm verify:full` before PR · never --no-verify.',
    'Design work: ground every decision in docs/design/research + docs/design/decisions (ADR).',
  ]
    .filter(Boolean)
    .join('\n'),
)
