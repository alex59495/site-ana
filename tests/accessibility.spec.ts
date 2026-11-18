import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { pages } from './pages'

// ADR 0001: WCAG 2.2 AA blocks release. ADR 0002: the Instagram feed is the only exception.
for (const scheme of ['light', 'dark'] as const) {
  for (const { path } of pages) {
    test(`page "/${path}" has no WCAG 2.2 AA violations (${scheme})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme })
      await page.goto(path)
      await page.waitForLoadState('networkidle')
      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .exclude('.lightwidget_feed')
        .analyze()
      expect(violations.map(v => `${v.id}: ${v.nodes.map(n => n.target.join(' ')).join(', ')}`)).toEqual([])
    })
  }
}

test('the main menu is reachable and usable with the keyboard', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 })
  await page.goto('')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Aller au contenu' })).toBeFocused()
  await page.getByRole('button', { name: 'Ouvrir le menu' }).focus()
  await page.keyboard.press('Enter')
  const menu = page.getByRole('dialog')
  await expect(menu.getByRole('link', { name: 'Nos actions' })).toBeVisible()
  await menu.getByRole('link', { name: 'Nos actions' }).focus()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/\/ana-site\/actions$/)
  await expect(page.locator('h1')).toHaveText('Nos actions')
})
