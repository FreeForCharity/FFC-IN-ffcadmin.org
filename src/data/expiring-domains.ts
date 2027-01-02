/**
 * Domains FFC plans to let expire and is offering to other organizations,
 * shown on /sites-list/expiring-domains.
 *
 * Hand-maintained in expiring-domains.json: adding or changing a name is a pull
 * request, and merging it is the approval. THE FILE IS PUBLIC, so a name goes in
 * only once FFC has confirmed that the group that used it no longer needs it. Names
 * still being checked, or being offered back to that group, stay in FFC's own
 * records: listing one here would tell the world a charity has closed.
 *
 * See docs/data-contracts.md for the fields. domainListProblems() enforces the
 * rules and runs against the committed file in CI.
 */
import data from './expiring-domains.json'

/**
 * - 'open': other organizations can ask for it
 * - 'claimed': FFC has promised it to an organization
 */
export type ExpiringDomainStatus = 'open' | 'claimed'

export interface ExpiringDomain {
  domain: string
  /** What the name was used for. Never a person's name or contact details. */
  usedFor: string
  status: ExpiringDomainStatus
  /** Last day an organization can ask, YYYY-MM-DD. */
  askBy: string
  /** Expiry date at the domain registry (not WHMCS), YYYY-MM-DD. */
  registryExpiry: string
  /** Day the registry was read, YYYY-MM-DD. */
  registryChecked: string
}

export const EXPIRING_DOMAINS = data.domains as ExpiringDomain[]

/**
 * FFC's domains renew by themselves about a month before they expire. Requests
 * have to close early enough to act before that: a month plus two weeks.
 */
export const MIN_DAYS_FROM_ASK_BY_TO_EXPIRY = 45

const FIELDS = ['domain', 'usedFor', 'status', 'askBy', 'registryExpiry', 'registryChecked']
const DAY_MS = 86_400_000

function parseDay(value: unknown): number | null {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null
  const time = Date.parse(`${value}T00:00:00Z`)
  if (Number.isNaN(time)) return null
  // Date.parse rolls some impossible dates over (Feb 30 becomes Mar 2).
  return new Date(time).toISOString().slice(0, 10) === value ? time : null
}

/** Everything wrong with a list, in words. An empty array means it can be published. */
export function domainListProblems(domains: unknown[]): string[] {
  const problems: string[] = []
  const seen = new Set<string>()

  domains.forEach((entry, i) => {
    const d = (entry ?? {}) as Record<string, unknown>
    const name = typeof d.domain === 'string' && d.domain ? d.domain : `entry ${i + 1}`
    const problem = (text: string) => problems.push(`${name}: ${text}`)

    if (typeof d.domain !== 'string' || !/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(d.domain))
      problem('domain must be a bare lowercase name such as example.org')
    if (seen.has(name)) problem('listed twice')
    seen.add(name)

    // An unknown field is how an owner's name or a private note would get in.
    for (const key of Object.keys(d))
      if (!FIELDS.includes(key)) problem(`"${key}" is not a field of this public file`)

    if (typeof d.usedFor !== 'string' || !d.usedFor.trim()) problem('usedFor is missing')
    else if (/@|\d{3}[-. )]*\d{3}[-. ]*\d{4}/.test(d.usedFor))
      problem('usedFor must not hold an email address or phone number')

    if (d.status !== 'open' && d.status !== 'claimed')
      problem('status must be open or claimed; earlier stages stay in FFC’s own records')

    const askBy = parseDay(d.askBy)
    const expiry = parseDay(d.registryExpiry)
    if (askBy === null) problem('askBy must be a date, YYYY-MM-DD')
    if (expiry === null) problem('registryExpiry must be a date, YYYY-MM-DD')
    if (parseDay(d.registryChecked) === null) problem('registryChecked must be a date, YYYY-MM-DD')
    if (
      askBy !== null &&
      expiry !== null &&
      (expiry - askBy) / DAY_MS < MIN_DAYS_FROM_ASK_BY_TO_EXPIRY
    )
      problem(
        `askBy must be at least ${MIN_DAYS_FROM_ASK_BY_TO_EXPIRY} days before registryExpiry, or the name renews first`
      )
  })

  return problems
}

/** Today's date where FFC works, YYYY-MM-DD. */
export function todayInStateCollege(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/New_York',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now)
}

/** Whether an organization can still ask for a name. The last day itself counts. */
export function acceptsRequests(d: ExpiringDomain, today: string): boolean {
  return d.status === 'open' && d.askBy >= today
}

/** Names that can still be asked for first, then the soonest deadline. */
export function sortDomains(domains: ExpiringDomain[], today: string): ExpiringDomain[] {
  return [...domains].sort(
    (a, b) =>
      Number(acceptsRequests(b, today)) - Number(acceptsRequests(a, today)) ||
      a.askBy.localeCompare(b.askBy) ||
      a.domain.localeCompare(b.domain)
  )
}

/** "2027-02-10" as "February 10, 2027". */
export function formatDay(day: string): string {
  return new Date(`${day}T00:00:00Z`).toLocaleDateString('en-US', {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
