import { defineConfig, devices } from '@playwright/test'

// Override with E2E_PORT when another local app already uses 3100 (it would be reused silently).
const PORT = Number(process.env.E2E_PORT ?? 3100)
const baseURL = `http://localhost:${String(PORT)}`

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: { baseURL, trace: 'retain-on-failure', screenshot: 'only-on-failure' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
    {
      name: 'reduced-motion',
      use: { ...devices['Desktop Chrome'], contextOptions: { reducedMotion: 'reduce' } },
      testMatch: /a11y\.spec\.ts/,
    },
  ],
  webServer: {
    command: `pnpm start --port ${String(PORT)}`,
    url: `${baseURL}/fr`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
})
