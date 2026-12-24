import { expect, test } from '@playwright/test'

test.describe('contact form', () => {
  // The form records when it was opened; start the client clock 10 s in the past so the
  // server-side anti-bot timing check (MIN_FILL_MS) passes without sleeping.
  test.beforeEach(async ({ page }) => {
    await page.clock.install({ time: Date.now() - 10_000 })
  })

  test('budgets are quoted in FCFA with their euro equivalent', async ({ page }) => {
    await page.goto('/fr/contact')
    const option = page.getByLabel('Budget indicatif').locator('option[value="medium"]')
    await expect(option).toHaveText(/^500\s000–2\s000\s000\sFCFA \(≈ 760–3\s050\s€\)$/)
  })

  test('shows field errors for an empty submission', async ({ page }) => {
    await page.goto('/en/contact')
    await page.getByRole('button', { name: 'Send' }).click()
    await expect(page.getByText('Enter your name (2 to 100 characters).')).toBeVisible()
    await expect(page.getByLabel('Email')).toHaveAttribute('aria-invalid', 'true')
  })

  test('reports unavailability when Resend is not configured', async ({ page }) => {
    test.skip(Boolean(process.env.RESEND_API_KEY), 'Would send a real email')
    await page.goto('/en/contact')
    await page.getByLabel('Name').fill('Test Visitor')
    await page.getByLabel('Email').fill('visitor@example.com')
    await page.getByLabel('Project type').selectOption('branding')
    await page.getByLabel('Estimated budget').selectOption('medium')
    await page
      .getByLabel('Your project')
      .fill('A complete identity for a new coffee brand in Douala.')
    await page.getByRole('button', { name: 'Send' }).click()
    await expect(
      page.getByRole('alert').filter({ hasText: 'temporarily unavailable' }),
    ).toBeVisible()
  })

  test('honeypot submissions get a silent fake success', async ({ page }) => {
    await page.goto('/en/contact')
    await page.locator('#website').fill('spam', { force: true })
    await page.getByRole('button', { name: 'Send' }).click()
    await expect(page.getByRole('status')).toContainText('Thank you')
  })
})
