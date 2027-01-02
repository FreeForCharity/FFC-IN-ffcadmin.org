import { test, expect } from '@playwright/test'

test.describe('legacy WordPress tech stack', () => {
  const path = '/legacy-wordpress-administration/wordpress-hosting-techstack/'

  test('says WordPress is no longer recommended before anything else', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto(path)
    const notice = page.getByText('We no longer recommend WordPress').first()
    await expect(notice).toBeInViewport()
    const noticeTop = (await notice.boundingBox())!.y
    const titleTop = (await page.getByRole('heading', { level: 1 }).boundingBox())!.y
    expect(noticeTop).toBeLessThan(titleTop)
  })

  test('fits a 390px phone without sideways scrolling', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto(path)
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    )
    expect(overflow).toBeLessThanOrEqual(0)
  })
})
