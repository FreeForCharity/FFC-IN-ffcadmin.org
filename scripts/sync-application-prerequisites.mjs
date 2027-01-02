#!/usr/bin/env node
/**
 * Sync src/data/application-prerequisites.json from freeforcharity.org.
 *
 * freeforcharity.org is the source of truth for what the charity application
 * asks for (FFC-IN-freeforcharity.org src/data/application-prerequisites.ts),
 * and publishes it at /data/application-prerequisites.json. This script copies
 * that public feed into the committed snapshot that /charity-prerequisites/
 * reads at build time, so both sites list the same items.
 *
 * Public data only; no token needed. If the feed can't be fetched or fails
 * validation, the committed snapshot is left untouched and the script exits 0.
 */
import { readFileSync, writeFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const FEED_URL = 'https://freeforcharity.org/data/application-prerequisites.json'
const OUT = join(
  dirname(fileURLToPath(import.meta.url)),
  '..',
  'src',
  'data',
  'application-prerequisites.json'
)
const REQUIREMENTS = new Set(['required', 'optional', 'not-asked'])

export function validateFeed(feed) {
  if (!feed || feed.version !== 1 || !Array.isArray(feed.items) || feed.items.length === 0) {
    return 'feed is missing version 1 or items'
  }
  for (const item of feed.items) {
    if (!item.key || !item.label || !Array.isArray(item.guides)) return `bad item ${item.key}`
    for (const track of ['501c3', 'pre501c3']) {
      if (!REQUIREMENTS.has(item[track]?.requirement))
        return `bad ${track} requirement on ${item.key}`
    }
  }
  return null
}

async function main() {
  let feed
  try {
    const res = await fetch(FEED_URL, { headers: { 'User-Agent': 'ffcadmin-prerequisites-sync' } })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    feed = await res.json()
  } catch (err) {
    console.warn(`Could not fetch ${FEED_URL}: ${err.message}. Keeping the committed snapshot.`)
    return
  }
  const problem = validateFeed(feed)
  if (problem) {
    console.warn(`Feed failed validation (${problem}). Keeping the committed snapshot.`)
    return
  }
  const next = JSON.stringify(feed, null, 2) + '\n'
  const current = readFileSync(OUT, 'utf8')
  if (next === current) {
    console.log('Application prerequisites snapshot is already current.')
    return
  }
  writeFileSync(OUT, next)
  console.log(`Updated ${OUT} (${feed.items.length} items).`)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.warn(`Sync failed: ${err.message}. Keeping the committed snapshot.`)
  })
}
