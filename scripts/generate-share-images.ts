/**
 * Give every exported page its own share picture.
 *
 * Runs after `next build`. Without it, every page that has no
 * `opengraph-image.tsx` of its own inherits the site-wide picture, so all of
 * them look the same when posted on Facebook, LinkedIn or X. This draws one
 * 1200x630 picture per page from the page's own share title, so a new page
 * gets one with no extra work.
 *
 * Pages that do have their own `opengraph-image.tsx` keep that picture. All of
 * them are saved with a `.png` ending, because GitHub Pages does not label a
 * file without an ending as an image, and some networks then refuse it.
 */
import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import { renderOgImage } from '../src/lib/og'

const OUT_DIR = join(process.cwd(), 'out')
const SITE_NAME = 'Free For Charity Admin'
/** The picture address Next.js wrote, e.g. https://ffcadmin.org/roadmap/opengraph-image?1a2b */
const IMAGE_URL =
  /(https?:\/\/[^/"\\]+)\/(?:[\w./-]+\/)?(?:opengraph|twitter)-image(?:\?[0-9a-f]+)?(?=["\\])/g

function findPageDirs(dir: string): string[] {
  const entries = readdirSync(dir, { withFileTypes: true })
  const nested = entries
    .filter((entry) => entry.isDirectory())
    .flatMap((entry) => findPageDirs(join(dir, entry.name)))
  return entries.some((entry) => entry.name === 'index.html') ? [dir, ...nested] : nested
}

function shareTitle(dir: string): string | null {
  const html = readFileSync(join(dir, 'index.html'), 'utf8')
  const match = html.match(/<meta property="og:title" content="([^"]*)"/)
  if (!match) return null
  return match[1]
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(` | ${SITE_NAME}`, '')
}

async function main() {
  let drawn = 0
  let kept = 0

  for (const dir of findPageDirs(OUT_DIR)) {
    const route = relative(OUT_DIR, dir).split(sep).join('/')
    // The not-found page is never shared.
    if (route === '404' || route === '_not-found') continue

    const ownImage = join(dir, 'opengraph-image')
    let png: Buffer
    if (existsSync(ownImage)) {
      png = readFileSync(ownImage)
      kept++
    } else {
      const title = shareTitle(dir)
      if (!title) throw new Error(`generate-share-images: /${route}/ has no share title`)
      const section = shareTitle(join(OUT_DIR, route.split('/')[0]))
      const response = renderOgImage({
        title,
        eyebrow: section && section !== title && section.length <= 45 ? section : SITE_NAME,
      })
      png = Buffer.from(await response.arrayBuffer())
      drawn++
    }
    writeFileSync(join(dir, 'opengraph-image.png'), png)

    // The version changes with the picture, so networks fetch the new one. The
    // .txt files are what Next.js loads when moving between pages.
    const version = createHash('sha256').update(png).digest('hex').slice(0, 16)
    const path = `${route ? `/${route}` : ''}/opengraph-image.png?${version}`
    const files = readdirSync(dir).filter((name) => /\.(html|txt)$/.test(name))
    let replaced = 0
    for (const name of files) {
      const file = join(dir, name)
      const before = readFileSync(file, 'utf8')
      const after = before.replace(IMAGE_URL, (_match, origin: string) => {
        if (name === 'index.html') replaced++
        return `${origin}${path}`
      })
      if (after !== before) writeFileSync(file, after)
    }
    if (replaced === 0) {
      throw new Error(`generate-share-images: /${route}/ has no share picture tag to update`)
    }
  }

  console.log(`Share pictures: ${drawn} drawn, ${kept} kept from their own opengraph-image.tsx`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
