/**
 * Roadmap data model + build-time loader.
 *
 * The page reads `public/data/roadmap.json` at build time (same static-export
 * pattern as the Sites List reading its CSV). The JSON is produced by
 * `scripts/generate-roadmap-data.ts` from this repo's `kind:intake` issues.
 *
 * Pure helpers (sectioning + sort) are kept free of `fs` so they can be unit
 * tested and reused; only `loadRoadmap()` touches the filesystem.
 */
import fs from 'fs'
import path from 'path'
import { MISSION_POINTS } from '@/lib/readiness/config'
import type { MissionCategory, CharityStage, TierLabel } from '@/lib/readiness/types'

/** Lifecycle status, mirroring the `status:*` issue labels. */
export type RoadmapStatus =
  | 'intake'
  | 'needs-info'
  | 'needs-admin'
  | 'active-build'
  | 'sponsored'
  | 'live'
  | 'on-hold'
  | 'graduated'

export interface RoadmapSponsor {
  handle: string
  avatarUrl: string
  profileUrl: string
}

export interface RoadmapEntry {
  issueNumber: number
  charityName: string
  missionExcerpt: string
  status: RoadmapStatus
  /** Null for live-portfolio entries: the sites list doesn't record a stage. */
  charityStage: CharityStage | null
  missionCategory: MissionCategory
  /** Zeffy product / service tier the charity is seeking (display string). */
  serviceTier: string
  /**
   * Dense rank over the readiness score — 1 is the highest-scoring entry, and
   * equal scores share a rank. Null for live-portfolio entries whose full
   * intake hasn't been scored yet.
   *
   * The numeric score itself is deliberately NOT published. The methodology
   * page states "We show the tier badge publicly, but not the numeric score",
   * and `public/data/roadmap.json` is served to anyone — it carried the raw
   * value against named charities (including negative ones) for 120 entries
   * before #1053. A rank is what the ordering below actually needs, and it
   * discloses strictly less: the sequence a reader can already see on the page,
   * without the value or the distance between entries.
   *
   * Dense (not ordinal) ranking is load-bearing: entries that tie on score must
   * still tie here, or the tie-breakers after it stop being reachable.
   */
  readinessRank: number | null
  readinessTier: TierLabel | null
  submittedAt: string
  updatedAt: string
  sponsor: RoadmapSponsor | null
  plusOne: number
  issueUrl: string
  liveUrl?: string
  /**
   * Gate-3 validation checklist progress parsed from the work-order issue body
   * (ticked / total items). Absent for entries whose issue predates the
   * embedded checklist and for portfolio entries without a work order — the
   * pipeline stage derivation falls back to its URL heuristic then.
   */
  validationTicked?: number
  validationTotal?: number
  /** Public Candid/GuideStar profile URL (donor transparency), when supplied. */
  candidUrl?: string
  /** EIN (public for registered charities), when supplied. */
  ein?: string
}

export interface RoadmapData {
  generatedAt: string
  source: string
  entries: RoadmapEntry[]
}

/** The visible sections of the public roadmap, in display order (§9). */
export const ROADMAP_SECTIONS = [
  {
    id: 'review',
    heading: 'In application & verification review',
    statuses: ['intake', 'needs-info'],
  },
  { id: 'needs-admin', heading: 'Needs a sponsoring admin', statuses: ['needs-admin'] },
  { id: 'active', heading: 'Active builds', statuses: ['active-build', 'sponsored'] },
  { id: 'launched', heading: 'Launched charities', statuses: ['live'] },
] as const

export type RoadmapSectionId = (typeof ROADMAP_SECTIONS)[number]['id']

function byStatus(entries: RoadmapEntry[], statuses: readonly RoadmapStatus[]): RoadmapEntry[] {
  const set = new Set(statuses)
  return entries.filter((e) => set.has(e.status))
}

function olderFirst(a: RoadmapEntry, b: RoadmapEntry): number {
  return a.submittedAt.localeCompare(b.submittedAt)
}

function newestUpdatedFirst(a: RoadmapEntry, b: RoadmapEntry): number {
  return b.updatedAt.localeCompare(a.updatedAt)
}

/**
 * §9 four-step sort for the "Needs a sponsoring admin" queue:
 *   1. mission bonus (essential first)  2. readiness rank  3. +1 votes  4. oldest first
 *
 * Step 2 was the numeric score until #1053 took it out of the public payload.
 * The rank it became is dense, so entries that tied on score still tie here and
 * steps 3 and 4 stay reachable — an ordinal rank would silently swallow them.
 */
export function sortNeedsAdmin(entries: RoadmapEntry[]): RoadmapEntry[] {
  // Rank 1 is best, so this sorts ASCENDING where the score sorted descending.
  // Unranked sorts last, as an unscored entry did with `?? -Infinity`.
  const rank = (e: RoadmapEntry) => e.readinessRank ?? Infinity
  return [...entries].sort((a, b) => {
    const missionDelta = MISSION_POINTS[b.missionCategory] - MISSION_POINTS[a.missionCategory]
    if (missionDelta !== 0) return missionDelta
    if (rank(a) !== rank(b)) return rank(a) - rank(b)
    if (b.plusOne !== a.plusOne) return b.plusOne - a.plusOne
    return olderFirst(a, b)
  })
}

/** Launched portfolio order: ranked charities first (best rank), then the rest by name. */
function launchedOrder(a: RoadmapEntry, b: RoadmapEntry): number {
  const ra = a.readinessRank
  const rb = b.readinessRank
  if (ra !== null && rb !== null && ra !== rb) return ra - rb
  if (ra !== null && rb === null) return -1
  if (ra === null && rb !== null) return 1
  return a.charityName.localeCompare(b.charityName)
}

/** Return the entries for a section, already sorted per §9. */
export function sectionEntries(data: RoadmapData, id: RoadmapSectionId): RoadmapEntry[] {
  const section = ROADMAP_SECTIONS.find((s) => s.id === id)
  if (!section) return []
  const entries = byStatus(data.entries, section.statuses)

  if (id === 'needs-admin') return sortNeedsAdmin(entries)
  if (id === 'review') return [...entries].sort(olderFirst)
  // Launched = the full live portfolio (real FFC sites), ranked by readiness then name.
  if (id === 'launched') return [...entries].sort(launchedOrder)
  return [...entries].sort(newestUpdatedFirst)
}

/** Count of charities that have graduated to self-sustainability (§9 tile). */
export function graduatedCount(data: RoadmapData): number {
  return data.entries.filter((e) => e.status === 'graduated').length
}

const EMPTY: RoadmapData = { generatedAt: '', source: '', entries: [] }

/** Read the committed roadmap snapshot at build time. Degrades to empty. */
export function loadRoadmap(): RoadmapData {
  try {
    const file = path.join(process.cwd(), 'public', 'data', 'roadmap.json')
    return JSON.parse(fs.readFileSync(file, 'utf8')) as RoadmapData
  } catch {
    return EMPTY
  }
}
