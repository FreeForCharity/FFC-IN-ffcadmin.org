/**
 * Refreshes src/data/github-volunteers.json: every GitHub account that has
 * opened a pull request in a public FreeForCharity repository, with counts,
 * dates and repositories, for the /volunteer-roster page.
 *
 * Usage (needs a token that can use the GitHub search API):
 *   GITHUB_TOKEN=$(gh auth token) node scripts/generate-github-volunteers.mjs
 *
 * How people are counted:
 *  - A PR counts for its author. Pull requests opened by the Copilot coding
 *    agent count for the people it was assigned to (the human who asked).
 *  - Bots, and accounts in EXCLUDED_LOGINS, are left out.
 *  - Whether someone is FFC-side, charity-side or an outside contributor is a
 *    human decision: the script keeps each person's existing `side` and marks
 *    anyone new as 'unplaced' so a maintainer can place them in the JSON.
 *  - Only public repositories are searched, so private repo names never land
 *    on the public page.
 */
import fs from 'fs'
import path from 'path'

const ORG = 'FreeForCharity'
const EXCLUDED_LOGINS = new Set(['clarkemoyer', 'Copilot'])
const START = '2013-01-01'
const outFile = path.join(process.cwd(), 'src', 'data', 'github-volunteers.json')

const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN
if (!token) {
  console.error('Set GITHUB_TOKEN (for example: GITHUB_TOKEN=$(gh auth token)).')
  process.exit(1)
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function search(q, page) {
  const url = new URL('https://api.github.com/search/issues')
  url.searchParams.set('q', q)
  url.searchParams.set('per_page', '100')
  url.searchParams.set('page', String(page))
  for (let attempt = 0; attempt < 6; attempt++) {
    const res = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
        'User-Agent': 'ffcadmin-volunteer-roster',
      },
    })
    if (res.ok) return res.json()
    if (res.status === 403 || res.status === 429) {
      await sleep(20000)
      continue
    }
    throw new Error(`GitHub search failed (${res.status}): ${await res.text()}`)
  }
  throw new Error('GitHub search kept hitting the rate limit')
}

const day = (d) => d.toISOString().slice(0, 10)

/** Search caps results at 1000, so split the created-date window until each fits. */
async function collect(from, to, items) {
  const q = `org:${ORG} is:pr is:public created:${day(from)}..${day(to)}`
  const first = await search(q, 1)
  if (first.total_count > 1000 && to - from > 86400000) {
    const mid = new Date(from.getTime() + Math.floor((to - from) / 2 / 86400000) * 86400000)
    await collect(from, mid, items)
    await collect(new Date(mid.getTime() + 86400000), to, items)
    return
  }
  items.push(...first.items)
  const pages = Math.ceil(Math.min(first.total_count, 1000) / 100)
  for (let p = 2; p <= pages; p++) items.push(...(await search(q, p)).items)
}

const isBot = (u) => !u || u.type === 'Bot' || u.login.endsWith('[bot]')

const existing = fs.existsSync(outFile) ? JSON.parse(fs.readFileSync(outFile, 'utf8')) : null
const sideOf = new Map((existing?.volunteers ?? []).map((v) => [v.login, v.side]))

const items = []
await collect(new Date(START), new Date(), items)

const people = new Map()
for (const pr of items) {
  const repo = pr.repository_url.split('/').pop()
  const viaAgent = pr.user?.login === 'Copilot'
  const logins = viaAgent
    ? (pr.assignees ?? []).filter((a) => !isBot(a)).map((a) => a.login)
    : isBot(pr.user)
      ? []
      : [pr.user.login]
  for (const login of logins) {
    if (EXCLUDED_LOGINS.has(login)) continue
    const p = people.get(login) ?? { prs: 0, agentPrs: 0, merged: 0, repos: new Map(), dates: [] }
    if (viaAgent) p.agentPrs++
    else p.prs++
    if (pr.pull_request?.merged_at) p.merged++
    p.repos.set(repo, (p.repos.get(repo) ?? 0) + 1)
    p.dates.push(pr.created_at.slice(0, 7))
    people.set(login, p)
  }
}

const volunteers = [...people.entries()]
  .map(([login, p]) => ({
    login,
    side: sideOf.get(login) ?? 'unplaced',
    prs: p.prs,
    merged: p.merged,
    agentPrs: p.agentPrs,
    repos: [...p.repos.entries()].sort((a, b) => b[1] - a[1]).map(([r]) => r),
    firstPr: p.dates.sort()[0],
    lastPr: p.dates[p.dates.length - 1],
  }))
  .sort((a, b) => b.prs + b.agentPrs - (a.prs + a.agentPrs) || a.login.localeCompare(b.login))

fs.writeFileSync(
  outFile,
  JSON.stringify({ generatedAt: day(new Date()), volunteers }, null, 2) + '\n'
)
console.log(`Wrote ${volunteers.length} accounts from ${items.length} PRs to ${outFile}`)
const unplaced = volunteers.filter((v) => v.side === 'unplaced').map((v) => v.login)
if (unplaced.length) console.log(`Unplaced (set their side by hand): ${unplaced.join(', ')}`)
