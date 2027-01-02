import { test, expect } from '@playwright/test'
import { TECH_STACK_GUIDES } from '../src/data/tech-stack-guides'

const slugs = [
  ...TECH_STACK_GUIDES.map((g) => g.slug),
  'goodstack',
  'video-and-maps',
  'meta-muse',
  'ai-agent-ways',
]

test.describe('Guides for the tech stack picks', () => {
  for (const slug of slugs) {
    test(`/guides/${slug}/ fits a phone and links back to the tech stack`, async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 812 })
      await page.goto(`/guides/${slug}/`)
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      await expect(
        page.getByRole('heading', { name: 'Where this fits in our tech stack' })
      ).toBeVisible()
      await expect(
        page.locator('main a[href^="https://freeforcharity.org/techstack/#"]').first()
      ).toBeVisible()
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      )
      expect(overflow).toBe(0)
    })
  }

  test('the bookkeeping template downloads', async ({ page }) => {
    await page.goto('/guides/bookkeeping-spreadsheet/')
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.getByRole('link', { name: 'Download the bookkeeping template' }).click(),
    ])
    expect(download.suggestedFilename()).toBe('charity-bookkeeping-template.xlsx')
  })
})
