/**
 * Prices before and after IRS approval, for the SAME license on both sides.
 *
 * The rule: one row is one license on one set of billing terms, named in full.
 * Never set a cheaper plan beside a better one. If a license can't be bought
 * before approval, `before` is null and the page says so.
 *
 * Prices are a person each month unless `flat` is set. Read on the makers' own
 * pages, January 2, 2027, except LastPass, whose page loads its price by script.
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
  note?: string
}

export const CLAUDE_TEAM: LicensePrice = {
  license: 'Claude Team, standard seat',
  billing: 'Paid monthly',
  before: 25,
  after: 8,
  people: 2,
  note: 'Claude lists its nonprofit price by the month. Paid for a year at once, the public price is $20 a person each month.',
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

export const LASTPASS_TEAMS: LicensePrice = {
  license: 'LastPass Teams',
  billing: 'Paid yearly',
  before: 4.25,
  after: 4.25,
  people: 2,
  note: 'We found no nonprofit price, so it costs the same after approval.',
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
  const each = `${usd(n)} a person each month`
  return p.people ? [each, `$${Math.round(n * 12 * p.people)} a year for two`] : [each]
}
