/**
 * Pure helpers for the server-closure spotlight at the top of the Sites Master
 * List (Hostinger and HostPapa). FFC can only close a server once every site on
 * it has moved, so the spotlight counts progress from the hand-maintained host
 * shutdown tracker (docs/host_shutdown.json) and cross-checks that tracker
 * against the generated sites list (docs/sites_list.csv). A site the data puts
 * on the server but the tracker forgot, or a tracked site the data files
 * somewhere else, is shown on the page instead of being found after the server
 * is gone.
 *
 * No fs imports, so the logic stays unit-testable; the page passes data in.
 */
import type { Host, HostSite, StageId } from './hostShutdownData'
import { HARD_DEAD, type SiteData } from './sitesShared'

/** The servers Clarke wants tracked to closure, in display order. */
export const SPOTLIGHT_HOSTS: { id: string; label: string }[] = [
  { id: 'hostinger', label: 'Hostinger' },
  { id: 'hostpapa', label: 'HostPapa' },
]

export type SiteRow = Pick<
  SiteData,
  'domain' | 'status' | 'serverInUse' | 'hostCategory' | 'cloudflareIp'
>

// GitHub Pages answers on these four addresses for every apex. A row that
// reaches them has already left the old host, so they never mark a server.
const PAGES_IP = /^185\.199\.(108|109|110|111)\.153$/
const IPV4 = /^\d{1,3}(\.\d{1,3}){3}$/

export function ipsOf(row: Pick<SiteRow, 'cloudflareIp'>): string[] {
  return (row.cloudflareIp || '')
    .split(/[;,\s]+/)
    .map((s) => s.trim())
    .filter((ip) => IPV4.test(ip) && !PAGES_IP.test(ip))
}

const filedUnder = (row: SiteRow, label: string) =>
  row.serverInUse === label || row.hostCategory === label

const isDead = (row: SiteRow) => HARD_DEAD.includes((row.status || '').toLowerCase())

/** The server's own IPs, learned from the rows the sites list files under it. */
export function serverIps(rows: SiteRow[], label: string): Set<string> {
  const out = new Set<string>()
  for (const r of rows) if (filedUnder(r, label)) for (const ip of ipsOf(r)) out.add(ip)
  return out
}

export interface ClosureProgress {
  total: number
  done: number
  cutover: number
  preparing: number
  notStarted: number
  pct: number
  /** Sites still to move, in pipeline order (furthest along first). */
  remaining: HostSite[]
}

const PREPARING: StageId[] = ['backup', 'copy', 'parity']
const REMAINING_ORDER: StageId[] = ['cutover', 'parity', 'copy', 'backup', 'todo']

export function closureProgress(host: Host): ClosureProgress {
  const sites = host.sites.filter((s) => s.plan !== 'keep')
  const count = (pred: (s: HostSite) => boolean) => sites.filter(pred).length
  const done = count((s) => s.stage === 'done')
  const remaining = sites
    .filter((s) => s.stage !== 'done')
    .sort(
      (a, b) =>
        REMAINING_ORDER.indexOf(a.stage) - REMAINING_ORDER.indexOf(b.stage) ||
        a.domain.localeCompare(b.domain)
    )
  return {
    total: sites.length,
    done,
    cutover: count((s) => s.stage === 'cutover'),
    preparing: count((s) => PREPARING.includes(s.stage)),
    notStarted: count((s) => s.stage === 'todo'),
    pct: sites.length ? Math.round((done / sites.length) * 100) : 0,
    remaining,
  }
}

export interface DataGap {
  domain: string
  issue: string
}

/**
 * Where the tracker and the sites list disagree about one server.
 *
 * 1. Not tracked: the sites list files a live domain under the server, or its
 *    DNS points at one of the server's IPs, but the tracker does not list it.
 * 2. Filed elsewhere: the tracker says the site is still on the server (and
 *    not mid-cutover), but the sites list files it under another host.
 * 3. Still filed here: the tracker says a live domain is off the server, but
 *    the sites list still names the server as the one in use.
 */
export function dataGaps(host: Host, label: string, rows: SiteRow[], hosts: Host[]): DataGap[] {
  const gaps: DataGap[] = []
  const ips = serverIps(rows, label)
  const hitIp = (r: SiteRow) => ipsOf(r).find((ip) => ips.has(ip))
  const byDomain = new Map(rows.map((r) => [r.domain.toLowerCase(), r]))
  const tracked = new Set(host.sites.map((s) => s.domain.toLowerCase()))
  const elsewhere = new Map<string, string>()
  for (const h of hosts)
    if (h.id !== host.id) for (const s of h.sites) elsewhere.set(s.domain.toLowerCase(), h.name)

  for (const r of rows) {
    const key = r.domain.toLowerCase()
    if (tracked.has(key) || isDead(r)) continue
    const ip = hitIp(r)
    if (!filedUnder(r, label) && !ip) continue
    const why = filedUnder(r, label)
      ? `The sites list files it under ${label}`
      : `Its DNS points at a ${label} server IP (${ip})`
    const other = elsewhere.get(key)
    gaps.push({
      domain: r.domain,
      issue: other
        ? `${why}, but the tracker lists it under ${other}.`
        : `${why}, but the shutdown tracker does not list it.`,
    })
  }

  for (const s of host.sites) {
    if (s.plan === 'keep') continue
    const r = byDomain.get(s.domain.toLowerCase())
    if (!r) {
      if (s.stage !== 'done')
        gaps.push({ domain: s.domain, issue: 'Tracked here, but missing from the sites list.' })
      continue
    }
    const filedAs = r.hostCategory || r.serverInUse || 'no host'
    // Mid-cutover the DNS has usually just moved, so the data has already
    // caught up with where the site is going; that is not a gap.
    if (s.stage !== 'done' && s.stage !== 'cutover' && !filedUnder(r, label)) {
      const ip = hitIp(r)
      gaps.push({
        domain: s.domain,
        issue: ip
          ? `Its DNS points at a ${label} server IP (${ip}), but the sites list files it under ${filedAs}.`
          : `Tracked as still on ${label}, but the sites list files it under ${filedAs}.`,
      })
    } else if (s.stage === 'done' && r.serverInUse === label && !isDead(r)) {
      gaps.push({
        domain: s.domain,
        issue: `Tracked as off ${label}, but the sites list still names ${label} as its server.`,
      })
    }
  }

  return gaps.sort((a, b) => a.domain.localeCompare(b.domain))
}
