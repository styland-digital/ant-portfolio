#!/usr/bin/env node
/**
 * Design research tool (headless Chromium / Edge via Playwright).
 *
 *   pnpm design:research list <source> [--limit 24]     → list entries from a trusted source
 *   pnpm design:research capture <url> [<url>...]       → screenshots (desktop + mobile) + facts
 *   pnpm design:research sources                         → list trusted sources
 *
 * Options: --browser msedge|chromium (default chromium), --headed
 * Output:  docs/design/research/captures/<date>/<host>/ (git-ignored, regenerable)
 *          docs/design/research/captures/<date>/list-<source>.json
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

import { chromium } from '@playwright/test'

import { analyzePage } from './analyze.mjs'
import { SOURCES } from './sources.mjs'

const args = process.argv.slice(2)
const flag = (name, fallback) => {
  const i = args.indexOf(`--${name}`)
  return i === -1 ? fallback : (args[i + 1] ?? true)
}
const positional = args.filter((a, i) => !a.startsWith('--') && !args[i - 1]?.startsWith('--'))
const [command, ...rest] = positional

const DATE = new Date().toISOString().slice(0, 10)
const OUT = join('docs', 'design', 'research', 'captures', DATE)
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36'

async function launch() {
  const browserName = flag('browser', 'chromium')
  return chromium.launch({
    headless: !args.includes('--headed'),
    ...(browserName === 'msedge' ? { channel: 'msedge' } : {}),
  })
}

async function settle(page) {
  await page.waitForLoadState('domcontentloaded', { timeout: 180_000 }).catch(() => {})
  await page.waitForTimeout(2500)
  // Scroll through the page so lazy content and scroll-driven animations render.
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += 700) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 120))
    }
    window.scrollTo(0, 0)
  })
  await page.waitForTimeout(1200)
}

async function list(sourceKey) {
  const source = SOURCES[sourceKey]
  if (!source) throw new Error(`Unknown source "${sourceKey}". Run: pnpm design:research sources`)
  const limit = Number(flag('limit', 24))
  const browser = await launch()
  const page = await browser.newPage({ userAgent: UA, viewport: { width: 1440, height: 900 } })
  await page.goto(source.url, { waitUntil: 'commit', timeout: 180_000 })
  await page.waitForSelector(source.selector, { timeout: 180_000 }).catch(() => {})
  await settle(page)
  const entries = await page.$$eval(
    source.selector,
    (links, max) => {
      const seen = new Set()
      return links
        .map((a) => ({
          title: (a.getAttribute('title') || a.textContent || a.querySelector('img')?.alt || '')
            .trim()
            .replace(/\s+/g, ' ')
            .slice(0, 120),
          url: a.href,
          image: a.querySelector('img')?.currentSrc ?? null,
        }))
        .filter((e) => e.url && !seen.has(e.url) && seen.add(e.url))
        .slice(0, max)
    },
    limit,
  )
  mkdirSync(OUT, { recursive: true })
  await page.screenshot({ path: join(OUT, `list-${sourceKey}.png`) })
  const file = join(OUT, `list-${sourceKey}.json`)
  writeFileSync(
    file,
    JSON.stringify(
      {
        source: source.label,
        sourceUrl: source.url,
        capturedAt: new Date().toISOString(),
        entries,
      },
      null,
      2,
    ),
  )
  await browser.close()
  console.log(`✔ ${entries.length} entries from ${source.label}\n  → ${file}`)
  if (entries.length === 0)
    console.warn(
      '⚠ 0 entries: the source may block headless browsers. Retry with --browser msedge --headed.',
    )
}

/** Awwwards/CSSDA entry pages link out to the real site: resolve it first. */
async function resolveTarget(page, url) {
  if (!/awwwards\.com\/sites\/|cssdesignawards\.com\/sites\//.test(url)) return url
  await page.goto(url, { waitUntil: 'commit', timeout: 180_000 })
  await page.waitForSelector('a[href^="http"]', { timeout: 120_000 }).catch(() => {})
  const out = await page.$$eval('a[href^="http"]', (as) => {
    const external = as.filter(
      (a) =>
        !/awwwards|cssdesignawards|facebook|twitter|x\.com|linkedin|instagram|pinterest|google|behance|dribbble|youtube|vimeo/.test(
          a.href,
        ),
    )
    // Prefer the explicit "Visit site" call-to-action over credited agencies' links.
    const visit = external.find((a) =>
      /visit|voir le site|launch/i.test(`${a.textContent} ${a.title} ${a.className}`),
    )
    return (visit ?? external[0])?.href ?? null
  })
  return out ?? url
}

async function capture(urls) {
  const browser = await launch()
  for (const input of urls) {
    const context = await browser.newContext({
      userAgent: UA,
      viewport: { width: 1440, height: 900 },
    })
    const page = await context.newPage()
    try {
      const url = await resolveTarget(page, input)
      const parsed = new URL(url)
      const host = parsed.host.replace(/^www\./, '')
      // Folder-safe on Windows (no ":"), and distinct per path so pages of one host don't collide.
      const path = parsed.pathname.replace(/^\/|\/$/g, '')
      const dir = join(OUT, `${host}${path ? `-${path}` : ''}`.replace(/[^a-z0-9.-]+/gi, '_'))
      mkdirSync(dir, { recursive: true })
      const started = Date.now()
      await page.goto(url, { waitUntil: 'load', timeout: 90_000 })
      const loadMs = Date.now() - started
      await settle(page)
      await page.screenshot({ path: join(dir, 'desktop-hero.png') })
      await page
        .screenshot({ path: join(dir, 'desktop-full.png'), fullPage: true, timeout: 60_000 })
        .catch(() => {})
      const facts = await page.evaluate(analyzePage)
      await page.setViewportSize({ width: 390, height: 844 })
      await page.waitForTimeout(1500)
      await page.screenshot({ path: join(dir, 'mobile-hero.png') })
      const meta = { input, url, host, capturedAt: new Date().toISOString(), loadMs, ...facts }
      writeFileSync(join(dir, 'facts.json'), JSON.stringify(meta, null, 2))
      console.log(`✔ ${host} (${loadMs} ms) → ${dir}`)
    } catch (error) {
      console.error(`✖ ${input}: ${error.message.split('\n')[0]}`)
    } finally {
      await context.close()
    }
  }
  await browser.close()
}

switch (command) {
  case 'sources':
    for (const [k, s] of Object.entries(SOURCES))
      console.log(`${k.padEnd(28)} ${s.label}\n${' '.repeat(29)}${s.url}`)
    break
  case 'list':
    await list(rest[0])
    break
  case 'capture':
    if (rest.length === 0) throw new Error('Usage: pnpm design:research capture <url> [<url>...]')
    await capture(rest)
    break
  default:
    console.log(
      'Usage: pnpm design:research <sources|list <source>|capture <url...>> [--browser msedge] [--headed]',
    )
}
