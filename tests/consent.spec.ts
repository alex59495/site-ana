import { expect, test, type Page } from '@playwright/test'

// CNIL: the Instagram feed (LightWidget) must not load before the visitor consents.
function trackLightwidget(page: Page) {
  const requests: string[] = []
  page.route(/lightwidget\.com/, (route) => {
    requests.push(route.request().url())
    return route.fulfill({ status: 200, contentType: 'text/html', body: '<p>feed</p>' })
  })
  return requests
}

// tarteaucitron wires its banner buttons after an internal delay, so a click can be
// ignored right after load: retry until the consent cookie records the choice.
async function answerBanner(page: Page, button: 'Tout accepter' | 'Tout refuser') {
  const expected = button === 'Tout accepter' ? 'lightwidget=true' : 'lightwidget=false'
  await expect(async () => {
    await page.getByRole('button', { name: button }).click({ timeout: 1000 })
    expect(await page.evaluate(() => document.cookie)).toContain(expected)
  }).toPass({ timeout: 10_000 })
}

test('the feed does not load until the visitor accepts cookies', async ({ page }) => {
  const requests = trackLightwidget(page)
  await page.goto('actualites')
  await expect(page.getByRole('link', { name: /compte Instagram @asso\.ana59/ })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Tout accepter' })).toBeVisible()
  await page.waitForLoadState('networkidle')
  expect(requests).toEqual([])
  await expect(page.locator('.lightwidget_feed iframe')).toHaveCount(0)

  await answerBanner(page, 'Tout accepter')
  await expect(page.locator('.lightwidget_feed iframe')).toHaveAttribute('src', /lightwidget\.com\/widgets\/test-widget\.html/)
})

test('refusing cookies keeps the feed off and the Instagram link available', async ({ page }) => {
  const requests = trackLightwidget(page)
  await page.goto('actualites')
  await answerBanner(page, 'Tout refuser')
  await page.waitForLoadState('networkidle')
  expect(requests).toEqual([])
  await expect(page.getByRole('link', { name: /compte Instagram @asso\.ana59/ })).toBeVisible()
})

test('after accepting on another page, the feed loads when navigating to Actualités', async ({ page }) => {
  trackLightwidget(page)
  await page.goto('')
  await answerBanner(page, 'Tout accepter')
  await page.getByRole('navigation', { name: 'Menu principal' }).getByRole('link', { name: 'Actualités' }).click()
  await expect(page).toHaveURL(/actualites$/)
  await expect(page.locator('.lightwidget_feed iframe')).toHaveCount(1)
})
