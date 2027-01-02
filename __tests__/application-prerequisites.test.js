/**
 * The /charity-prerequisites/ checklist renders a snapshot of the feed that
 * freeforcharity.org publishes. These tests keep the snapshot valid, make sure
 * every guide it links exists, and lock in the items the old page left out.
 */
const fs = require('fs')
const path = require('path')

const snapshot = require('../src/data/application-prerequisites.json')
const setupGuidesSource = fs.readFileSync(
  path.join(__dirname, '..', 'src', 'data', 'setup-guides.ts'),
  'utf8'
)

let validateFeed
beforeAll(async () => {
  ;({ validateFeed } = await import('../scripts/sync-application-prerequisites.mjs'))
})

describe('application prerequisites snapshot', () => {
  it('passes the sync validation', () => {
    expect(validateFeed(snapshot)).toBeNull()
  })

  it('is committed exactly as the sync writes it, so a refresh only opens for real changes', () => {
    // Prettier once reformatted this file, and every daily sync then opened a
    // whitespace-only PR that failed the format check (#2177).
    const file = path.join(__dirname, '..', 'src', 'data', 'application-prerequisites.json')
    expect(fs.readFileSync(file, 'utf8')).toBe(JSON.stringify(snapshot, null, 2) + '\n')
    const ignored = fs.readFileSync(path.join(__dirname, '..', '.prettierignore'), 'utf8')
    expect(ignored.split('\n')).toContain('src/data/application-prerequisites.json')
  })

  it('rejects a broken feed', () => {
    expect(validateFeed({ version: 1, items: [] })).not.toBeNull()
    expect(
      validateFeed({
        version: 1,
        items: [{ key: 'x', label: 'X', guides: [], '501c3': { requirement: 'maybe' } }],
      })
    ).not.toBeNull()
  })

  it('links only to setup guides that exist', () => {
    const slugs = new Set([...setupGuidesSource.matchAll(/slug: '([a-z0-9-]+)'/g)].map((m) => m[1]))
    for (const item of snapshot.items) {
      for (const g of item.guides) expect(slugs).toContain(g)
    }
  })

  it.each(['zeffy', 'idealist', 'public-phone', 'instagram'])('includes %s', (key) => {
    expect(snapshot.items.map((i) => i.key)).toContain(key)
  })

  it('points every asked field at the matching freeforcharity.org track page', () => {
    for (const item of snapshot.items) {
      for (const track of ['501c3', 'pre501c3']) {
        if (item[track].requirement !== 'not-asked') {
          expect(item[track].fieldGuide).toMatch(
            new RegExp(`^https://freeforcharity\\.org/${track}/#`)
          )
        }
      }
    }
  })
})
