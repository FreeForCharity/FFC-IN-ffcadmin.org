import type { Host } from '../src/app/sites-list/hostShutdownData'
import {
  closureProgress,
  dataGaps,
  ipsOf,
  serverIps,
  type SiteRow,
} from '../src/app/sites-list/shutdownCheck'

const PAGES = '185.199.111.153;185.199.110.153;185.199.109.153;185.199.108.153'

const row = (domain: string, over: Partial<SiteRow> = {}): SiteRow => ({
  domain,
  status: 'Active',
  serverInUse: '',
  hostCategory: '',
  cloudflareIp: '',
  ...over,
})

const host = (id: string, name: string, sites: Host['sites']): Host => ({
  id,
  name,
  issue: 1,
  status: 'in_progress',
  backup: 'todo',
  summary: '',
  next_step: '',
  sites,
})

describe('server closure spotlight', () => {
  it('ignores GitHub Pages addresses and non-IP values when reading a row', () => {
    expect(ipsOf(row('a.org', { cloudflareIp: PAGES }))).toEqual([])
    expect(ipsOf(row('a.org', { cloudflareIp: '(no A record)' }))).toEqual([])
    expect(ipsOf(row('a.org', { cloudflareIp: '10.0.0.1; 10.0.0.2' }))).toEqual([
      '10.0.0.1',
      '10.0.0.2',
    ])
  })

  it('learns the server IPs only from rows filed under that server', () => {
    const rows = [
      row('a.org', { serverInUse: 'HostPapa', cloudflareIp: '10.0.0.1' }),
      row('b.org', { hostCategory: 'HostPapa', cloudflareIp: PAGES }),
      row('c.org', { hostCategory: 'Other-external', cloudflareIp: '10.0.0.9' }),
    ]
    expect([...serverIps(rows, 'HostPapa')]).toEqual(['10.0.0.1'])
  })

  it('counts progress and lists what is left, furthest along first', () => {
    const p = closureProgress(
      host('h', 'H', [
        { domain: 'z.org', plan: 'pages', stage: 'todo' },
        { domain: 'a.org', plan: 'pages', stage: 'todo' },
        { domain: 'c.org', plan: 'pages', stage: 'cutover' },
        { domain: 'd.org', plan: 'pages', stage: 'copy' },
        { domain: 'e.org', plan: 'redirect', stage: 'done' },
        { domain: 'k.org', plan: 'keep', stage: 'todo' },
      ])
    )
    expect(p).toMatchObject({ total: 5, done: 1, cutover: 1, preparing: 1, notStarted: 2, pct: 20 })
    expect(p.remaining.map((s) => s.domain)).toEqual(['c.org', 'd.org', 'a.org', 'z.org'])
  })

  it('flags a live site on the server IP that the tracker does not list', () => {
    const h = host('hostinger', 'Hostinger', [{ domain: 'a.org', plan: 'pages', stage: 'todo' }])
    const rows = [
      row('a.org', { serverInUse: 'Hostinger', cloudflareIp: '10.0.0.1' }),
      row('stray.com', { hostCategory: 'Cloudflare Proxy', cloudflareIp: '10.0.0.1' }),
      row('dead.org', { status: 'Expired', serverInUse: 'Hostinger', cloudflareIp: '10.0.0.1' }),
    ]
    const gaps = dataGaps(h, 'Hostinger', rows, [h])
    expect(gaps.map((g) => g.domain)).toEqual(['stray.com'])
    expect(gaps[0].issue).toMatch(/does not list it/)
  })

  it('names the other host when the tracker files the site there', () => {
    const h = host('hostinger', 'Hostinger', [])
    const other = host('da', 'InterServer DirectAdmin', [
      { domain: 'b.org', plan: 'pages', stage: 'todo' },
    ])
    const gaps = dataGaps(h, 'Hostinger', [row('b.org', { serverInUse: 'Hostinger' })], [h, other])
    expect(gaps[0].issue).toMatch(/lists it under InterServer DirectAdmin/)
  })

  it('flags tracked sites the sites list files elsewhere, except mid-cutover', () => {
    const h = host('hostpapa', 'HostPapa', [
      { domain: 'a.com', plan: 'pages', stage: 'copy' },
      { domain: 'b.org', plan: 'pages', stage: 'cutover' },
      { domain: 'gone.org', plan: 'pages', stage: 'backup' },
    ])
    const rows = [
      row('anchor.org', { serverInUse: 'HostPapa', cloudflareIp: '10.0.0.1' }),
      row('a.com', { hostCategory: 'Other-external', cloudflareIp: '10.0.0.1' }),
      row('b.org', { serverInUse: 'GitHub Pages', cloudflareIp: PAGES }),
    ]
    const gaps = dataGaps(h, 'HostPapa', rows, [h])
    expect(gaps.map((g) => g.domain)).toEqual(['a.com', 'anchor.org', 'gone.org'])
    expect(gaps.find((g) => g.domain === 'a.com')!.issue).toMatch(/files it under Other-external/)
    expect(gaps.find((g) => g.domain === 'gone.org')!.issue).toMatch(/missing from the sites list/)
  })

  it('flags sites marked off the server that the sites list still files there', () => {
    const h = host('hostpapa', 'HostPapa', [
      { domain: 'moved.org', plan: 'pages', stage: 'done' },
      { domain: 'expired.org', plan: 'retire', stage: 'done' },
    ])
    const rows = [
      row('moved.org', { serverInUse: 'HostPapa', cloudflareIp: PAGES }),
      row('expired.org', { status: 'Expired', serverInUse: 'HostPapa' }),
    ]
    const gaps = dataGaps(h, 'HostPapa', rows, [h])
    expect(gaps).toEqual([
      {
        domain: 'moved.org',
        issue: 'Tracked as off HostPapa, but the sites list still names HostPapa as its server.',
      },
    ])
  })
})
