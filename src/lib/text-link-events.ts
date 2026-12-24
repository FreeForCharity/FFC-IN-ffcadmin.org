/**
 * Counts taps on "text FFC" links.
 *
 * freeforcharity.org already records its text links as `volunteer_apply`, and
 * both sites report to the same Google Analytics property, so volunteer links
 * here use the same event and settings. The hostname tells the sites apart.
 * Text links on charity and help pages are questions, not sign-ups, so they
 * are recorded as `contact_text`.
 *
 * What is recorded is the tap and the page, never who tapped. A tap opens the
 * messaging app; whether the person sent the text cannot be seen.
 */

/**
 * The Google Analytics property both sites report to. This site loads it
 * through Tag Manager, and an event sent without naming it goes nowhere.
 */
const GA_MEASUREMENT_ID = 'G-541Y8JRDLX'

/** FFC's text line, digits only without the US country code. */
const FFC_TEXT_DIGITS = '5202228104'

/** Pages where texting FFC is how someone signs up to volunteer. */
const VOLUNTEER_PATHS = /^\/(volunteer|movsm)(\/|$)/

export type TextLinkEvent = {
  name: 'volunteer_apply' | 'contact_text'
  params: {
    send_to: string
    conversion_destination: 'sms'
    conversion_source: string
    conversion_label?: string
  }
}

/** The event for a tapped link, or null when it is not a text to FFC. */
export function textLinkEvent(
  href: string,
  pathname: string,
  label?: string | null
): TextLinkEvent | null {
  const match = href.match(/^sms:([^?&;]*)/i)
  if (!match) return null
  const digits = match[1].replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '')
  if (digits !== FFC_TEXT_DIGITS) return null

  const text = label?.trim().slice(0, 100)
  return {
    name: VOLUNTEER_PATHS.test(pathname) ? 'volunteer_apply' : 'contact_text',
    params: {
      send_to: GA_MEASUREMENT_ID,
      conversion_destination: 'sms',
      conversion_source: pathname,
      ...(text ? { conversion_label: text } : {}),
    },
  }
}
