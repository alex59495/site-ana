import { expect, test } from '@playwright/test'

// ADR 0003: posts come from tests/fixtures/instagram/feed.json (see the "test" npm script),
// copied into the site at build time.
test('Actualités lists the feed posts with their images served by the site', async ({ page }) => {
  await page.goto('actualites')
  const posts = page.getByRole('main').getByRole('listitem')
  // The third fixture post has no image and is skipped.
  await expect(posts).toHaveCount(2)

  const first = posts.first()
  await expect(first.getByRole('img', { name: 'Une patiente se fait coiffer par une bénévole d\'ANA' }))
    .toHaveAttribute('src', '/site-ana/instagram/1001.jpg')
  await expect(first).toContainText('Atelier coiffure à l\'Hôpital Maritime de Zuydcoote')
  await expect(first.getByRole('link', { name: 'Voir la publication du 12 décembre 2026 sur Instagram' }))
    .toHaveAttribute('href', 'https://www.instagram.com/p/TEST1001/')

  // A post without Instagram alt text keeps an empty alt: its caption and link describe it.
  await expect(posts.nth(1).locator('img')).toHaveAttribute('alt', '')
})

test('no page contacts a third-party origin', async ({ page }) => {
  const external: string[] = []
  page.on('request', (req) => {
    if (!req.url().startsWith('http://localhost:4173/')) external.push(req.url())
  })
  await page.goto('actualites')
  await page.waitForLoadState('networkidle')
  await page.getByRole('main').getByRole('img').last().scrollIntoViewIfNeeded()
  await page.goto('')
  await page.waitForLoadState('networkidle')
  expect(external).toEqual([])
})
