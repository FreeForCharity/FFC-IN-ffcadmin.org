// Turns public GitHub issues and pull requests into the agent work board
// (/agentic-os/board). Pure logic plus one collector that takes its GitHub
// client as an argument, so tests need no network.
//
// A card is one task: an issue, a pull request, or an issue with the pull
// request that works on it. Its stage is worked out from GitHub, never stored:
//
//   ready    an open issue an agent may take
//   claimed  someone said they are taking it, and there is no pull request yet
//   working  a draft pull request is open
//   review   the pull request is waiting for a person to approve it
//   done     merged, or the issue was closed as completed
//
// Everything on a card links back to GitHub, which stays the only record.

export const ORG = 'FreeForCharity'
export const STAGES = ['ready', 'claimed', 'working', 'review', 'done']

const HOUR = 3600e3
const DAY = 24 * HOUR
/** Finished cards stay on the board this long. */
export const DONE_WINDOW_H = 72
/** An open pull request with no activity for this long is counted, not shown. */
export const QUIET_DAYS = 14
/** Same 48 hours as the claim rule in FFC-IN-Bring-Your-Own-Agent/AGENTS.md. */
export const CLAIM_HOURS = 48
export const REVIEW_SLOW_DAYS = 3

const READY_LABELS = ['agent-welcome', 'agent-ready', 'good first issue']
const BRAIN_REPO = 'FFC-IN-Bring-Your-Own-Agent'

// GitHub records which app acted on someone's behalf. That is how agents that
// share one login can still be told apart.
const APPS = {
  claude: 'Claude',
  'chatgpt-codex-connector': 'ChatGPT',
  'meta-muse-ai': 'Muse',
  'copilot-swe-agent': 'Copilot',
  'google-labs-jules': 'Jules',
}
const CLAIM_NAMES = [
  [/claude/i, 'Claude'],
  [/chatgpt|dottie|codex/i, 'ChatGPT'],
  [/muse/i, 'Muse'],
  [/grok/i, 'Grokbot'],
  [/gemini/i, 'Gemini'],
  [/copilot/i, 'Copilot'],
]

// Machine-made upkeep. It is counted in `leftOut`, never drawn.
const UPKEEP = /^(chore|feat|fix|ci)\((data|sites-list|deps|deps-dev)\)|^chore: update dependabot/i

export const repoOf = (item) => item.repository_url.split('/').pop()

/** "FFC-EX-slopestohope.org" -> "slopestohope.org" */
export function placeName(repo) {
  if (repo === 'FFC-Cloudflare-Automation') return 'Automation hub'
  if (repo === BRAIN_REPO) return 'Bring Your Own Agent'
  return repo.replace(/^FFC-(EX|IN)-/, '').replace(/_/g, ' ')
}

/** Drops "feat(602): " so a card reads as a sentence. */
export function plainTitle(title) {
  const t = String(title ?? '')
    .replace(/^\w+(\([^)]*\))?!?:\s+/, '')
    .trim()
  if (!t) return String(title ?? '')
  // Leave names of code alone: "guard_bash rule 2" keeps its small g.
  return /^[a-z]+(\s|$|[,:'’-])/.test(t) ? t[0].toUpperCase() + t.slice(1) : t
}

export const isUpkeep = (item) => UPKEEP.test(item.title ?? '')

export function agentFromClaim(body) {
  const m = /^\s*CLAIM:\s*(.+)$/m.exec(body ?? '')
  if (!m) return null
  return CLAIM_NAMES.find(([re]) => re.test(m[1]))?.[1] ?? null
}

/** Who did it, and how we know. `null` means GitHub doesn't say. */
export function agentOf(item) {
  const slug = item.performed_via_github_app?.slug
  if (APPS[slug]) return { agent: APPS[slug], how: 'app' }
  if (/generated (with|by) \[?claude code|claude\.ai\/code\/session/i.test(item.body ?? ''))
    return { agent: 'Claude', how: 'signature' }
  return { agent: null, how: null }
}

const CLOSES =
  /\b(?:close[sd]?|fix(?:e[sd])?|resolve[sd]?|refs?)\b[:\s]+(?:https:\/\/github\.com\/)?(?:([\w.-]+\/[\w.-]+)(?:#|\/issues\/)|#)(\d+)/gi

/** Issues a pull request says it works on, as "repo#number", code spans ignored. */
export function linkedIssues(body, repo) {
  const text = String(body ?? '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`\n]*`/g, ' ')
  const out = new Set()
  for (const m of text.matchAll(CLOSES)) {
    const [owner, name] = m[1] ? m[1].split('/') : [ORG, repo]
    if (owner.toLowerCase() === ORG.toLowerCase()) out.add(`${name.toLowerCase()}#${m[2]}`)
  }
  return [...out]
}

const keyOf = (item) => `${repoOf(item).toLowerCase()}#${item.number}`
const labelsOf = (item) => (item.labels ?? []).map((l) => (typeof l === 'string' ? l : l.name))
const iso = (ms) => new Date(ms).toISOString()

/** Every stage a pull request has been in, oldest first. */
export function pullMoves(pr, timeline) {
  const merged = pr.pull_request?.merged_at ?? null
  const flips = (timeline ?? []).filter((e) =>
    ['ready_for_review', 'convert_to_draft'].includes(e.event)
  )
  const startedDraft = flips.length ? flips[0].event === 'ready_for_review' : !!pr.draft
  const moves = [{ stage: startedDraft ? 'working' : 'review', at: pr.created_at }]
  for (const e of flips)
    moves.push({ stage: e.event === 'ready_for_review' ? 'review' : 'working', at: e.created_at })
  if (merged) moves.push({ stage: 'done', at: merged })
  return moves
}

/**
 * The claim on an issue: the newest CLAIM that no RELEASE came after, else the
 * `claimed` label. A CLAIM older than 48 hours is still returned, as expired.
 */
export function claimOf(issue, timeline, now) {
  let claim = null
  let labelAt = null
  let stuck = null
  for (const e of timeline ?? []) {
    if (e.event === 'commented') {
      const body = e.body ?? ''
      if (/^\s*CLAIM:/m.test(body)) {
        // First live claim wins; a later one counts only once that has expired.
        if (!claim || Date.parse(e.created_at) - claim.last > CLAIM_HOURS * HOUR)
          claim = {
            at: e.created_at,
            last: Date.parse(e.created_at),
            by: e.user?.login ?? e.actor?.login ?? null,
            agent: agentFromClaim(body) ?? agentOf(e).agent,
          }
      } else if (/^\s*CONTINUE:/m.test(body) && claim) claim.last = Date.parse(e.created_at)
      else if (/^\s*STUCK:/m.test(body)) stuck = e.created_at
      else if (/^\s*RELEASE\b/m.test(body) || /Claim released/.test(body)) {
        claim = null
        stuck = null
      }
    }
    if (e.event === 'labeled' && e.label?.name === 'claimed') labelAt = e.created_at
    if (e.event === 'unlabeled' && e.label?.name === 'claimed') labelAt = null
  }
  if (claim)
    return { ...claim, stuck, how: 'claim', expired: now - claim.last > CLAIM_HOURS * HOUR }
  if (labelsOf(issue).includes('claimed')) {
    const at = labelAt ?? null
    return {
      at,
      by: null,
      agent: null,
      stuck,
      how: 'label',
      expired: at ? now - Date.parse(at) > CLAIM_HOURS * HOUR : false,
    }
  }
  return null
}

/** One plain reason a card needs a person, or null. */
export function attentionFor(card, { labels, title, claim, now }) {
  const since = now - Date.parse(card.since)
  if (card.stage === 'done') return null
  if (claim?.stuck) return { kind: 'stuck', text: 'The agent asked for help' }
  if (labels.some((l) => l.startsWith('needs:')))
    return { kind: 'person', text: 'Waiting for an answer' }
  if (labels.includes('at-the-pc')) return { kind: 'person', text: 'Needs a person at a computer' }
  if (/\bhold\b|\(held\b/i.test(title)) return { kind: 'hold', text: 'On hold, says its title' }
  if (card.checks === 'failing') return { kind: 'checks', text: 'A check is failing' }
  if (card.stage === 'claimed' && claim?.expired)
    return { kind: 'claim', text: 'Claimed over 48 hours ago, no pull request' }
  if (card.stage === 'review' && since > REVIEW_SLOW_DAYS * DAY)
    return { kind: 'review', text: 'Waiting for approval' }
  if (card.stage === 'working' && since > REVIEW_SLOW_DAYS * DAY)
    return { kind: 'draft', text: 'Still a draft' }
  return null
}

/**
 * Build the board.
 * `timelines` maps "repo#n" to that item's GitHub timeline.
 * `known` maps "repo#n" to a finished card from the last run, to reuse its dates.
 * `names` is the set of GitHub names that may be shown. Leave it out to show all.
 */
export function buildBoard({
  issues,
  pulls,
  timelines = {},
  checks = {},
  known = new Map(),
  names = null,
  leftOut = {},
  now,
}) {
  const cards = new Map()
  const issueByKey = new Map(issues.map((i) => [keyOf(i), i]))
  const cutoff = now - DONE_WINDOW_H * HOUR

  const base = (item) => ({
    id: keyOf(item),
    repo: repoOf(item),
    place: placeName(repoOf(item)),
    number: item.number,
    title: plainTitle(item.title),
    url: item.html_url,
  })

  for (const issue of issues) {
    const key = keyOf(issue)
    const labels = labelsOf(issue)
    const claim = issue.state === 'open' ? claimOf(issue, timelines[key], now) : null
    const moves = [{ stage: 'ready', at: issue.created_at }]
    if (claim?.at) moves.push({ stage: 'claimed', at: claim.at })
    if (issue.state === 'closed') moves.push({ stage: 'done', at: issue.closed_at })
    const by = agentOf(issue)
    const closer = (timelines[key] ?? []).filter((e) => e.event === 'closed').at(-1)
    const closedBy = issue.state === 'closed' && closer ? agentOf(closer) : {}
    cards.set(key, {
      ...base(issue),
      stage: issue.state === 'closed' ? 'done' : claim ? 'claimed' : 'ready',
      since: null,
      moves,
      agent: claim?.agent ?? closedBy.agent ?? null,
      agentHow: claim?.agent ? 'claim' : (closedBy.how ?? null),
      person: claim?.by ?? closer?.actor?.login ?? null,
      timed: !!timelines[key],
      queuedBy: by.agent,
      // The rules let a volunteer's agent take only these. `good first issue` is
      // also used on live sites, where volunteers' agents don't work yet.
      forVolunteers: labels.includes('agent-welcome'),
      adminOnly: labels.includes('admin-only'),
      pulls: [],
      _claim: claim,
      _labels: labels,
      _rawTitle: issue.title,
    })
  }

  const rank = (pr) => (pr.state === 'open' ? (pr.draft ? 1 : 2) : 0)
  for (const pr of [...pulls].sort((a, b) => rank(a) - rank(b))) {
    const key = keyOf(pr)
    const who = agentOf(pr)
    const moves = known.get(key)?.moves ?? pullMoves(pr, timelines[key])
    const stage = moves.at(-1).stage
    const mine = {
      stage,
      agent: who.agent,
      agentHow: who.how,
      person: pr.user?.login ?? null,
      checks: checks[key] ?? null,
      // Without a timeline the only date we have is when it was opened.
      timed: !!timelines[key] || known.has(key),
    }
    const pull = { number: pr.number, url: pr.html_url, stage }
    // Only an open issue on the board absorbs its open pull request. A merged
    // pull request that did one part of a bigger issue stays its own card.
    const home =
      stage !== 'done' &&
      linkedIssues(pr.body, repoOf(pr))
        .map((k) => cards.get(k))
        .find((c) => c && c.stage !== 'done' && issueByKey.has(c.id))
    if (home) {
      const first = home.moves.filter((m) => m.at < pr.created_at && m.stage !== 'done')
      Object.assign(home, mine, {
        moves: [...first, ...moves],
        pulls: [...home.pulls, pull],
        url: pr.html_url,
        issueUrl: issueByKey.get(home.id).html_url,
      })
      home._rawTitle += ` ${pr.title}`
    } else {
      cards.set(key, {
        ...base(pr),
        ...mine,
        moves,
        since: null,
        queuedBy: null,
        forVolunteers: false,
        adminOnly: false,
        pulls: [pull],
        _claim: null,
        _labels: labelsOf(pr),
        _rawTitle: pr.title,
      })
    }
  }

  const list = []
  for (const card of cards.values()) {
    card.since = card.moves.at(-1).at
    if (card.stage === 'done' && Date.parse(card.since) < cutoff) continue
    card.attention = attentionFor(card, {
      labels: card._labels,
      title: card._rawTitle,
      claim: card._claim,
      now,
    })
    if (names && !names.has(card.person)) card.person = null
    for (const k of Object.keys(card))
      if (k.startsWith('_') || card[k] == null || card[k] === false) delete card[k]
    if (!card.pulls.length) delete card.pulls
    list.push(card)
  }
  list.sort((a, b) => (a.since < b.since ? 1 : -1))

  return {
    generated_at: iso(now),
    org: ORG,
    done_window_hours: DONE_WINDOW_H,
    quiet_days: QUIET_DAYS,
    claim_hours: CLAIM_HOURS,
    left_out: leftOut,
    cards: list,
  }
}

async function pool(items, size, fn) {
  const queue = [...items]
  await Promise.all(
    Array.from({ length: size }, async () => {
      while (queue.length) await fn(queue.shift())
    })
  )
}

/**
 * Read GitHub and build the board.
 * `api(path)` returns parsed JSON, or throws an error carrying `status`.
 * `scope` is the search qualifier that decides what may appear at all.
 * `previous` is the last board, so a finished card is looked up only once.
 */
export async function collectBoard({
  api,
  now = Date.now(),
  scope = 'is:public',
  pause = 0,
  previous = null,
  names = null,
  tasksIn = `repo:${ORG}/${BRAIN_REPO}`,
}) {
  const day = (ms) => iso(ms).slice(0, 19) + 'Z'
  const wait = () => new Promise((r) => setTimeout(r, pause))
  const search = async (q, pages = 10, where = `org:${ORG}`) => {
    const items = []
    let total = 0
    for (let page = 1; page <= pages; page++) {
      const query = encodeURIComponent(`${where} ${scope} ${q}`)
      const res = await api(`search/issues?q=${query}&per_page=100&page=${page}&sort=updated`)
      total = res.total_count
      items.push(...res.items)
      await wait()
      if (res.items.length < 100) break
    }
    return { total, items }
  }
  const people = '-author:app/dependabot -author:app/github-actions'
  const quietFrom = day(now - QUIET_DAYS * DAY)
  const doneFrom = day(now - DONE_WINDOW_H * HOUR)

  const open = await search(`is:pr is:open ${people} updated:>=${quietFrom}`)
  const quiet = await search(`is:pr is:open ${people} updated:<${quietFrom}`, 1)
  const merged = await search(`is:pr is:merged merged:>=${doneFrom} ${people}`)
  const bots = await search(`is:pr is:open author:app/dependabot`, 1)
  const botMerged = await search(`is:pr is:merged merged:>=${doneFrom} author:app/dependabot`, 1)
  const dataMerged = await search(
    `is:pr is:merged merged:>=${doneFrom} author:app/github-actions`,
    1
  )
  const ready = await search(
    `is:issue is:open label:${READY_LABELS.map((l) => (/\s/.test(l) ? `"${l}"` : l)).join(',')},claimed`
  )
  const closed = await search(`is:issue reason:completed closed:>=${doneFrom} ${people}`)
  // Every open issue in the task brain is a task, labeled or not.
  const { items: extra } = await search('is:issue is:open', 10, tasksIn)

  const pulls = [...open.items, ...merged.items].filter((p) => !isUpkeep(p))
  const byKey = new Map(
    [...ready.items, ...closed.items, ...extra]
      .filter((i) => !/^(🚨|Post-deploy smoke)/u.test(i.title))
      .map((i) => [keyOf(i), i])
  )
  const issues = [...byKey.values()]

  // Timelines say when a card entered its stage and who claimed it.
  const timelines = {}
  const checks = {}
  const blocked = new Set()
  const known = new Map(
    (previous?.cards ?? []).filter((c) => c.stage === 'done' && c.timed).map((c) => [c.id, c])
  )
  const wanted = [
    ...pulls.filter((p) => p.state === 'open' || !known.has(keyOf(p))),
    ...issues.filter(
      (i) => labelsOf(i).includes('claimed') || i.comments > 0 || i.state === 'closed'
    ),
  ]
  await pool(wanted, 8, async (item) => {
    const repo = repoOf(item)
    if (blocked.has(repo)) return
    try {
      const events = []
      for (let page = 1; page <= 3; page++) {
        const rows = await api(
          `repos/${ORG}/${repo}/issues/${item.number}/timeline?per_page=100&page=${page}`
        )
        events.push(...rows)
        if (rows.length < 100) break
      }
      timelines[keyOf(item)] = events
      if (item.pull_request && item.state === 'open') {
        const sha = events.filter((e) => e.event === 'committed').at(-1)?.sha
        if (sha) {
          const runs = await api(`repos/${ORG}/${repo}/commits/${sha}/check-runs?per_page=100`)
          const bad = runs.check_runs.some((r) => ['failure', 'timed_out'].includes(r.conclusion))
          const busy = runs.check_runs.some((r) => r.status !== 'completed')
          checks[keyOf(item)] = !runs.total_count
            ? null
            : bad
              ? 'failing'
              : busy
                ? 'running'
                : 'passing'
        }
      }
    } catch (error) {
      if (![403, 404].includes(error.status)) throw error
      blocked.add(repo)
    }
  })

  return buildBoard({
    issues,
    pulls,
    timelines,
    checks,
    known,
    names,
    now,
    leftOut: {
      dependency_updates_open: bots.total,
      quiet_pull_requests: quiet.total,
      upkeep_merged: botMerged.total + dataMerged.total + merged.items.filter(isUpkeep).length,
    },
  })
}
