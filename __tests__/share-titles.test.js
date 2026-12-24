/**
 * Share Title and Picture Tests
 *
 * Every page must carry its own share title, description and picture, because that is
 * what Facebook, LinkedIn, and X show when someone posts the link. Pages get
 * them from their own `metadata`; a title or description set on `openGraph` in
 * the root layout would override all of them at once.
 *
 * Reads the static export, so run `pnpm run build` first.
 */

const fs = require('fs')
const path = require('path')

const OUT_DIR = path.join(process.cwd(), 'out')
const SITE_URL = 'https://ffcadmin.org'
const HOME_TITLE = 'Free For Charity Admin | Volunteer & Admin Training Hub'

function findPages(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) return findPages(full)
    return entry.name === 'index.html' ? [full] : []
  })
}

function decode(value) {
  return value
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
}

function read(html, pattern) {
  const match = html.match(pattern)
  return match ? decode(match[1]) : null
}

const pages = findPages(OUT_DIR)
  .map((file) => {
    const html = fs.readFileSync(file, 'utf-8')
    const dir = path.relative(OUT_DIR, path.dirname(file)).split(path.sep).join('/')
    return {
      route: dir ? `/${dir}/` : '/',
      shareTitle: read(html, /<meta property="og:title" content="([^"]*)"/),
      shareDescription: read(html, /<meta property="og:description" content="([^"]*)"/),
      twitterTitle: read(html, /<meta name="twitter:title" content="([^"]*)"/),
      shareImage: read(html, /<meta property="og:image" content="([^"]*)"/),
      twitterImage: read(html, /<meta name="twitter:image" content="([^"]*)"/),
      canonical: read(html, /<link rel="canonical" href="([^"]*)"/),
    }
  })
  // The not-found page is exported under two routes and is never shared.
  .filter(({ route }) => route !== '/404/' && route !== '/_not-found/')

describe('Share titles', () => {
  it('finds the exported pages', () => {
    expect(pages.length).toBeGreaterThan(100)
  })

  it('gives every page a share title and description', () => {
    const missing = pages.filter((p) => !p.shareTitle || !p.shareDescription || !p.twitterTitle)
    expect(missing.map((p) => p.route)).toEqual([])
  })

  it('never uses the same share title on two pages', () => {
    const routesByTitle = {}
    for (const { route, shareTitle } of pages) {
      ;(routesByTitle[shareTitle] ??= []).push(route)
    }
    const shared = Object.entries(routesByTitle).filter(([, routes]) => routes.length > 1)
    expect(shared).toEqual([])
  })

  it('keeps the site title on the home page', () => {
    expect(pages.find((p) => p.route === '/').shareTitle).toBe(HOME_TITLE)
  })

  // Facebook follows the canonical link and shows that page's title instead, so
  // a page that inherits the home page's canonical still shares as the home page.
  it('never points another page at the home page as its canonical address', () => {
    const wrong = pages.filter(
      (p) => p.route !== '/' && (!p.canonical || p.canonical === `${SITE_URL}/`)
    )
    expect(wrong.map((p) => p.route)).toEqual([])
  })

  // scripts/generate-share-images.ts draws these at the end of the build.
  it('gives every page its own share picture, saved as a .png', () => {
    const wrong = pages.filter(({ route, shareImage, twitterImage }) => {
      const url = `${SITE_URL}${route}opengraph-image.png`
      return shareImage?.split('?')[0] !== url || twitterImage !== shareImage
    })
    expect(wrong.map((p) => p.route)).toEqual([])
  })

  it('publishes each share picture at 1200x630', () => {
    const wrong = pages.filter(({ route }) => {
      const png = fs.readFileSync(path.join(OUT_DIR, route, 'opengraph-image.png'))
      return png.readUInt32BE(16) !== 1200 || png.readUInt32BE(20) !== 630
    })
    expect(wrong.map((p) => p.route)).toEqual([])
  })
})
