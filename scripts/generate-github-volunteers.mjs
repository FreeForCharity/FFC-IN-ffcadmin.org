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
 *  - Whether someone is FFC-side, charity-side or an outside contributor, and
 *    whether they are named on the public page (`listed`), are human decisions:
 *    the script keeps both from the existing JSON. Anyone new comes in as
 *    'unplaced' and unlisted, and is never shown until a maintainer places them.
 *  - Only public repositories are searched, so private repo names never land
 *    on the public page.
 *  - The JSON is rebuilt from PR history each run, so an entry added by hand
 *    for someone with no PRs is dropped. Commit the result through a PR so a
 *    maintainer reviews every new name before it goes public.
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
  // A fixed order keeps pages stable while the script walks them.
  url.searchParams.set('sort', 'created')
  url.searchParams.set('order', 'asc')
  for (let attempt = 0; attempt < 8; attempt++) {
    const res = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
        'User-Agent': 'ffcadmin-volunteer-roster',
      },
    })
    if (res.ok) {
      const body = await res.json()
      if (body.incomplete_results) {
        // GitHub timed out part of the search; try again rather than undercount.
        await sleep(5000)
        continue
      }
      return body
    }
    const text = await res.text()
    // GitHub's secondary rate limit is a 403 that may carry no retry headers,
    // so the message is the only reliable sign of it.
    const rateLimited =
      res.status === 429 ||
      (res.status === 403 &&
        (res.headers.get('retry-after') ||
          res.headers.get('x-ratelimit-remaining') === '0' ||
          /rate limit/i.test(text)))
    if (rateLimited) {
      const reset = Number(res.headers.get('x-ratelimit-reset')) * 1000 - Date.now()
      const wait =
        Number(res.headers.get('retry-after')) * 1000 ||
        (res.headers.get('x-ratelimit-remaining') === '0' && reset > 0 ? reset + 1000 : 60000)
      await sleep(wait)
      continue
    }
    throw new Error(`GitHub search failed (${res.status}): ${text}`)
  }
  throw new Error('GitHub search kept hitting the rate limit or returning incomplete results')
}

const day = (d) => d.toISOString().slice(0, 10)

/** Search caps results at 1000, so split the created-date window until each fits. */
async function collect(from, to, items) {
  // items is a Map keyed by PR id, so a PR seen twice is counted once.
  const q = `org:${ORG} is:pr is:public created:${day(from)}..${day(to)}`
  const first = await search(q, 1)
  if (first.total_count > 1000 && to - from > 86400000) {
    const mid = new Date(from.getTime() + Math.floor((to - from) / 2 / 86400000) * 86400000)
    await collect(from, mid, items)
    await collect(new Date(mid.getTime() + 86400000), to, items)
    return
  }
  if (first.total_count > 1000) {
    console.warn(
      `Warning: ${day(from)} has ${first.total_count} PRs; only the first 1000 are counted.`
    )
  }
  const add = (list) => list.forEach((pr) => items.set(pr.id, pr))
  add(first.items)
  const pages = Math.ceil(Math.min(first.total_count, 1000) / 100)
  for (let p = 2; p <= pages; p++) add((await search(q, p)).items)
}

const isBot = (u) => !u || u.type === 'Bot' || u.login.endsWith('[bot]')

const existing = fs.existsSync(outFile) ? JSON.parse(fs.readFileSync(outFile, 'utf8')) : null
const previous = new Map((existing?.volunteers ?? []).map((v) => [v.login, v]))

const found = new Map()
await collect(new Date(START), new Date(), found)
const items = [...found.values()]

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
  .map(([login, p]) => {
    const dates = [...p.dates].sort()
    const before = previous.get(login)
    return {
      login,
      side: before?.side ?? 'unplaced',
      // New accounts stay off the public page until a maintainer lists them.
      listed: before?.listed ?? false,
      prs: p.prs,
      merged: p.merged,
      agentPrs: p.agentPrs,
      repos: [...p.repos.entries()].sort((a, b) => b[1] - a[1]).map(([r]) => r),
      firstPr: dates[0],
      lastPr: dates[dates.length - 1],
    }
  })
  .sort((a, b) => b.prs + b.agentPrs - (a.prs + a.agentPrs) || a.login.localeCompare(b.login))

fs.writeFileSync(
  outFile,
  JSON.stringify({ generatedAt: day(new Date()), volunteers }, null, 2) + '\n'
)
console.log(`Wrote ${volunteers.length} accounts from ${items.length} PRs to ${outFile}`)
const unplaced = volunteers.filter((v) => v.side === 'unplaced').map((v) => v.login)
if (unplaced.length) {
  console.log(`New accounts to review (set side and listed by hand): ${unplaced.join(', ')}`)
}
