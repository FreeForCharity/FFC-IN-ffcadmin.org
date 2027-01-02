import { test, expect, type Page } from '@playwright/test'

/**
 * The legacy WordPress pages and the blog put their text in a `prose` block,
 * styled by @tailwindcss/typography. Without that plugin Tailwind's reset wins:
 * headings shrink to body text, paragraphs run together and lists lose their
 * bullets.
 */
const fontSize = (page: Page, selector: string) =>
  page
    .locator(selector)
    .first()
    .evaluate((el) => parseFloat(getComputedStyle(el).fontSize))

const LEGACY = '/legacy-wordpress-administration'

for (const path of [`${LEGACY}/wordpress-hosting-techstack/`, `${LEGACY}/wordpress-domains/`]) {
  test(`text on ${path} has headings, spacing and bullets`, async ({ page }) => {
    await page.goto(path)
    expect(await fontSize(page, 'article.prose h2')).toBeGreaterThan(
      await fontSize(page, 'article.prose > p')
    )
    await expect(page.locator('article.prose > p').first()).not.toHaveCSS('margin-bottom', '0px')
    await expect(page.locator('article.prose ul:not([class])').first()).toHaveCSS(
      'list-style-type',
      'disc'
    )
  })
}

test('blog paragraphs have space between them', async ({ page }) => {
  await page.goto('/blog/welcome-to-ffc/')
  await expect(page.locator('.prose p').first()).not.toHaveCSS('margin-bottom', '0px')
})
