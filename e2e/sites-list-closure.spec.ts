import { test, expect } from '@playwright/test'

test.describe('server closure tracker', () => {
  test('the overview leads with Hostinger and HostPapa progress', async ({ page }) => {
    await page.goto('/sites-list/')
    const section = page.getByRole('region', { name: /Closing Hostinger and HostPapa/ })
    await expect(section).toBeVisible()
    for (const id of ['hostinger', 'hostpapa']) {
      const card = section.getByTestId(`closure-${id}`)
      await expect(card).toBeVisible()
      await expect(card).toContainText(/\d+ of \d+\s*sites off the server/)
    }
    await expect(section.getByRole('link', { name: 'Host shutdown' })).toHaveAttribute(
      'href',
      /\/sites-list\/host-shutdown\/?$/
    )
  })
})
