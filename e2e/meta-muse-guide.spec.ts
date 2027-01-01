import { test, expect } from '@playwright/test'

test.describe('Meta Muse guide for charity site owners', () => {
  for (const width of [320, 390]) {
    test(`fits a ${width}px phone without sideways scrolling`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 })
      await page.goto('/site-owner/meta-muse/')
      await expect(page.getByRole('heading', { level: 1 })).toContainText('Meta Muse')
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      )
      expect(overflow).toBeLessThanOrEqual(0)

      // Overflow can be clipped by a parent, so check the text blocks themselves too.
      const tooWide = await page.evaluate(() =>
        [...document.querySelectorAll('main p, main li, main dd, main h2, main h3')]
          .filter((el) => el.getBoundingClientRect().right > window.innerWidth + 1)
          .map((el) => (el.textContent ?? '').slice(0, 60))
      )
      expect(tooWide).toEqual([])
    })
  }

  test('is linked from the pages a site owner starts on', async ({ page }) => {
    for (const start of [
      '/site-owner/',
      '/developer-environment-setup/',
      '/guides/ai-assistant/',
    ]) {
      await page.goto(start)
      await expect(page.locator('main a[href="/site-owner/meta-muse/"]').first()).toBeVisible()
    }
  })
})
