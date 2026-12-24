#!/usr/bin/env node
/**
 * PostToolUse(Edit|Write|MultiEdit) — formats the touched file with Prettier and lints it
 * with ESLint. Remaining lint errors are fed back to Claude (exit 2) so they are fixed now,
 * not discovered at commit time.
 */
import { spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'

import { readHookInput, toPosix } from './lib.mjs'

const input = await readHookInput()
const file = toPosix(input?.tool_input?.file_path)
const root = toPosix(process.cwd()).toLowerCase()
// Only files of this repository: scratch files elsewhere are not ours to lint.
const inProject = file.toLowerCase().startsWith(`${root}/`)
if (!file || !inProject || !existsSync(file) || /node_modules|\.next\//.test(file)) {
  process.exit(0)
}

// On Windows pnpm is a .cmd shim, so a shell is needed: quote paths that contain spaces.
const quote = (arg) => (arg.includes(' ') ? `"${arg}"` : arg)
const run = (bin, args) =>
  spawnSync('pnpm', ['exec', bin, ...args.map(quote)], {
    encoding: 'utf8',
    shell: process.platform === 'win32',
  })

if (/\.(ts|tsx|mts|mjs|js|json|md|mdx|css|ya?ml)$/.test(file)) {
  run('prettier', ['--write', '--log-level=warn', file])
}

if (/\.(ts|tsx|mts|mjs)$/.test(file)) {
  const res = run('eslint', ['--fix', '--max-warnings=0', '--no-warn-ignored', file])
  if (res.status !== 0) {
    console.error(
      `ESLint found problems in ${file} — fix them before moving on:\n${res.stdout}${res.stderr}`,
    )
    process.exit(2)
  }
}
