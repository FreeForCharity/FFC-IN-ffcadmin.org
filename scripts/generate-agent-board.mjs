#!/usr/bin/env node
/**
 * Write the agent work board's data file (/agentic-os/board).
 *
 *   GITHUB_TOKEN=... node scripts/generate-agent-board.mjs <out.json> [previous.json]
 *
 * Reads public repositories only: every search carries `is:public`, and the
 * workflow's own GITHUB_TOKEN can't see private ones. It writes nothing to
 * GitHub. Unlike the other generators it fails loudly, so that a broken refresh
 * shows as a red run and the page goes on showing the last good reading's time.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { collectBoard } from './agent-board-lib.mjs'

const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN
const [out, previousPath] = process.argv.slice(2)
if (!out) throw new Error('Usage: generate-agent-board.mjs <out.json> [previous.json]')
if (!token) throw new Error('GITHUB_TOKEN is missing')

async function api(path) {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(`https://api.github.com/${path}`, {
      headers: {
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
        Authorization: `Bearer ${token}`,
      },
    })
    if (res.ok) return res.json()
    const limited =
      res.status === 429 || (res.status === 403 && /rate limit/i.test(await res.clone().text()))
    if (attempt > 3 || !(limited || res.status >= 500))
      throw Object.assign(new Error(`GitHub API ${path} -> ${res.status}`), {
        // A used-up limit must fail the run, not read as "no access to this repo".
        status: limited ? 429 : res.status,
      })
    const after = Number(res.headers.get('retry-after')) || 20 * attempt
    await new Promise((r) => setTimeout(r, Math.min(after, 60) * 1000))
  }
}

let previous = null
if (previousPath) {
  try {
    previous = JSON.parse(readFileSync(previousPath, 'utf8'))
  } catch {
    console.log('No earlier board to reuse; reading everything.')
  }
}

// Only people already named on the public volunteer roster are named here.
const roster = JSON.parse(
  readFileSync(new URL('../src/data/github-volunteers.json', import.meta.url), 'utf8')
)
const names = new Set(roster.volunteers.filter((v) => v.listed).map((v) => v.login))

// Search allows 30 requests a minute.
const { cards, ...rest } = await collectBoard({ api, previous, names, pause: 2100 })
// One card per line, so the file stays readable and diffs stay small.
const lines = cards.map((c) => JSON.stringify(c)).join(',\n')
writeFileSync(out, `${JSON.stringify(rest).slice(0, -1)},"cards":[\n${lines}\n]}\n`)
console.log(`Wrote ${cards.length} cards to ${out}`)
