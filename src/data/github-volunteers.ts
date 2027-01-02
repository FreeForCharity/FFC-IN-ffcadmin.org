/**
 * Volunteer roster built from GitHub pull-request history.
 *
 * The numbers live in github-volunteers.json, refreshed with
 * `GITHUB_TOKEN=$(gh auth token) node scripts/generate-github-volunteers.mjs`.
 * Each person's `side` is set by hand in that JSON:
 *  - 'ffc': FFC volunteers and board members
 *  - 'charity': charity-side site managers doing the same work in FFC's system
 *  - 'outside': outside contributors with no other FFC tie, counted as their own
 *    category (shown on the page, not in the volunteer total)
 *  - 'unplaced': new accounts the refresh script found and nobody has placed yet
 *
 * `listed` says whether the person is named on the public page. Everyone placed
 * as 'ffc' or 'charity' is counted as a volunteer either way, and 'outside' as an
 * outside contributor, the same split as
 * publicVolunteers() and recognitionAggregate() in recognition.ts. New accounts
 * come in unlisted.
 */
import data from './github-volunteers.json'

export type VolunteerSide = 'ffc' | 'charity' | 'outside' | 'unplaced'

export interface GithubVolunteer {
  login: string
  side: VolunteerSide
  /** Named on the public roster page. */
  listed: boolean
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
const prSearch = (q: string) =>
  `https://github.com/search?q=${encodeURIComponent(
    `org:FreeForCharity is:pr is:public ${q}`
  )}&type=pullrequests`

/** GitHub search for the pull requests a person opened themselves. */
export const githubAuthoredPrsUrl = (login: string) => prSearch(`author:${login}`)

/** GitHub search for the Copilot coding-agent pull requests assigned to a person. */
export const githubAgentPrsUrl = (login: string) =>
  prSearch(`author:app/copilot-swe-agent assignee:${login}`)

/** One link per kind of pull request the person has, matching the table's counts. */
export function githubPrLinks(v: Pick<GithubVolunteer, 'login' | 'prs' | 'agentPrs'>) {
  const links: { label: string; href: string }[] = []
  if (v.prs > 0) links.push({ label: 'Pull requests', href: githubAuthoredPrsUrl(v.login) })
  if (v.agentPrs > 0) links.push({ label: 'Copilot requests', href: githubAgentPrsUrl(v.login) })
  return links
}

export const totalPrs = (v: GithubVolunteer) => v.prs + v.agentPrs

/** People named on the public page for one side. 'unplaced' accounts never show. */
export function listedVolunteers(side: 'ffc' | 'charity' | 'outside'): GithubVolunteer[] {
  return GITHUB_VOLUNTEERS.filter((v) => v.side === side && v.listed)
}

/** Everyone counted as a volunteer: FFC-side plus charity-side. */
export function countedVolunteers(): GithubVolunteer[] {
  return GITHUB_VOLUNTEERS.filter((v) => v.side === 'ffc' || v.side === 'charity')
}

/** Outside contributors: placed as 'outside', counted apart from volunteers. */
export function outsideContributors(): GithubVolunteer[] {
  return GITHUB_VOLUNTEERS.filter((v) => v.side === 'outside')
}

export function rosterTotals() {
  const counted = countedVolunteers()
  const outside = outsideContributors()
  const everyone = [...counted, ...outside]
  return {
    volunteers: counted.length,
    ffc: counted.filter((v) => v.side === 'ffc').length,
    charity: counted.filter((v) => v.side === 'charity').length,
    outside: outside.length,
    contributors: everyone.length,
    prs: everyone.reduce((n, v) => n + totalPrs(v), 0),
    merged: everyone.reduce((n, v) => n + v.merged, 0),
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
