import {
  GITHUB_VOLUNTEERS,
  countedVolunteers,
  formatMonth,
  githubPrLinks,
  listedVolunteers,
  outsideContributors,
  githubProfileUrl,
  rosterTotals,
  totalPrs,
} from '../src/data/github-volunteers'

describe('GitHub volunteer roster data', () => {
  it('has unique logins', () => {
    const logins = GITHUB_VOLUNTEERS.map((v) => v.login)
    expect(new Set(logins).size).toBe(logins.length)
  })

  it('gives every account a known side', () => {
    for (const v of GITHUB_VOLUNTEERS) {
      expect(['ffc', 'charity', 'outside', 'unplaced']).toContain(v.side)
    }
  })

  it('keeps the founder and bots off the roster', () => {
    for (const v of GITHUB_VOLUNTEERS) {
      expect(v.login).not.toBe('clarkemoyer')
      expect(v.login).not.toMatch(/^copilot$/i)
      expect(v.login).not.toMatch(/\[bot\]$/)
    }
  })

  it('has at least one PR, valid months and repos for everyone', () => {
    for (const v of GITHUB_VOLUNTEERS) {
      expect(totalPrs(v)).toBeGreaterThan(0)
      expect(v.merged).toBeLessThanOrEqual(totalPrs(v))
      expect(v.firstPr).toMatch(/^\d{4}-\d{2}$/)
      expect(v.lastPr >= v.firstPr).toBe(true)
      expect(v.repos.length).toBeGreaterThan(0)
    }
  })

  it('counts FFC-side and charity-side, not outside contributors', () => {
    const totals = rosterTotals()
    expect(totals.volunteers).toBe(countedVolunteers().length)
    expect(totals.ffc + totals.charity).toBe(totals.volunteers)
    expect(countedVolunteers().some((v) => v.side === 'outside')).toBe(false)
  })

  it('counts outside contributors as their own category', () => {
    const totals = rosterTotals()
    expect(totals.outside).toBe(outsideContributors().length)
    expect(outsideContributors().every((v) => v.side === 'outside')).toBe(true)
    expect(totals.contributors).toBe(totals.volunteers + totals.outside)
  })

  it('never names unplaced accounts, and listing follows side', () => {
    for (const v of GITHUB_VOLUNTEERS) {
      if (v.side === 'unplaced') {
        expect(listedVolunteers('ffc')).not.toContain(v)
        expect(listedVolunteers('charity')).not.toContain(v)
        expect(listedVolunteers('outside')).not.toContain(v)
      }
      expect(typeof v.listed).toBe('boolean')
    }
  })

  it('builds GitHub links', () => {
    expect(githubProfileUrl('octocat')).toBe('https://github.com/octocat')
    const own = githubPrLinks({ login: 'octocat', prs: 2, agentPrs: 0 })
    expect(own).toHaveLength(1)
    expect(own[0].href).toContain('author%3Aoctocat')
    const agent = githubPrLinks({ login: 'octocat', prs: 0, agentPrs: 3 })
    expect(agent).toHaveLength(1)
    expect(agent[0].href).toContain('author%3Aapp%2Fcopilot-swe-agent%20assignee%3Aoctocat')
    expect(githubPrLinks({ login: 'octocat', prs: 1, agentPrs: 1 })).toHaveLength(2)
    expect(formatMonth('2026-12')).toBe('Dec 2026')
  })
})
