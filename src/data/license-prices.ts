/**
 * Prices before and after IRS approval, for the SAME license on both sides.
 *
 * The rule: one row is one license on one set of billing terms, named in full.
 * Never set a cheaper plan beside a better one. If a license can't be bought
 * before approval, `before` is null and the page says so.
 *
 * Prices are a person each month unless `flat` is set. Read on the makers' own
 * pages, January 2, 2027. LastPass loads its prices by script, so its public
 * Business price comes from findnonprofitsoftware.org.
 */
export interface LicensePrice {
  license: string
  billing: string
  /** Public price, or null when this license isn't sold before approval. */
  before: number | null
  after: number
  /** How many people to add up for a year. Leave out to show no total. */
  people?: number
  /** Prices for the whole charity for a year, not for each person. */
  flat?: boolean
  /** The price after approval is our estimate, so the page says “about”. */
  estimate?: boolean
  note?: string
}

export const CLAUDE_TEAM: LicensePrice = {
  license: 'Claude Team, standard seat',
  billing: 'Price when paid yearly',
  before: 20,
  after: 8,
  people: 2,
  note: 'Claude’s public price is $25 if you pay month by month. Its page lists the $8 nonprofit price without saying how it is billed, so check at checkout.',
}

export const GOOGLE_BUSINESS_STANDARD: LicensePrice = {
  license: 'Google Workspace Business Standard',
  billing: 'Paid monthly, on Google’s Flexible Plan',
  before: 16.8,
  after: 4.2,
  people: 2,
}

export const GOOGLE_NONPROFITS: LicensePrice = {
  license: 'Google Workspace for Nonprofits',
  billing: 'For everyone else',
  before: null,
  after: 0,
}

export const MICROSOFT_BUSINESS_STANDARD: LicensePrice = {
  license: 'Microsoft 365 Business Standard',
  billing: 'Paid yearly',
  before: 14,
  after: 3.5,
  people: 2,
}

export const MICROSOFT_BUSINESS_BASIC: LicensePrice = {
  license: 'Microsoft 365 Business Basic',
  billing: 'Paid yearly, for everyone else',
  before: 7,
  after: 0,
}

export const LASTPASS_BUSINESS: LicensePrice = {
  license: 'LastPass Business',
  billing: 'Paid yearly',
  before: 7,
  after: 5.58,
  estimate: true,
  people: 2,
  note: 'LastPass sets its nonprofit price when you ask. Ours came to about 20% less, so that figure is an estimate.',
}

export const QUICKBOOKS_PLUS: LicensePrice = {
  license: 'QuickBooks Online Plus',
  billing: 'One year, for up to five people',
  before: 1680,
  after: 80,
  flat: true,
  note: 'The public price is $140 a month. Intuit also lists 10% off for paying a year at once. The $80 price comes through TechSoup.',
}

const usd = (n: number) =>
  Number.isInteger(n) ? `$${n.toLocaleString('en-US')}` : `$${n.toFixed(2)}`

/** The price line and the yearly total for one side of a row. */
export function priceLines(p: LicensePrice, side: 'before' | 'after'): [string, string?] {
  const n = p[side]
  if (n === null) return ['Not available yet']
  if (n === 0) return ['$0']
  if (p.flat) return [`${usd(n)} a year`]
  const about = p.estimate && side === 'after' ? 'about ' : ''
  const each = `${about}${usd(n)} a person each month`
  return p.people ? [each, `${about}$${Math.round(n * 12 * p.people)} a year for two`] : [each]
}
