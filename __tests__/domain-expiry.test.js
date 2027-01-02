/**
 * @jest-environment node
 *
 * Domain expiry generator (#1652): every lookup failed for weeks while the
 * workflow stayed green, so these pin the parser and both failure paths.
 */
const fs = require('fs')
const os = require('os')
const path = require('path')

let gen
const PIR = 'https://rdap.example-registry.org/rdap/'
const BOOTSTRAP = { services: [[['org', 'com', 'net'], [PIR.slice(0, -1)]]] }
const wait = () => Promise.resolve()
const reply = (status, body = {}, headers = {}) => ({
  ok: status < 400,
  status,
  headers: new Headers(headers),
  json: async () => body,
})
const record = (eventDate) => ({
  events: [{ eventAction: 'expiration', eventDate }],
  entities: [{ roles: ['registrar'], vcardArray: ['vcard', [['fn', {}, 'text', 'eNom, LLC']]] }],
})

beforeAll(async () => {
  gen = await import('../scripts/generate-domain-expiry.mjs')
})

describe('generate-domain-expiry', () => {
  const realFetch = global.fetch
  let warn
  beforeEach(() => {
    warn = jest.spyOn(console, 'warn').mockImplementation(() => {})
    jest.spyOn(console, 'log').mockImplementation(() => {})
  })
  afterEach(() => {
    global.fetch = realFetch
    jest.restoreAllMocks()
  })

  it('reads the expiry date and registrar from an RDAP record', () => {
    const now = Date.parse('2026-12-27T00:00:00Z')
    expect(gen.parseRdap('a.org', record('2027-10-05T03:18:55Z'), now)).toEqual({
      domain: 'a.org',
      expiresAt: '2027-10-05',
      daysRemaining: 282,
      registrar: 'eNom, LLC',
      bucket: 'ok',
    })
  })

  it('asks the registry from the IANA list, not rdap.org', async () => {
    global.fetch = jest.fn(async () => reply(200, record('2030-01-01T00:00:00Z')))
    await gen.lookupAll(['a.org'], gen.rdapServers(BOOTSTRAP), { wait })
    expect(global.fetch.mock.calls[0][0]).toBe(`${PIR}domain/a.org`)
  })

  it('logs the status of a refused lookup', async () => {
    global.fetch = jest.fn(async () => reply(403))
    expect((await gen.lookup('a.org', PIR, { wait })).bucket).toBe('unknown')
    expect(warn.mock.calls.flat().join(' ')).toMatch(/a\.org: HTTP 403/)
  })

  it('waits and retries when the registry says to slow down', async () => {
    global.fetch = jest
      .fn()
      .mockResolvedValueOnce(reply(429, {}, { 'retry-after': '7' }))
      .mockResolvedValueOnce(reply(200, record('2030-01-01T00:00:00Z')))
    const waited = jest.fn(async () => {})
    expect((await gen.lookup('a.org', PIR, { wait: waited })).bucket).toBe('ok')
    expect(waited).toHaveBeenCalledWith(7000)
  })

  it('fails and keeps the old file when every lookup fails', async () => {
    const outPath = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'expiry-')), 'd.json')
    fs.writeFileSync(outPath, 'previous')
    global.fetch = jest.fn(async (url) =>
      url === 'https://data.iana.org/rdap/dns.json' ? reply(200, BOOTSTRAP) : reply(403)
    )
    await expect(gen.main({ outPath, wait })).rejects.toThrow(/lookups failed/)
    expect(fs.readFileSync(outPath, 'utf8')).toBe('previous')
  })
})
