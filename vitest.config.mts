import { defineConfig } from 'vitest/config'

export default defineConfig({
  // Vite 8 resolves tsconfig `paths` natively: no plugin needed.
  resolve: { tsconfigPaths: true },
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.{ts,tsx}'],
    server: { deps: { inline: ['server-only'] } },
    alias: { 'server-only': new URL('./src/test/server-only-stub.ts', import.meta.url).pathname },
    restoreMocks: true,
  },
})
