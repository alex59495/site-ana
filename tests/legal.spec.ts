import { expect, test } from '@playwright/test'

test('mentions légales identify the publisher, the directeur de publication and the host', async ({ page }) => {
  await page.goto('mentions-legales')
  const main = page.locator('main')
  await expect(main).toContainText('Association pour une Nouvelle Autonomie')
  await expect(main).toContainText('W594013704')
  await expect(main).toContainText('993529023')
  await expect(main).toContainText('9 rue Martin Luther King, 59123 Zuydcoote')
  await expect(main).toContainText(/Directeur de la publication\s*Alexis Lenoir, président/)
  await expect(main).toContainText('GitHub Inc.')
})

test('the accessibility statement declares partial compliance and lists the Instagram feed', async ({ page }) => {
  await page.goto('accessibilite')
  const main = page.locator('main')
  await expect(main).toContainText('partiellement conforme')
  await expect(main).toContainText('fil d\'actualités Instagram')
})

test('every page links to the mentions légales and the accessibility statement', async ({ page }) => {
  await page.goto('contact')
  const footer = page.getByRole('navigation', { name: 'Liens de pied de page' })
  await expect(footer.getByRole('link', { name: 'Mentions légales' })).toHaveAttribute('href', '/ana-site/mentions-legales')
  await expect(footer.getByRole('link', { name: /Accessibilité : partiellement conforme/ })).toHaveAttribute('href', '/ana-site/accessibilite')
})
