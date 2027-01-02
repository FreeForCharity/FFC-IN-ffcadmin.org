import { SETUP_GUIDES } from '../src/data/setup-guides'
import {
  CLAUDE_TEAM,
  GOOGLE_BUSINESS_STANDARD,
  GOOGLE_NONPROFITS,
  LASTPASS_BUSINESS,
  MICROSOFT_BUSINESS_STANDARD,
  QUICKBOOKS_PLUS,
  priceLines,
} from '../src/data/license-prices'

describe('prices before and after IRS approval', () => {
  it('adds up a year for two people on the same license', () => {
    const totals = [
      CLAUDE_TEAM,
      GOOGLE_BUSINESS_STANDARD,
      MICROSOFT_BUSINESS_STANDARD,
      LASTPASS_BUSINESS,
    ].map((p) => [priceLines(p, 'before')[1], priceLines(p, 'after')[1]])
    expect(totals).toEqual([
      ['$600 a year for two people', '$192 a year for two people'],
      ['$403 a year for two people', '$101 a year for two people'],
      ['$336 a year for two people', '$84 a year for two people'],
      ['$168 a year for two people', 'about $134 a year for two people'],
    ])
    expect(priceLines(GOOGLE_NONPROFITS, 'before')).toEqual(['Not available yet'])
    expect(priceLines(QUICKBOOKS_PLUS, 'before')).toEqual([
      '$140 a month for the charity',
      '$1,680 a year for the charity',
    ])
    expect(priceLines(QUICKBOOKS_PLUS, 'after')).toEqual([
      '$6.67 a month for the charity',
      '$80 a year for the charity',
    ])
  })

  it('never sets a cheaper plan beside the one a guide recommends', () => {
    for (const g of SETUP_GUIDES) {
      expect({
        slug: g.slug,
        mixed: /Claude Pro|\*\*Business Starter/.test(JSON.stringify(g)),
      }).toEqual({ slug: g.slug, mixed: false })
    }
  })
})
