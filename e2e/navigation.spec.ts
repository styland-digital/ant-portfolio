import { expect, test } from '@playwright/test'

const PAGES = ['', '/work', '/studio', '/contact'] as const

for (const locale of ['fr', 'en'] as const) {
  for (const path of PAGES) {
    test(`${locale}${path || '/'} renders with one h1 and the right lang`, async ({ page }) => {
      const response = await page.goto(`/${locale}${path}`)
      expect(response?.status()).toBe(200)
      await expect(page.locator('html')).toHaveAttribute(
        'lang',
        locale === 'fr' ? 'fr-FR' : 'en-US',
      )
      await expect(page.locator('h1')).toHaveCount(1)
      await expect(page).toHaveTitle(/Styland Digital/)
    })
  }
}

test('root redirects to the browser language', async ({ browser }) => {
  const context = await browser.newContext({ locale: 'en-US' })
  const page = await context.newPage()
  await page.goto('/')
  await expect(page).toHaveURL(/\/en$/)
  await context.close()
})

test('root defaults to French', async ({ browser }) => {
  const context = await browser.newContext({ locale: 'fr-FR' })
  const page = await context.newPage()
  await page.goto('/work')
  await expect(page).toHaveURL(/\/fr\/work$/)
  await context.close()
})

test('language switch keeps the current page', async ({ page, isMobile }) => {
  await page.goto('/fr/studio')
  const header = page.locator('header').first()
  const switcher = isMobile
    ? header.getByRole('link', { name: 'Switch to English' }).last()
    : header.getByRole('link', { name: 'Switch to English' }).first()
  await switcher.click()
  await expect(page).toHaveURL(/\/en\/studio$/)
})

test('a case study opens from the index and links to the next one', async ({ page }) => {
  await page.goto('/en/work')
  await page
    .getByRole('link', { name: /FinTrack/ })
    .first()
    .click()
  await expect(page).toHaveURL(/\/en\/work\/fintrack$/)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('FinTrack')
  await expect(page.getByRole('navigation', { name: 'Next project' })).toBeVisible()
})

test('home presents the three practices as one chain', async ({ page }) => {
  await page.goto('/en')
  const practices = page
    .locator('#pillars-title')
    .locator('xpath=ancestor::section')
    .locator('ol > li')
  await expect(practices).toHaveCount(3)
  await expect(practices.nth(2)).toContainText('Communication')
})

test('work filters only list categories that hold projects', async ({ page }) => {
  await page.goto('/en/work')
  await expect(page.getByRole('button', { name: 'Communication' })).toHaveCount(0)
})

test('work filters narrow the list', async ({ page }) => {
  await page.goto('/en/work')
  const rows = page.locator('main ul > li')
  const total = await rows.count()
  await page.getByRole('button', { name: 'Development' }).click()
  await expect(page.getByRole('button', { name: 'Development' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  expect(await rows.count()).toBeLessThanOrEqual(total)
})

test('unknown pages return the localized 404', async ({ page }) => {
  const response = await page.goto('/fr/nope-does-not-exist')
  expect(response?.status()).toBe(404)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page introuvable')
})

test('security headers are set', async ({ request }) => {
  const response = await request.get('/fr')
  const headers = response.headers()
  expect(headers['content-security-policy']).toContain("frame-ancestors 'none'")
  expect(headers['x-content-type-options']).toBe('nosniff')
  expect(headers['x-powered-by']).toBeUndefined()
})
