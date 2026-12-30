'use client'

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import {
  STAGES,
  STALE_AFTER_MS,
  age,
  columnsAt,
  isBoard,
  safeUrl,
  type Board,
  type PlacedCard,
  type Stage,
} from '@/lib/agentBoard'

const HOUR = 3_600_000
const HOURS = 72
/** Slider steps, one per 20 minutes. */
const STEPS = HOURS * 3
const SHOWN = 8
const FILTERS = ['Everything', 'Good for volunteers', 'Claude', 'ChatGPT', 'Muse'] as const
type Filter = (typeof FILTERS)[number]

async function load(url: string): Promise<Board | null> {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 15_000)
  try {
    const res = await fetch(url, { cache: 'no-cache', signal: controller.signal })
    const data: unknown = res.ok ? await res.json() : null
    return isBoard(data) ? data : null
  } catch {
    return null
  } finally {
    clearTimeout(timeout)
  }
}

function CardLink({ placed, time, live }: { placed: PlacedCard; time: number; live: boolean }) {
  const { card, stage, at } = placed
  const spent = age(time - at)
  const timing =
    stage === 'done'
      ? `done ${spent} ago`
      : stage === 'ready'
        ? `open ${spent}`
        : card.timed
          ? `here ${spent}`
          : `opened ${spent} ago`
  return (
    <a
      href={safeUrl(card.url)}
      data-card={card.id}
      target="_blank"
      rel="noopener noreferrer"
      className="block rounded-md bg-white p-3 text-sm shadow-sm hover:shadow-md"
    >
      <span className="line-clamp-3 font-medium break-words text-gray-900">
        {card.title.replaceAll('`', '')}
      </span>
      <span className="mt-1 flex flex-wrap gap-x-2 text-xs text-gray-600">
        {(stage !== 'ready' || card.agent) && (
          <strong className="text-gray-900">
            {card.agent ?? card.person ?? 'Agent unknown'}
            {card.agent && card.person ? ` for ${card.person}` : ''}
          </strong>
        )}
        <span>
          {card.place} #{card.number}
        </span>
        <span>{timing}</span>
        {stage === 'ready' && card.forVolunteers && <span>good for volunteers</span>}
        {card.adminOnly && <span>needs an admin</span>}
      </span>
      {live && card.attention && (
        <span className="mt-1 block text-xs font-semibold text-red-700">{card.attention.text}</span>
      )}
    </a>
  )
}

export default function AgentBoard({
  liveUrl,
  fallbackUrl,
}: {
  liveUrl: string
  fallbackUrl: string
}) {
  const [board, setBoard] = useState<Board | null>(null)
  const [failed, setFailed] = useState(false)
  const [clock, setClock] = useState(0)
  const [filter, setFilter] = useState<Filter>('Everything')
  const [step, setStep] = useState(STEPS)
  const [playing, setPlaying] = useState(false)
  const [open, setOpen] = useState<Partial<Record<Stage, boolean>>>({})
  const root = useRef<HTMLDivElement>(null)
  const places = useRef(new Map<string, { stage: string; box: DOMRect }>())

  useEffect(() => {
    let gone = false
    let reading = false
    const read = async () => {
      if (gone || document.hidden || reading) return
      reading = true
      try {
        const next = (await load(liveUrl)) ?? (gone ? null : await load(fallbackUrl))
        if (gone) return
        setClock(Date.now())
        if (next) setBoard((old) => (old && old.generated_at >= next.generated_at ? old : next))
        setFailed(!next)
      } finally {
        reading = false
      }
    }
    const onVisibilityChange = () => void read()
    void read()
    const timer = setInterval(() => void read(), 5 * 60_000)
    document.addEventListener('visibilitychange', onVisibilityChange)
    return () => {
      gone = true
      clearInterval(timer)
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [liveUrl, fallbackUrl])

  useEffect(() => {
    if (!playing) return
    const timer = setInterval(() => setStep((s) => Math.min(STEPS, s + 1)), 140)
    return () => clearInterval(timer)
  }, [playing])
  const running = playing && step < STEPS

  const now = board ? Date.parse(board.generated_at) : 0
  const live = step >= STEPS
  const time = live ? now : now - ((STEPS - step) * HOUR) / 3
  const cards = useMemo(
    () =>
      (board?.cards ?? []).filter(
        (c) =>
          filter === 'Everything' ||
          (filter === 'Good for volunteers' ? c.forVolunteers : c.agent === filter)
      ),
    [board, filter]
  )
  const columns = useMemo(() => columnsAt(cards, time), [cards, time])

  // Slide a card from its old column to its new one.
  useLayoutEffect(() => {
    if (!root.current) return
    const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? true
    const next = new Map<string, { stage: string; box: DOMRect }>()
    for (const column of root.current.querySelectorAll<HTMLElement>('[data-stage]')) {
      const stage = column.dataset.stage ?? ''
      for (const el of column.querySelectorAll<HTMLElement>('[data-card]')) {
        const box = el.getBoundingClientRect()
        const id = el.dataset.card ?? ''
        const old = places.current.get(id)
        next.set(id, { stage, box })
        if (!still && old && old.stage !== stage)
          el.animate(
            [
              { transform: `translate(${old.box.left - box.left}px, ${old.box.top - box.top}px)` },
              { transform: 'none' },
            ],
            { duration: 420, easing: 'ease-out' }
          )
      }
    }
    places.current = next
  }, [columns, open])

  if (!board)
    return (
      <p className="text-gray-700" role="status">
        {failed ? (
          <>
            The board didn’t load. The same work is on{' '}
            <a
              className="text-blue-700 underline"
              href="https://github.com/search?q=org%3AFreeForCharity+is%3Apr+is%3Aopen+-author%3Aapp%2Fdependabot&type=pullrequests"
            >
              GitHub
            </a>
            .
          </>
        ) : (
          'Loading the board…'
        )}
      </p>
    )

  const active = board.cards.filter((c) => c.stage !== 'ready' && c.stage !== 'done').length
  const done = board.cards.filter((c) => c.stage === 'done').length
  const old = clock - now > STALE_AFTER_MS
  const out = board.left_out

  return (
    <>
      <p className="text-lg text-gray-800">
        {active} tasks are in progress and {done} were finished in the last 72 hours.
      </p>
      <p className={`mb-4 text-sm ${old ? 'font-semibold text-red-700' : 'text-gray-600'}`}>
        Last read from GitHub {age(Math.max(0, clock - now))} ago ·{' '}
        <time dateTime={board.generated_at}>
          {new Date(now).toISOString().slice(0, 19).replace('T', ' ')} UTC
        </time>
        {old ? '. The refresh has stopped, so this may be out of date' : ''}. Scheduled hourly; this
        page checks for a new snapshot every five minutes while visible.
      </p>

      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Show">
        {FILTERS.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
            className={`min-h-11 rounded-md border px-4 text-sm font-medium ${
              filter === name
                ? 'border-gray-900 bg-gray-900 text-white'
                : 'border-gray-300 bg-white text-gray-900 hover:bg-gray-50'
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-4 rounded-md bg-gray-900 p-3 text-white">
        <button
          type="button"
          onClick={() => {
            if (!running && live) setStep(0)
            setPlaying(!running)
          }}
          className="min-h-11 rounded-md bg-white px-4 font-semibold text-gray-900"
        >
          {running ? 'Pause' : 'Play the last 72 hours'}
        </button>
        <input
          id="board-time"
          type="range"
          min={0}
          max={STEPS}
          value={step}
          onChange={(e) => {
            setPlaying(false)
            setStep(Number(e.target.value))
          }}
          aria-label="Go back in time"
          aria-valuetext={live ? 'Now' : `${age(now - time)} ago`}
          className="h-6 min-w-40 flex-1"
        />
        <span className="ml-auto w-28 text-right font-semibold">
          {live ? 'Now' : `${age(now - time)} ago`}
        </span>
      </div>

      <div ref={root} className="flex snap-x gap-3 overflow-x-auto pb-3 lg:grid lg:grid-cols-5">
        {STAGES.map(({ id, name, means }) => {
          const list = columns[id]
          const shown = open[id] ? list : list.slice(0, SHOWN)
          return (
            <section
              key={id}
              data-stage={id}
              aria-label={name}
              className="w-64 shrink-0 snap-start self-start rounded-lg bg-gray-100 p-2 lg:w-auto"
            >
              <div className="px-1 pb-2">
                <h2 className="flex items-baseline justify-between text-base font-bold text-gray-900">
                  {name} <span className="text-2xl tabular-nums">{list.length}</span>
                </h2>
                <p className="text-xs text-gray-600">{means}</p>
              </div>
              <div className="space-y-2">
                {shown.map((placed) => (
                  <CardLink key={placed.card.id} placed={placed} time={time} live={live} />
                ))}
              </div>
              {list.length > SHOWN && (
                <button
                  type="button"
                  onClick={() => setOpen((o) => ({ ...o, [id]: !o[id] }))}
                  className="mt-2 min-h-11 w-full rounded-md border border-gray-300 bg-white text-sm"
                >
                  {open[id] ? 'Show fewer' : `Show ${list.length - SHOWN} more`}
                </button>
              )}
            </section>
          )
        })}
      </div>

      <p className="mt-3 text-sm text-gray-600">
        Left out: {out.dependency_updates_open.toLocaleString('en-US')} automatic dependency
        updates, {out.quiet_pull_requests.toLocaleString('en-US')} pull requests with no activity
        for {board.quiet_days} days, and {out.upkeep_merged.toLocaleString('en-US')} automatic data
        refreshes.
      </p>
    </>
  )
}
