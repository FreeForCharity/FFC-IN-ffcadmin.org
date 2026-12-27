#!/usr/bin/env node
/**
 * Generate public/data/domain-expiry.json (#337).
 *
 * Reads FFC-managed apex domains from docs/sites_list.csv and looks up each
 * domain's expiration date via RDAP (public, no API key). Writes a committed
 * JSON file the static /sites-list dashboard reads.
 *
 * Each registry's own RDAP server is asked directly, found through IANA's
 * bootstrap file. The rdap.org redirector answers automated callers with 403,
 * which left every domain "unknown" from the day this shipped (#1652).
 *
 * A failed lookup is logged with its status and becomes bucket "unknown". If
 * every lookup fails, nothing is written and the run fails.
 */
import { writeFileSync, readFileSync } from 'fs'
import { fileURLToPath, pathToFileURL } from 'url'
import { dirname, join } from 'path'

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url))
const CSV = join(SCRIPT_DIR, '..', 'docs', 'sites_list.csv')
const OUT = join(SCRIPT_DIR, '..', 'public', 'data', 'domain-expiry.json')

const BOOTSTRAP = 'https://data.iana.org/rdap/dns.json'

// Registries limit how fast one caller may ask, so each gets one request at a
// time with a pause between them. Different registries run side by side.
const DELAY_MS = 500
const TIMEOUT_MS = 15_000
const MAX_ATTEMPTS = 3
const MAX_RETRY_WAIT_S = 60

function bucketFor(daysRemaining) {
  if (daysRemaining === null) return 'unknown'
  if (daysRemaining < 0) return 'expired'
  if (daysRemaining <= 30) return 'expiring30'
  if (daysRemaining <= 60) return 'expiring60'
  if (daysRemaining <= 90) return 'expiring90'
  return 'ok'
}

/**
 * Parse apex domains from the sites CSV. Columns (0-indexed) are:
 * 0 = Section, 1 = Domain, 2 = Status, ... (see update-sites-data.mjs).
 */
function readDomains() {
  const text = readFileSync(CSV, 'utf8')
  const lines = text.split('\n').slice(1) // skip header
  const domains = new Set()
  for (const line of lines) {
    if (!line.trim()) continue
    // naive CSV split is fine: domain/status never contain commas
    const cols = line.split(',')
    let domain = (cols[1] || '').trim().toLowerCase()
    const status = (cols[2] || '').trim().toLowerCase()
    if (!domain) continue
    // Strip any scheme, path, query, or port so we have a registrable domain.
    domain = domain
      .replace(/^https?:\/\//, '')
      .split('/')[0]
      .split('?')[0]
      .split(':')[0]
    if (!domain) continue
    if (['expired', 'cancelled', 'terminated', 'fraud', 'transferred away'].includes(status))
      continue
    // apex only (two labels) — RDAP is for registrable domains, not subdomains
    if (domain.split('.').length !== 2) continue
    domains.add(domain)
  }
  return [...domains].sort()
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const unknown = (domain, registrar = '') => ({
  domain,
  expiresAt: null,
  daysRemaining: null,
  registrar,
  bucket: 'unknown',
})

const get = (url, accept) =>
  fetch(url, { headers: { Accept: accept }, signal: AbortSignal.timeout(TIMEOUT_MS) })

/** Map of TLD -> RDAP base URL, from the IANA bootstrap document. */
export function rdapServers(bootstrap) {
  const servers = new Map()
  for (const [tlds, urls] of bootstrap.services || []) {
    const base = urls.find((u) => u.startsWith('https://')) || urls[0]
    if (!base) continue
    for (const tld of tlds) servers.set(tld.toLowerCase(), base.replace(/\/?$/, '/'))
  }
  return servers
}

/** Turn one RDAP domain response into a feed row. */
export function parseRdap(domain, data, nowMs = Date.now()) {
  const event = (data.events || []).find((e) => e.eventAction === 'expiration')
  const entity = (data.entities || []).find((e) => (e.roles || []).includes('registrar'))
  const registrar = entity?.vcardArray?.[1]?.find((f) => f[0] === 'fn')?.[3] || ''
  const expires = new Date(event?.eventDate ?? NaN)
  if (Number.isNaN(expires.getTime())) return unknown(domain, registrar)
  const days = Math.round((expires.getTime() - nowMs) / 86_400_000)
  return {
    domain,
    expiresAt: expires.toISOString().slice(0, 10),
    daysRemaining: days,
    registrar,
    bucket: bucketFor(days),
  }
}

export async function lookup(domain, base, { wait = sleep } = {}) {
  if (!base) {
    console.warn(`RDAP failed for ${domain}: no RDAP server is listed for its ending`)
    return unknown(domain)
  }
  try {
    for (let attempt = 1; ; attempt++) {
      const res = await get(`${base}domain/${domain}`, 'application/rdap+json')
      if (res.ok) return parseRdap(domain, await res.json())
      if (res.status === 429 && attempt < MAX_ATTEMPTS) {
        const asked = Number(res.headers.get('retry-after')) || 5 * attempt
        await wait(Math.min(asked, MAX_RETRY_WAIT_S) * 1000)
        continue
      }
      console.warn(`RDAP failed for ${domain}: HTTP ${res.status} from ${base}`)
      return unknown(domain)
    }
  } catch (err) {
    console.warn(`RDAP failed for ${domain}: ${err.message}`)
    return unknown(domain)
  }
}

/** Look up every domain, one at a time per registry. */
export async function lookupAll(domains, servers, { wait = sleep } = {}) {
  const queues = new Map()
  for (const domain of domains) {
    const base = servers.get(domain.split('.').pop())
    queues.set(base, [...(queues.get(base) || []), domain])
  }
  const perRegistry = await Promise.all(
    [...queues].map(async ([base, queue]) => {
      const rows = []
      for (const domain of queue) {
        if (rows.length && base) await wait(DELAY_MS)
        rows.push(await lookup(domain, base, { wait }))
      }
      return rows
    })
  )
  return perRegistry.flat()
}

export async function main({ outPath = OUT, wait = sleep } = {}) {
  const domains = readDomains()
  const res = await get(BOOTSTRAP, 'application/json')
  if (!res.ok) throw new Error(`IANA RDAP bootstrap -> HTTP ${res.status}`)
  const results = await lookupAll(domains, rdapServers(await res.json()), { wait })
  if (results.length && results.every((r) => r.bucket === 'unknown')) {
    throw new Error(`All ${results.length} RDAP lookups failed; keeping the previous file.`)
  }

  results.sort((a, b) => {
    if (a.daysRemaining === null && b.daysRemaining === null)
      return a.domain.localeCompare(b.domain)
    if (a.daysRemaining === null) return 1
    if (b.daysRemaining === null) return -1
    return a.daysRemaining - b.daysRemaining || a.domain.localeCompare(b.domain)
  })

  const summary = {
    total: results.length,
    expired: 0,
    expiring30: 0,
    expiring60: 0,
    expiring90: 0,
    ok: 0,
    unknown: 0,
  }
  for (const r of results) summary[r.bucket]++

  const out = {
    generatedAt: new Date().toISOString(),
    seed: false,
    source: 'RDAP',
    summary,
    domains: results,
  }
  writeFileSync(outPath, JSON.stringify(out, null, 2) + '\n')
  console.log(`Wrote ${outPath} (${results.length} domains; ${summary.unknown} unknown)`)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error(err.message)
    process.exitCode = 1
  })
}
