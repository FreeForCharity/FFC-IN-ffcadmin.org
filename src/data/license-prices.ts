/**
 * Prices before and after IRS approval, for the SAME license on both sides.
 *
 * The rule: one row is one license on one set of billing terms, named in full,
 * with the same units on both sides: a month, and the total for a year. Never
 * set a cheaper plan beside a better one, or a monthly price beside a yearly
 * one. If a license can't be had before approval, `before` is null.
 *
 * `before` and `after` are US dollars a month. Read January 2, 2027, on the
 * makers' own pages, except LastPass Business, whose page loads its price by
 * script: that one comes from findnonprofitsoftware.org.
 */
export interface LicensePrice {
  license: string
  billing: string
  before: number | null
  after: number
  /** How many people the yearly total is for, or 'charity' for one price for all. */
  for: 1 | 2 | 3 | 'charity'
  /** The price after approval is our estimate, so the page says “about”. */
  estimate?: boolean
  note?: string
}

export const CLAUDE_TEAM: LicensePrice = {
  license: 'Claude Team, standard seat',
  billing: 'Paid monthly',
  before: 25,
  after: 8,
  for: 2,
  note: 'That is 68% off. If you pay for a year at once, the public price is $20 a month for each person.',
}

export const GOOGLE_BUSINESS_STANDARD: LicensePrice = {
  license: 'Google Workspace Business Standard',
  billing: 'Paid monthly, on Google’s Flexible Plan',
  before: 16.8,
  after: 4.2,
  for: 2,
}

export const GOOGLE_NONPROFITS: LicensePrice = {
  license: 'Google Workspace for Nonprofits',
  billing: 'For everyone else',
  before: null,
  after: 0,
  for: 1,
}

export const MICROSOFT_BUSINESS_STANDARD: LicensePrice = {
  license: 'Microsoft 365 Business Standard',
  billing: 'Paid yearly',
  before: 14,
  after: 3.5,
  for: 2,
}

export const MICROSOFT_BUSINESS_BASIC: LicensePrice = {
  license: 'Microsoft 365 Business Basic',
  billing: 'Paid yearly, for everyone else',
  before: 7,
  after: 0,
  for: 1,
}

export const LASTPASS_BUSINESS: LicensePrice = {
  license: 'LastPass Business',
  billing: 'Paid yearly',
  before: 7,
  after: 5.6,
  estimate: true,
  for: 2,
  note: 'LastPass sets its nonprofit price when you ask. Ours came to about 20% less, so that figure is an estimate.',
}

export const QUICKBOOKS_PLUS: LicensePrice = {
  license: 'QuickBooks Online Plus',
  billing: 'For up to five people',
  before: 140,
  after: 80 / 12,
  for: 'charity',
  note: 'TechSoup charges the $80 once a year. Intuit also lists 10% off the public price for paying a year at once.',
}

export const CANVA_PRO: LicensePrice = {
  license: 'Canva Pro',
  billing: 'Paid yearly',
  before: 12,
  after: 0,
  for: 1,
  note: 'After approval, Canva for Nonprofits gives the Pro tools free to up to 50 people.',
}

export const BOLDSIGN_GROWTH: LicensePrice = {
  license: 'BoldSign Growth',
  billing: 'One sender, paid yearly',
  before: 5,
  after: 0,
  for: 1,
}

export const MONDAY_PRO: LicensePrice = {
  license: 'monday.com Pro',
  billing: 'Paid yearly',
  before: 19,
  after: 0,
  for: 3,
  note: 'Three people is the fewest monday.com sells. After approval, the first 10 are free.',
}

const COUNT = { 1: 'one person', 2: 'two people', 3: 'three people', charity: 'the charity' }

const usd = (n: number) =>
  Number.isInteger(n) ? `$${n.toLocaleString('en-US')}` : `$${n.toFixed(2)}`

/** The month and the year for one side of a row, always in the same units. */
export function priceLines(p: LicensePrice, side: 'before' | 'after'): [string, string?] {
  const n = p[side]
  if (n === null) return ['Not available yet']
  const about = p.estimate && side === 'after' ? 'about ' : ''
  const people = p.for === 'charity' ? 1 : p.for
  const year = Math.round(n * 12 * people).toLocaleString('en-US')
  return [
    `${about}${usd(n)} a month for ${p.for === 'charity' ? 'the charity' : 'each person'}`,
    `${about}$${year} a year for ${COUNT[p.for]}`,
  ]
}
