import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og'

export const dynamic = 'force-static'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE
// Pages without their own opengraph-image.tsx inherit this text, so it has to be
// true of every page's picture (scripts/generate-share-images.ts draws those).
export const alt = 'Free For Charity Admin page title card'

export default function Image() {
  return renderOgImage({
    eyebrow: 'Free For Charity Admin',
    title: 'Volunteer & Admin Training Hub',
  })
}
