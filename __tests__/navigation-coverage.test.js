/**
 * Navigation Coverage Tests
 *
 * These tests ensure that all application pages are accessible through at least one
 * navigation area (desktop navigation, mobile navigation, or footer navigation).
 *
 * This prevents the scenario where pages exist but users cannot discover or access them.
 */

const fs = require('fs')
const path = require('path')

describe('Navigation Coverage', () => {
  // Define all application pages that should be accessible
  const applicationPages = [
    { path: '/', name: 'Home' },
    { path: '/get-involved', name: 'Get Involved' },
    { path: '/developer-environment-setup', name: 'Developer Environment Setup' },
    { path: '/tech-stack', name: 'Tech Stack' },
    { path: '/bring-your-own-agent', name: 'Bring Your Own Agent' },
    { path: '/contributor-ladder', name: 'Contributor Ladder' },
    { path: '/documentation', name: 'Documentation' },
    { path: '/testing', name: 'Testing' },
    { path: '/training-plan', name: 'Training Plan' },
    { path: '/canva-designer-path', name: 'Canva Designer Path' },
    { path: '/sites-list', name: 'Sites List' },
    { path: '/agentic-os', name: 'Agentic OS' },
    { path: '/guides', name: 'Guides' },
    { path: '/blog', name: 'Blog' },
    { path: '/legacy-wordpress-administration', name: 'Legacy WordPress Administration' },
    { path: '/volunteer', name: 'Volunteer' },
    { path: '/volunteer-roster', name: 'Volunteer Roster' },
    { path: '/privacy-policy', name: 'Privacy Policy' },
    { path: '/cookie-policy', name: 'Cookie Policy' },
    { path: '/terms-of-service', name: 'Terms of Service' },
    { path: '/donation-policy', name: 'Donation Policy' },
    { path: '/vulnerability-disclosure-policy', name: 'Vulnerability Disclosure Policy' },
    { path: '/security-acknowledgements', name: 'Security Acknowledgements' },
  ]

  let navigationComponent
  let navigationDataModule
  let footerComponent

  beforeAll(() => {
    // Read Navigation component
    const navPath = path.join(__dirname, '../src/components/Navigation.tsx')
    navigationComponent = fs.readFileSync(navPath, 'utf8')

    // Read Navigation data module (dropdown items defined here)
    const navDataPath = path.join(__dirname, '../src/data/navigation.ts')
    navigationDataModule = fs.readFileSync(navDataPath, 'utf8')

    // Read Footer component
    const footerPath = path.join(__dirname, '../src/components/Footer.tsx')
    footerComponent = fs.readFileSync(footerPath, 'utf8')
  })

  describe('All pages must be accessible from navigation', () => {
    applicationPages.forEach((page) => {
      test(`${page.name} (${page.path}) is accessible from at least one navigation area`, () => {
        const isInNavigation =
          navigationComponent.includes(page.path) || navigationDataModule.includes(page.path)
        const isInFooter = footerComponent.includes(page.path)

        expect(isInNavigation || isInFooter).toBe(true)

        // Log where the page is accessible from for debugging
        const locations = []
        if (isInNavigation) locations.push('Navigation')
        if (isInFooter) locations.push('Footer')

        console.log(`  ✓ ${page.name} accessible from: ${locations.join(', ')}`)
      })
    })
  })

  describe('Navigation component structure', () => {
    test('Navigation component file exists', () => {
      expect(navigationComponent).toBeDefined()
      expect(navigationComponent.length).toBeGreaterThan(0)
    })

    test('Navigation has desktop menu section', () => {
      expect(navigationComponent).toContain('Desktop Navigation')
    })

    test('Navigation has mobile menu section', () => {
      expect(navigationComponent).toContain('Mobile menu')
    })

    test('Navigation contains Link imports from Next.js', () => {
      expect(navigationComponent).toContain("import Link from 'next/link'")
    })
  })

  describe('Footer component structure', () => {
    test('Footer component file exists', () => {
      expect(footerComponent).toBeDefined()
      expect(footerComponent.length).toBeGreaterThan(0)
    })

    test('Footer has Quick Links section', () => {
      expect(footerComponent).toContain('Quick Links')
    })

    test('Footer has Learning Paths section', () => {
      expect(footerComponent).toContain('Learning Paths')
    })

    test('Footer has Free For Charity Policy section', () => {
      expect(footerComponent).toContain('Free For Charity Policy')
    })

    test('Footer contains Link imports from Next.js', () => {
      expect(footerComponent).toContain("import Link from 'next/link'")
    })
  })

  describe('External links', () => {
    test('GitHub link is present in footer', () => {
      expect(footerComponent).toContain('https://github.com/FreeForCharity')
    })

    test('Social media links are present in footer', () => {
      expect(footerComponent).toContain('facebook.com/FreeForCharity')
      expect(footerComponent).toContain('youtube.com/@FreeForCharity')
      expect(footerComponent).toContain('x.com/freeforcharity1')
      expect(footerComponent).toContain('linkedin.com/company/freeforcharity')
    })
  })

  describe('Accessibility - All pages discoverable', () => {
    test('No orphaned pages - all pages have at least one navigation entry point', () => {
      const orphanedPages = applicationPages.filter((page) => {
        const isInNavigation =
          navigationComponent.includes(page.path) || navigationDataModule.includes(page.path)
        const isInFooter = footerComponent.includes(page.path)
        return !isInNavigation && !isInFooter
      })

      if (orphanedPages.length > 0) {
        console.error('Orphaned pages found:', orphanedPages)
      }

      expect(orphanedPages).toEqual([])
    })
  })
})
