import {
  GITHUB_VOLUNTEERS,
  countedVolunteers,
  formatMonth,
  githubPrSearchUrl,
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

  it('builds GitHub links', () => {
    expect(githubProfileUrl('octocat')).toBe('https://github.com/octocat')
    expect(githubPrSearchUrl('octocat')).toContain('involves%3Aoctocat')
    expect(formatMonth('2026-12')).toBe('Dec 2026')
  })
})
