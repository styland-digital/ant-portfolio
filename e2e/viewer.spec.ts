import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const CASE = '/fr/work/tchinda-ai'

test('a case-study image opens the viewer, arrows switch images, Escape closes', async ({
  page,
}) => {
  await page.goto(CASE)
  const first = page.locator('button[data-viewer-src]').first()
  await first.click()
  const viewer = page.getByRole('dialog', { name: 'Visionneuse d’images' })
  await expect(viewer).toBeVisible()
  await expect(viewer.getByText('1 / 11')).toBeVisible()

  await page.keyboard.press('ArrowRight')
  await expect(viewer.getByText('2 / 11')).toBeVisible()
  await page.keyboard.press('ArrowLeft')
  await page.keyboard.press('ArrowLeft')
  await expect(viewer.getByText('11 / 11')).toBeVisible()
  await page.keyboard.press('Home')
  await expect(viewer.getByText('1 / 11')).toBeVisible()

  await viewer.getByRole('button', { name: /Suivante/ }).click()
  await expect(viewer.getByText('2 / 11')).toBeVisible()

  await page.keyboard.press('Escape')
  await expect(viewer).toBeHidden()
  await expect(first).toBeFocused()
})

test('the open viewer has no WCAG 2.2 AA violations', async ({ page }) => {
  await page.goto(CASE)
  await page.locator('button[data-viewer-src]').nth(2).click()
  await expect(page.getByRole('dialog')).toBeVisible()
  const results = await new AxeBuilder({ page })
    .include('dialog')
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze()
  expect(results.violations.map((v) => `${v.id}: ${v.help}`)).toEqual([])
})

test('protection blocks the image context menu and blurs images when the window loses focus', async ({
  page,
}) => {
  await page.goto(CASE)
  await expect(page.locator('article[data-protected]')).toHaveCount(1)
  const prevented = await page
    .locator('button[data-viewer-src] img')
    .first()
    .evaluate((img) => {
      const event = new MouseEvent('contextmenu', { bubbles: true, cancelable: true })
      return !img.dispatchEvent(event)
    })
  expect(prevented).toBe(true)

  await page.evaluate(() => window.dispatchEvent(new Event('blur')))
  await expect(page.locator('html')).toHaveAttribute('data-shield', '')
  await page.evaluate(() => window.dispatchEvent(new Event('focus')))
  await expect(page.locator('html')).not.toHaveAttribute('data-shield', '')
})

test('the footer links to the studio Dribbble profile', async ({ page }) => {
  await page.goto('/en')
  await expect(
    page.getByRole('contentinfo').getByRole('link', { name: /Dribbble/ }),
  ).toHaveAttribute('href', 'https://dribbble.com/tfal237')
})

// Regression: on short screens the enlarged image overflowed and its protection layer
// covered the controls, so Previous / Next / Close could not be clicked.
test('viewer controls stay clickable on a short screen', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 560 })
  await page.goto(CASE)
  await page.locator('button[data-viewer-src]').first().click()
  const viewer = page.getByRole('dialog')
  await viewer.locator('img:not(.hidden)').evaluate((img) =>
    img instanceof HTMLImageElement && img.complete
      ? undefined
      : new Promise((resolve) => {
          img.addEventListener('load', resolve, { once: true })
        }),
  )
  await viewer.getByRole('button', { name: /Suivante/ }).click({ timeout: 3000 })
  await expect(viewer.getByText('2 / 11')).toBeVisible()
  await viewer.getByRole('button', { name: /Fermer/ }).click({ timeout: 3000 })
  await expect(viewer).toBeHidden()
})
