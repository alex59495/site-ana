import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: 'tests',
  use: { baseURL: 'http://localhost:4173/ana-site/' },
  webServer: {
    command: 'node scripts/serve-static.mjs',
    url: 'http://localhost:4173/ana-site/',
    reuseExistingServer: !process.env.CI,
  },
})
