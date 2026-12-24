#!/usr/bin/env node
// `prepare` hook: installs the lefthook git hooks on dev machines only.
// CI containers (CI=1) have no use for git hooks, and may lack the platform binary.
import { spawnSync } from 'node:child_process'

if (process.env.CI) {
  console.log('CI detected: skipping git hooks installation.')
} else {
  const { status } = spawnSync('pnpm', ['exec', 'lefthook', 'install'], {
    stdio: 'inherit',
    shell: true,
  })
  process.exit(status ?? 1)
}
