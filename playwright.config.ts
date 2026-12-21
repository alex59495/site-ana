import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: 'tests',
  use: { baseURL: 'http://localhost:4173/site-ana/' },
  webServer: {
    command: 'node scripts/serve-static.mjs',
    url: 'http://localhost:4173/site-ana/',
    reuseExistingServer: !process.env.CI,
  },
})
