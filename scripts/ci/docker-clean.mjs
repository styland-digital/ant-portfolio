#!/usr/bin/env node
/**
 *   pnpm ci:docker:clean   remove everything the local Docker CI keeps between runs
 *
 * The CI image, the TruffleHog image, the pnpm store and cache volumes, and the snapshots of HEAD.
 * Nothing else: other projects' images and volumes are never touched. The next `pnpm ci:docker`
 * rebuilds what it needs (a few minutes longer).
 */
import { diskUsage, purge } from './docker-resources.mjs'

const removed = purge()
console.log(removed.length ? `✔ Removed: ${removed.join(', ')}` : '✔ Nothing left to remove')
const usage = diskUsage()
if (usage) console.log(`Docker disk use: ${usage}`)
console.log(
  'Docker Desktop does not always give the freed space back to Windows: if C: stays full, move\n' +
    'its disk image to another drive (Settings › Resources › Advanced › Disk image location).',
)
