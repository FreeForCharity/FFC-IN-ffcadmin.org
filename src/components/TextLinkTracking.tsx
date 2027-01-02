'use client'

import { useEffect } from 'react'
import { textLinkEvent } from '@/lib/text-link-events'

/**
 * One listener for the volunteer form and every "text FFC" link, so a new link is counted without
 * anyone having to tag it, and the links stay plain server-rendered anchors.
 */
export default function TextLinkTracking() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return
      const link = event.target.closest('a[href]')
      if (!link) return
      const found = textLinkEvent(
        link.getAttribute('href') ?? '',
        window.location.pathname,
        link.textContent
      )
      // Sent as a gtag command (defined in layout.tsx), not as a `{ event }`
      // record, because this site's Tag Manager container has no tag that
      // forwards custom events. If one is ever added, do not send both, or
      // every tap is counted twice.
      if (found) window.gtag?.('event', found.name, found.params)
    }

    document.addEventListener('click', handleClick, true)
    return () => document.removeEventListener('click', handleClick, true)
  }, [])

  return null
}
