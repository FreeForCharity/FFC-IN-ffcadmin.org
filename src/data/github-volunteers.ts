/**
 * Volunteer roster built from GitHub pull-request history.
 *
 * The numbers live in github-volunteers.json, refreshed with
 * `GITHUB_TOKEN=$(gh auth token) node scripts/generate-github-volunteers.mjs`.
 * Each person's `side` is set by hand in that JSON:
 *  - 'ffc': FFC volunteers and board members
 *  - 'charity': charity-side site managers doing the same work in FFC's system
 *  - 'outside': one-off outside contributors with no FFC tie (not counted)
 *  - 'unplaced': new accounts the refresh script found and nobody has placed yet
 */
import data from './github-volunteers.json'

export type VolunteerSide = 'ffc' | 'charity' | 'outside' | 'unplaced'

export interface GithubVolunteer {
  login: string
  side: VolunteerSide
  /** Pull requests the person opened themselves. */
  prs: number
  /** Pull requests opened and merged, including agent-assisted ones. */
  merged: number
  /** Pull requests the Copilot coding agent opened at the person's request. */
  agentPrs: number
  /** Public FreeForCharity repositories worked in, most active first. */
  repos: string[]
  /** First and most recent PR month, as YYYY-MM. */
  firstPr: string
  lastPr: string
}

export const GITHUB_VOLUNTEERS = data.volunteers as GithubVolunteer[]
export const ROSTER_GENERATED_AT: string = data.generatedAt

export const githubProfileUrl = (login: string) => `https://github.com/${login}`
export const githubRepoUrl = (repo: string) => `https://github.com/FreeForCharity/${repo}`
export const githubPrSearchUrl = (login: string) =>
  `https://github.com/search?q=${encodeURIComponent(
    `org:FreeForCharity is:pr involves:${login}`
  )}&type=pullrequests`

export const totalPrs = (v: GithubVolunteer) => v.prs + v.agentPrs

export function volunteersBySide(side: VolunteerSide): GithubVolunteer[] {
  return GITHUB_VOLUNTEERS.filter((v) => v.side === side)
}

/** Everyone counted as a volunteer: FFC-side plus charity-side. */
export function countedVolunteers(): GithubVolunteer[] {
  return GITHUB_VOLUNTEERS.filter((v) => v.side === 'ffc' || v.side === 'charity')
}

export function rosterTotals() {
  const counted = countedVolunteers()
  return {
    volunteers: counted.length,
    ffc: counted.filter((v) => v.side === 'ffc').length,
    charity: counted.filter((v) => v.side === 'charity').length,
    prs: counted.reduce((n, v) => n + totalPrs(v), 0),
    merged: counted.reduce((n, v) => n + v.merged, 0),
  }
}

/** "Dec 2026" from "2026-12". */
export function formatMonth(ym: string): string {
  const [y, m] = ym.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleString('en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
}
