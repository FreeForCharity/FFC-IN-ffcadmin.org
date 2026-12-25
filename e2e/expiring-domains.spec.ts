import { test, expect } from '@playwright/test'

test.describe('domains FFC plans to let expire', () => {
  test('is reachable from the sites list and says how to ask', async ({ page }) => {
    await page.goto('/sites-list/')
    await page.getByRole('link', { name: /Expiring domains/ }).click()
    await expect(
      page.getByRole('heading', { level: 1, name: 'Domains FFC Plans to Let Expire' })
    ).toBeVisible()
    await expect(page.getByRole('heading', { name: 'How to ask for one' })).toBeVisible()
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
  })
})
