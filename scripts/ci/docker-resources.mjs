/**
 * Everything the local Docker CI leaves on the machine, in one place, so that every run can
 * tidy up after itself and `pnpm ci:docker:clean` can remove it all. Only resources the CI
 * creates are touched: never another project's images, volumes or containers.
 */
import { spawnSync } from 'node:child_process'
import { rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

export const IMAGE = 'styland-portfolio-ci:latest'
export const TRUFFLEHOG = 'trufflesecurity/trufflehog:3.101.0'
/** Set on every CI image build: lets the cleanup find the CI's own superseded images. */
export const LABEL = 'org.styland.ci=styland-portfolio'
// Linux pnpm store, persisted in a Docker volume across runs (the Windows store is unusable here).
export const STORE_VOLUME = 'styland-portfolio-pnpm-store'
// Registry metadata cache: pnpm checks every lockfile entry against its supply-chain policies.
export const CACHE_VOLUME = 'styland-portfolio-pnpm-cache'
/** Parent folder of the per-commit snapshots of HEAD. */
export const SNAPSHOTS = join(tmpdir(), 'styland-portfolio-ci')

const quiet = (args) => spawnSync('docker', args, { stdio: 'ignore' }).status === 0

/**
 * After every run, passed or failed: the snapshot of HEAD and the CI images left untagged by a
 * rebuild. The image and the pnpm volumes stay, so the next run does not download everything again.
 */
export function tidy(snapshot) {
  rmSync(snapshot, { recursive: true, force: true })
  quiet(['image', 'prune', '--force', '--filter', `label=${LABEL}`])
}

/** Removes everything the CI owns. The next run rebuilds it from scratch. */
export function purge() {
  rmSync(SNAPSHOTS, { recursive: true, force: true })
  quiet(['image', 'prune', '--force', '--filter', `label=${LABEL}`])
  const removed = [IMAGE, TRUFFLEHOG].filter((image) => quiet(['image', 'rm', image]))
  const volumes = [STORE_VOLUME, CACHE_VOLUME].filter((volume) => quiet(['volume', 'rm', volume]))
  return [...removed, ...volumes]
}

/** One line on Docker's disk use, printed at the end of a run. */
export function diskUsage() {
  const result = spawnSync('docker', ['system', 'df', '--format', '{{.Type}}: {{.Size}}'], {
    encoding: 'utf8',
  })
  return result.status === 0 ? result.stdout.trim().split('\n').join(' · ') : ''
}
