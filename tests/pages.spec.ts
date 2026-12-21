import { expect, test } from '@playwright/test'
import { pages } from './pages'


for (const { path, title } of pages) {
  test(`page "/${path}" loads with a single h1 and French language`, async ({ page }) => {
    const response = await page.goto(path)
    expect(response?.status()).toBe(200)
    await expect(page).toHaveTitle(title)
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
  })
}

for (const { path } of pages) {
  test(`page "/${path}" has no broken internal links or images`, async ({ page, request }) => {
    await page.goto(path)
    const urls = await page.evaluate(() => [
      ...[...document.querySelectorAll('a[href]')].map(a => (a as HTMLAnchorElement).href),
      ...[...document.querySelectorAll('img')].map(i => (i as HTMLImageElement).src),
    ])
    const internal = [...new Set(urls)].filter(u => u.startsWith('http://localhost:4173/')).map(u => u.split('#')[0])
    for (const url of new Set(internal)) {
      expect(url, 'internal URL stays under the GitHub Pages base path').toContain('/site-ana/')
      expect((await request.get(url)).status(), url).toBe(200)
    }
  })
}
