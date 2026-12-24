#!/usr/bin/env node
/**
 * Guarantees FR and EN never drift apart:
 *  1. Every dictionary key exists in every locale, with a non-empty string value.
 *  2. Every case study exists in every locale (content/projects/<locale>/<slug>.mdx).
 *  3. French copy uses a no-break space before : ; ! ? (never a plain, breakable space).
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const LOCALES = ['fr', 'en']
const DICT_DIR = 'src/i18n/dictionaries'
const CONTENT_DIR = 'content/projects'
const errors = []

function flatten(obj, prefix = '') {
  return Object.entries(obj).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key
    if (value && typeof value === 'object' && !Array.isArray(value)) return flatten(value, path)
    if (Array.isArray(value))
      return value.flatMap((v, i) =>
        typeof v === 'object' ? flatten(v, `${path}.${i}`) : [[`${path}.${i}`, v]],
      )
    return [[path, value]]
  })
}

const dicts = Object.fromEntries(
  LOCALES.map((l) => [
    l,
    new Map(flatten(JSON.parse(readFileSync(join(DICT_DIR, `${l}.json`), 'utf8')))),
  ]),
)
const allKeys = new Set(LOCALES.flatMap((l) => [...dicts[l].keys()]))
for (const key of allKeys) {
  for (const l of LOCALES) {
    const v = dicts[l].get(key)
    if (v === undefined) errors.push(`[${l}] missing key: ${key}`)
    else if (typeof v === 'string' && v.trim() === '') errors.push(`[${l}] empty value: ${key}`)
  }
}

const BREAKABLE = /\S [;:!?](?=\s|$)/
for (const [key, v] of dicts.fr) {
  if (typeof v === 'string' && BREAKABLE.test(v))
    errors.push(`[fr] use a no-break space before : ; ! ? in ${key}`)
}

if (existsSync(CONTENT_DIR)) {
  const slugs = Object.fromEntries(
    LOCALES.map((l) => {
      const dir = join(CONTENT_DIR, l)
      return [l, new Set(existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.mdx')) : [])]
    }),
  )
  const allSlugs = new Set(LOCALES.flatMap((l) => [...slugs[l]]))
  for (const s of allSlugs)
    for (const l of LOCALES) if (!slugs[l].has(s)) errors.push(`[${l}] missing case study: ${s}`)
}

if (errors.length > 0) {
  console.error('✖ i18n parity check failed:\n')
  for (const e of errors) console.error(`  ${e}`)
  process.exit(1)
}
console.log(`✔ i18n parity OK (${allKeys.size} keys × ${LOCALES.length} locales)`)
