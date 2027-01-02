import { test, expect } from '@playwright/test'

test.describe('AI-assisted developer onboarding', () => {
  test('shows a scoped first contribution with access, review and safety gates', async ({
    page,
  }) => {
    await page.goto('/training/web-developer/')
    const section = page.getByRole('region', { name: 'Your first pull request' })
    await expect(section).toBeVisible()
    await expect(
      section.getByRole('link', { name: 'Join Wednesday AI Volunteer Office Hours' })
    ).toHaveAttribute('href', 'https://freeforcharity.org/volunteer-office-hours/')
    await expect(section.getByRole('link', { name: 'Find a First Task' })).toHaveAttribute(
      'href',
      /FFC-EX-makeacalendarinvite\.org\/issues.*good\+first\+issue/
    )
    await expect(
      section.getByRole('link', { name: 'Templates & Footer Standard' })
    ).toHaveAttribute('href', '/guides/website-templates-and-footer-standard/')
    await expect(section.getByText('Secure your accounts (required before access).')).toBeVisible()
    await expect(
      section.getByRole('link', { name: 'Open the training repository' })
    ).toHaveAttribute('href', 'https://github.com/FreeForCharity/FFC-EX-makeacalendarinvite.org')
    await expect(section.getByRole('link', { name: 'starter issue queue' })).toHaveAttribute(
      'href',
      /good\+first\+issue/
    )
    await expect(section.getByText(/The access gates are not yet verified/)).toBeVisible()
    await expect(section.getByText(/use a permitted fork/)).toBeVisible()
    await expect(section.getByText(/do not merge your own work or deploy/)).toBeVisible()
    await expect(section.getByText(/No shared credentials, paid overages/)).toBeVisible()
    await expect(section.getByRole('link', { name: 'Contributor ladder' })).toHaveAttribute(
      'href',
      '/contributor-ladder/'
    )
  })
  test('the volunteer front door and training hub expose the same practical next steps', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto('/get-involved/')
    await expect(
      page.getByRole('link', { name: 'Bring Your Own Agent', exact: true }).first()
    ).toHaveAttribute('href', '/bring-your-own-agent/')
    await expect(
      page.getByRole('link', { name: 'Join Wednesday AI Volunteer Office Hours' })
    ).toHaveAttribute('href', 'https://freeforcharity.org/volunteer-office-hours/')
    await expect(
      page.getByRole('link', { name: 'Find a First Task', exact: true })
    ).toHaveAttribute('href', /FFC-EX-makeacalendarinvite\.org\/issues.*good\+first\+issue/)
    await expect(page.getByRole('link', { name: 'Set Up Your Accounts' })).toHaveAttribute(
      'href',
      '/guides/'
    )
    await page.getByRole('link', { name: 'Learn While Contributing' }).click()
    await expect(page).toHaveURL(/\/training\/$/)
    await expect(
      page.getByRole('link', { name: 'Join Wednesday AI Volunteer Office Hours' })
    ).toBeVisible()
  })
  test('starter pathway is readable on a small screen', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto('/training/web-developer/')
    const section = page.getByRole('region', { name: 'Your first pull request' })
    await expect(section).toBeVisible()
    await expect(section.getByRole('link', { name: 'Open the training repository' })).toBeVisible()
    await expect(
      section.getByRole('link', { name: 'Join Wednesday AI Volunteer Office Hours' })
    ).toBeVisible()
    const fits = await section.evaluate((element) => element.scrollWidth <= element.clientWidth)
    expect(fits).toBe(true)
  })
})
