#!/usr/bin/env node
/**
 * Enforces a hard ceiling on file length for every tracked text source file.
 * ESLint already enforces max-lines for TS/TSX; this guard also covers CSS, MDX,
 * JSON dictionaries, scripts and docs so no file can silently grow into a monolith.
 */
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'

const RULES = [
  { pattern: /^src\/.*\.(ts|tsx|mts)$/, max: 250 },
  { pattern: /^src\/.*\.css$/, max: 300 },
  { pattern: /^content\/.*\.mdx?$/, max: 400 },
  { pattern: /^src\/i18n\/.*\.json$/, max: 400 },
  { pattern: /^(scripts|\.claude\/hooks)\/.*\.mjs$/, max: 250 },
  { pattern: /^(e2e|tests)\/.*\.ts$/, max: 400 },
  { pattern: /^\.claude\/(agents|skills)\/.*\.md$/, max: 300 },
]

const files = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard'], {
  encoding: 'utf8',
})
  .split('\n')
  .filter(Boolean)

const violations = []
for (const file of files) {
  const rule = RULES.find((r) => r.pattern.test(file))
  if (!rule) continue
  let text
  try {
    text = readFileSync(file, 'utf8')
  } catch {
    continue // deleted in working tree
  }
  const lines = text.split('\n').length
  if (lines > rule.max) violations.push(`${file}: ${lines} lines (max ${rule.max})`)
}

if (violations.length > 0) {
  console.error('✖ File size limit exceeded — split the file into smaller modules:\n')
  for (const v of violations) console.error(`  ${v}`)
  process.exit(1)
}
console.log(`✔ File size OK (${files.length} files scanned)`)
