/** Types and pure helpers for the agent work board (/agentic-os/board). */

export type Stage = 'ready' | 'claimed' | 'working' | 'review' | 'done'

export interface BoardMove {
  stage: Stage
  at: string
}

export interface BoardCard {
  id: string
  place: string
  number: number
  title: string
  url: string
  stage: Stage
  since: string
  moves: BoardMove[]
  agent?: string
  person?: string
  timed?: boolean
  forVolunteers?: boolean
  adminOnly?: boolean
  attention?: { kind: string; text: string }
}

export interface Board {
  generated_at: string
  done_window_hours: number
  quiet_days: number
  left_out: {
    dependency_updates_open: number
    quiet_pull_requests: number
    upkeep_merged: number
  }
  cards: BoardCard[]
}

export const STAGES: { id: Stage; name: string; means: string }[] = [
  { id: 'ready', name: 'Ready', means: 'Open and free to take' },
  { id: 'claimed', name: 'Claimed', means: 'Taken, no pull request yet' },
  { id: 'working', name: 'Working', means: 'Draft pull request open' },
  { id: 'review', name: 'In review', means: 'Waiting for approval' },
  { id: 'done', name: 'Done', means: 'Finished in the last 72 hours' },
]

const HOUR = 3_600_000

/** A refresh is scheduled every hour; past this the page says the data is old. */
export const STALE_AFTER_MS = 3 * HOUR

/** Accepts only a file that looks like a board, so a bad fetch can't blank the page. */
export function isBoard(value: unknown): value is Board {
  const b = value as Board | null
  return (
    !!b &&
    typeof b.generated_at === 'string' &&
    !Number.isNaN(Date.parse(b.generated_at)) &&
    Array.isArray(b.cards) &&
    b.cards.every((c) => Array.isArray(c.moves) && c.moves.length > 0)
  )
}

export function age(ms: number): string {
  if (ms < HOUR) return `${Math.max(1, Math.round(ms / 60_000))} min`
  if (ms < 48 * HOUR) return `${Math.round(ms / HOUR)} h`
  return `${Math.round(ms / (24 * HOUR))} days`
}

/** Where a card stood at a moment in time, or null if it wasn't on the board yet. */
export function moveAt(card: BoardCard, time: number): BoardMove | null {
  let found: BoardMove | null = null
  for (const move of card.moves) if (Date.parse(move.at) <= time) found = move
  return found
}

export interface PlacedCard {
  card: BoardCard
  stage: Stage
  at: number
}

/** Cards by column at a moment in time. Newest first; volunteer tasks lead Ready. */
export function columnsAt(cards: BoardCard[], time: number): Record<Stage, PlacedCard[]> {
  const columns: Record<Stage, PlacedCard[]> = {
    ready: [],
    claimed: [],
    working: [],
    review: [],
    done: [],
  }
  for (const card of cards) {
    const move = moveAt(card, time)
    if (move) columns[move.stage].push({ card, stage: move.stage, at: Date.parse(move.at) })
  }
  for (const list of Object.values(columns)) list.sort((a, b) => b.at - a.at)
  columns.ready.sort((a, b) => Number(!!b.card.forVolunteers) - Number(!!a.card.forVolunteers))
  return columns
}

/** Only links into GitHub are followed from the data file. */
export function safeUrl(url: string): string {
  return url.startsWith('https://github.com/FreeForCharity/')
    ? url
    : 'https://github.com/FreeForCharity'
}
