/**
 * Agent work board: the rules that turn GitHub into cards, and the page that
 * draws them. No network: the collector takes its GitHub client as an argument.
 */
import { fireEvent, render, screen, within } from '@testing-library/react'
import AgentBoard from '@/app/agentic-os/board/AgentBoard'
import { columnsAt, isBoard, safeUrl } from '@/lib/agentBoard'

const NOW = Date.parse('2026-12-29T12:00:00Z')
const ago = (hours) => new Date(NOW - hours * 3_600_000).toISOString()
const repo = (name) => `https://api.github.com/repos/FreeForCharity/${name}`

const issue = (over = {}) => ({
  number: 7,
  title: 'Fix the menu',
  state: 'open',
  html_url: 'https://github.com/FreeForCharity/FFC-EX-example.org/issues/7',
  repository_url: repo('FFC-EX-example.org'),
  created_at: ago(100),
  labels: [{ name: 'agent-welcome' }],
  user: { login: 'clarkemoyer' },
  comments: 0,
  ...over,
})
const pull = (over = {}) => ({
  ...issue(),
  number: 9,
  title: 'fix(menu): close it on escape',
  html_url: 'https://github.com/FreeForCharity/FFC-EX-example.org/pull/9',
  created_at: ago(5),
  labels: [],
  draft: true,
  body: '',
  pull_request: { merged_at: null },
  performed_via_github_app: { slug: 'claude' },
  ...over,
})
const comment = (hours, body, over = {}) => ({
  event: 'commented',
  created_at: ago(hours),
  body,
  user: { login: 'volunteer1' },
  ...over,
})

let lib
beforeAll(async () => {
  lib = await import('../scripts/agent-board-lib.mjs')
})
const build = (over) => lib.buildBoard({ issues: [], pulls: [], now: NOW, ...over })

describe('stages', () => {
  it('shows an unclaimed task as ready and marks it for volunteers', () => {
    const [card] = build({ issues: [issue()] }).cards
    expect(card).toMatchObject({ stage: 'ready', place: 'example.org', forVolunteers: true })
  })

  it('offers volunteers only tasks labeled agent-welcome', () => {
    const live = issue({ number: 8, labels: [{ name: 'good first issue' }] })
    const [card] = build({ issues: [live] }).cards
    expect(card.stage).toBe('ready')
    expect(card.forVolunteers).toBeUndefined()
  })

  it('moves a task to claimed and reads the agent from the claim', () => {
    const timelines = {
      'ffc-ex-example.org#7': [comment(3, 'CLAIM: volunteer1 with ChatGPT, 2026-12-29 09:00')],
    }
    const [card] = build({ issues: [issue()], timelines }).cards
    expect(card).toMatchObject({ stage: 'claimed', agent: 'ChatGPT', since: ago(3) })
    expect(card.attention).toBeUndefined()
  })

  it('flags a claim that is over 48 hours old', () => {
    const timelines = { 'ffc-ex-example.org#7': [comment(60, 'CLAIM: volunteer1 with Claude')] }
    expect(build({ issues: [issue()], timelines }).cards[0].attention.kind).toBe('claim')
  })

  it('keeps the first live claim, and frees the task on release', () => {
    const first = comment(5, 'CLAIM: volunteer1 with Muse')
    const second = comment(4, 'CLAIM: volunteer2 with Claude')
    const key = 'ffc-ex-example.org#7'
    expect(build({ issues: [issue()], timelines: { [key]: [first, second] } }).cards[0].agent).toBe(
      'Muse'
    )
    const freed = [first, comment(2, 'RELEASE\nTried: one thing')]
    expect(build({ issues: [issue()], timelines: { [key]: freed } }).cards[0].stage).toBe('ready')
  })

  it('joins an issue and the pull request that works on it into one card', () => {
    const { cards } = build({ issues: [issue()], pulls: [pull({ body: 'Fixes #7' })] })
    expect(cards).toHaveLength(1)
    expect(cards[0]).toMatchObject({ stage: 'working', agent: 'Claude', number: 7 })
    expect(cards[0].moves.map((m) => m.stage)).toEqual(['ready', 'working'])
  })

  it('does not join on a number inside code', () => {
    expect(lib.linkedIssues('Write `Fixes #7` in the body', 'FFC-EX-example.org')).toEqual([])
  })

  it('follows a pull request from draft to review to merged', () => {
    const merged = pull({ draft: false, state: 'closed', pull_request: { merged_at: ago(1) } })
    const timelines = {
      'ffc-ex-example.org#9': [{ event: 'ready_for_review', created_at: ago(2) }],
    }
    const [card] = build({ pulls: [merged], timelines }).cards
    expect(card.moves).toEqual([
      { stage: 'working', at: ago(5) },
      { stage: 'review', at: ago(2) },
      { stage: 'done', at: ago(1) },
    ])
  })

  it('drops a finished card after 72 hours', () => {
    const merged = pull({ created_at: ago(90), pull_request: { merged_at: ago(80) } })
    expect(build({ pulls: [merged] }).cards).toHaveLength(0)
  })
})

describe('who has it', () => {
  it('never guesses an agent', () => {
    const [card] = build({ pulls: [pull({ performed_via_github_app: null })] }).cards
    expect(card.agent).toBeUndefined()
  })

  it('names only people on the public roster', () => {
    const pulls = [pull({ user: { login: 'new-person' } })]
    expect(build({ pulls, names: new Set(['listed-person']) }).cards[0].person).toBeUndefined()
    expect(build({ pulls, names: new Set(['new-person']) }).cards[0].person).toBe('new-person')
  })
})

describe('collecting', () => {
  it('asks for public repositories only and leaves out upkeep', async () => {
    const queries = []
    const api = async (path) => {
      if (!path.startsWith('search/')) return []
      const q = decodeURIComponent(path)
      queries.push(q)
      const items = q.includes('is:pr is:open -author')
        ? [pull(), pull({ number: 10, title: 'chore(data): daily data sync' })]
        : []
      return { total_count: items.length, items }
    }
    const board = await lib.collectBoard({ api, now: NOW })
    expect(queries.length).toBeGreaterThan(5)
    for (const q of queries) expect(q).toContain('is:public')
    expect(board.cards.map((c) => c.number)).toEqual([9])
  })

  it('stops on an API failure instead of publishing a half-read board', async () => {
    const api = async () => {
      throw Object.assign(new Error('limit'), { status: 429 })
    }
    await expect(lib.collectBoard({ api, now: NOW })).rejects.toThrow('limit')
  })
})

describe('the page', () => {
  const board = () => ({
    ...build({
      issues: [issue()],
      pulls: [pull(), pull({ number: 11, title: 'Add a page', draft: false })],
      leftOut: { dependency_updates_open: 2193, quiet_pull_requests: 224, upkeep_merged: 31 },
    }),
    generated_at: new Date().toISOString(),
  })

  afterEach(() => {
    delete global.fetch
  })

  it('draws the tasks and filters to those for volunteers', async () => {
    global.fetch = jest.fn(async () => ({ ok: true, json: async () => board() }))
    render(<AgentBoard liveUrl="/live.json" fallbackUrl="/fallback.json" />)
    const working = await screen.findByRole('region', { name: 'Working' })
    expect(within(working).getByRole('link', { name: /Close it on escape/ })).toHaveAttribute(
      'href',
      'https://github.com/FreeForCharity/FFC-EX-example.org/pull/9'
    )
    fireEvent.click(screen.getByRole('button', { name: 'Good for volunteers' }))
    expect(within(working).queryByRole('link')).toBeNull()
    const ready = screen.getByRole('region', { name: 'Ready' })
    expect(within(ready).getByRole('link', { name: /Fix the menu/ })).toBeInTheDocument()
  })

  it('uses the committed copy when the live file fails, and says when both do', async () => {
    global.fetch = jest.fn(async (url) =>
      url === '/live.json' ? { ok: false } : { ok: true, json: async () => board() }
    )
    const { unmount } = render(<AgentBoard liveUrl="/live.json" fallbackUrl="/fallback.json" />)
    expect(await screen.findByRole('region', { name: 'Ready' })).toBeInTheDocument()
    unmount()
    global.fetch = jest.fn(async () => ({ ok: false }))
    render(<AgentBoard liveUrl="/live.json" fallbackUrl="/fallback.json" />)
    expect(await screen.findByText(/The board didn’t load/)).toBeInTheDocument()
  })

  it('shows the exact UTC source timestamp and hourly cadence', async () => {
    const snapshot = { ...board(), generated_at: '2026-12-29T12:11:00.000Z' }
    global.fetch = jest.fn(async () => ({ ok: true, json: async () => snapshot }))
    render(<AgentBoard liveUrl="/live.json" fallbackUrl="/fallback.json" />)
    expect(await screen.findByText('2026-12-29 12:11:00 UTC')).toHaveAttribute(
      'datetime',
      snapshot.generated_at
    )
    expect(screen.getByText(/Scheduled hourly/)).toBeInTheDocument()
  })

  it('loads immediately when an initially hidden page becomes visible', async () => {
    const hidden = jest.spyOn(document, 'hidden', 'get').mockReturnValue(true)
    try {
      global.fetch = jest.fn(async () => ({ ok: true, json: async () => board() }))
      render(<AgentBoard liveUrl="/live.json" fallbackUrl="/fallback.json" />)
      expect(global.fetch).not.toHaveBeenCalled()
      hidden.mockReturnValue(false)
      fireEvent(document, new Event('visibilitychange'))
      expect(await screen.findByRole('region', { name: 'Ready' })).toBeInTheDocument()
      expect(global.fetch).toHaveBeenCalledTimes(1)
    } finally {
      hidden.mockRestore()
    }
  })

  it('says so when the data is old', async () => {
    const stale = { ...board(), generated_at: '2026-01-01T00:00:00Z' }
    global.fetch = jest.fn(async () => ({ ok: true, json: async () => stale }))
    render(<AgentBoard liveUrl="/live.json" fallbackUrl="/fallback.json" />)
    expect(await screen.findByText(/The refresh has stopped/)).toBeInTheDocument()
  })
})

describe('data helpers', () => {
  it('replays where a card stood', () => {
    const { cards } = build({ issues: [issue()], pulls: [pull({ body: 'Fixes #7' })] })
    expect(columnsAt(cards, NOW - 50 * 3_600_000).ready).toHaveLength(1)
    expect(columnsAt(cards, NOW).working).toHaveLength(1)
    expect(columnsAt(cards, NOW - 200 * 3_600_000).ready).toHaveLength(0)
  })

  it('rejects anything that is not a board, and links that leave the organization', () => {
    expect(isBoard({ generated_at: 'x', cards: [] })).toBe(false)
    expect(isBoard(null)).toBe(false)
    expect(safeUrl('https://example.com/')).toBe('https://github.com/FreeForCharity')
  })

  it('keeps the committed copy a valid, public-only board', () => {
    const file = JSON.parse(
      require('fs').readFileSync(
        require('path').join(process.cwd(), 'public/data/agent-board.json')
      )
    )
    expect(isBoard(file)).toBe(true)
    for (const c of file.cards) expect(safeUrl(c.url)).toBe(c.url)
  })
})
