#!/usr/bin/env node
/**
 * Refuses commits and pushes made directly on protected branches.
 * Work happens on feature branches and lands on main through a reviewed PR.
 */
import { execFileSync } from 'node:child_process'

const PROTECTED = new Set(['main', 'master', 'production'])
const isPush = process.argv.includes('--push')

if (process.env.CI) process.exit(0)

const branch = execFileSync('git', ['rev-parse', '--abbrev-ref', 'HEAD'], {
  encoding: 'utf8',
}).trim()

if (PROTECTED.has(branch)) {
  console.error(
    `✖ Direct ${isPush ? 'push' : 'commit'} on "${branch}" is forbidden.\n` +
      '  Create a branch: git switch -c feat/<short-name>  — then open a PR.',
  )
  process.exit(1)
}

const NAMING =
  /^(feat|fix|perf|refactor|chore|docs|test|ci|build|design|content|revert|dependabot)\/[a-z0-9._/-]+$/
if (!NAMING.test(branch)) {
  console.error(
    `✖ Branch "${branch}" does not follow <type>/<kebab-name> (e.g. feat/case-study-grid).`,
  )
  process.exit(1)
}
