import fs from 'fs'
import path from 'path'
import { GUIDE_STACK, STACK_SECTIONS } from '../src/data/guide-tech-stack'
import { SETUP_GUIDES, getSetupGuide } from '../src/data/setup-guides'
import { TECH_STACK_GUIDES } from '../src/data/tech-stack-guides'

describe('Account & tool setup guides', () => {
  it('has unique slugs', () => {
    const slugs = SETUP_GUIDES.map((g) => g.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('includes the required onboarding accounts', () => {
    const slugs = SETUP_GUIDES.map((g) => g.slug)
    for (const required of [
      'github-account',
      'multi-factor-authentication',
      'linkedin',
      'facebook',
      'microsoft-365-email',
      'google-workspace',
      'password-manager',
      'canva',
    ]) {
      expect(slugs).toContain(required)
    }
  })

  it('every guide has intro + at least 3 steps with content', () => {
    for (const g of SETUP_GUIDES) {
      expect(g.intro.length).toBeGreaterThan(0)
      expect(g.steps.length).toBeGreaterThanOrEqual(3)
      for (const s of g.steps) {
        expect(s.title.length).toBeGreaterThan(0)
        expect(s.body.length).toBeGreaterThan(0)
      }
    }
  })

  it('every guide has a principle callout and at least one FAQ', () => {
    for (const g of SETUP_GUIDES) {
      expect(g.principle).toBeDefined()
      expect(g.principle.title.length).toBeGreaterThan(0)
      expect(g.principle.body.length).toBeGreaterThan(0)
      expect(Array.isArray(g.faqs)).toBe(true)
      expect(g.faqs.length).toBeGreaterThan(0)
      for (const f of g.faqs) {
        expect(f.q.length).toBeGreaterThan(0)
        expect(f.a.length).toBeGreaterThan(0)
      }
    }
  })

  it('every related slug resolves to a real guide', () => {
    for (const g of SETUP_GUIDES) {
      for (const rel of g.related) {
        expect(getSetupGuide(rel)).toBeDefined()
      }
    }
  })

  it('every counterpart resolves and is reciprocal across tracks', () => {
    for (const g of SETUP_GUIDES) {
      if (!g.counterpart) continue
      const other = getSetupGuide(g.counterpart)
      expect(other).toBeDefined()
      // The counterpart must point back to this guide.
      expect(other?.counterpart).toBe(g.slug)
      // A personal guide pairs with an organizational one and vice versa.
      expect(g.track === 'organizational').toBe(other?.track !== 'organizational')
    }
  })

  it('the GitHub guide carries the person-not-entity principle', () => {
    const gh = getSetupGuide('github-account')
    expect(gh?.principle).toBeDefined()
    const text = `${gh?.principle?.title} ${gh?.principle?.body}`.toLowerCase()
    expect(text).toContain('person')
  })

  it('the MFA guide documents new-phone precautions', () => {
    const mfa = getSetupGuide('multi-factor-authentication')
    expect(mfa?.newPhone?.length ?? 0).toBeGreaterThan(0)
  })
})

describe('The guides form one connected set with the tech stack', () => {
  const OWN_PAGES = ['meta-muse']

  it('every guide in the map exists, and every section id is real', () => {
    for (const [slug, sections] of Object.entries(GUIDE_STACK)) {
      expect(OWN_PAGES.includes(slug) || Boolean(getSetupGuide(slug))).toBe(true)
      for (const id of Object.keys(sections)) expect(STACK_SECTIONS).toHaveProperty(id)
    }
  })

  it('every guide for a pick is in the map, links out, and is linked from another guide', () => {
    for (const g of TECH_STACK_GUIDES) {
      expect(GUIDE_STACK[g.slug]).toBeDefined()
      expect(g.related.length).toBeGreaterThan(1)
      const from = SETUP_GUIDES.filter((o) => o.slug !== g.slug && o.related.includes(g.slug))
      expect({ slug: g.slug, linkedFrom: from.length > 0 }).toEqual({
        slug: g.slug,
        linkedFrom: true,
      })
    }
  })

  it('every guide for a pick says what it costs, what to have ready and when it was read', () => {
    for (const g of TECH_STACK_GUIDES) {
      expect(g.intro.join(' ')).toContain('**What it costs:**')
      expect(g.haveReady?.length ?? 0).toBeGreaterThan(0)
      expect(g.checked?.on).toBeTruthy()
    }
  })

  it('lets the AI merge on a yes, and sends nobody to the merge button', () => {
    for (const g of SETUP_GUIDES) {
      const text = JSON.stringify(g)
      expect({ slug: g.slug, press: /press \*\*Merge|Don’t merge it/.test(text) }).toEqual({
        slug: g.slug,
        press: false,
      })
    }
  })

  it('never sends an agent into a bank or a password manager', () => {
    for (const slug of [
      'bank-account',
      'investment-account',
      'lastpass-organization',
      'quickbooks-online',
    ]) {
      expect(getSetupGuide(slug)?.browserHelp).toBeUndefined()
    }
  })

  it('links inside a guide lead to guides that exist', () => {
    for (const g of SETUP_GUIDES) {
      const text = JSON.stringify(g)
      for (const [, slug] of text.matchAll(/\]\(\/guides\/([a-z0-9-]+)\)/g)) {
        expect(OWN_PAGES.includes(slug) || Boolean(getSetupGuide(slug))).toBe(true)
      }
      if (g.download) {
        expect(fs.existsSync(path.join(process.cwd(), 'public', g.download.href))).toBe(true)
      }
    }
  })
})
