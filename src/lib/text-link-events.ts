/**
 * Counts taps on the volunteer form and on "text FFC" links.
 *
 * freeforcharity.org records its links to the volunteer form as
 * `volunteer_apply`, and both sites report to the same Google Analytics
 * property, so the form links here use the same event and settings. The
 * hostname tells the sites apart. People no longer sign up by text, so a text
 * link is a question on every page and is recorded as `contact_text`.
 *
 * What is recorded is the tap and the page, never who tapped. A tap opens the
 * messaging app or the form; whether the person sent it cannot be seen.
 */
import { VOLUNTEER_FORM_URL } from '@/data/volunteer-signup'

/**
 * The Google Analytics property both sites report to. This site loads it
 * through Tag Manager, and an event sent without naming it goes nowhere.
 */
const GA_MEASUREMENT_ID = 'G-541Y8JRDLX'

/** FFC's text line, digits only without the US country code. */
const FFC_TEXT_DIGITS = '5202228104'

export type TextLinkEvent = {
  name: 'volunteer_apply' | 'contact_text'
  params: {
    send_to: string
    conversion_destination: 'sms' | 'www.zeffy.com'
    conversion_source: string
    conversion_label?: string
  }
}

/** The event for a tapped link, or null when it is neither the form nor a text to FFC. */
export function textLinkEvent(
  href: string,
  pathname: string,
  label?: string | null
): TextLinkEvent | null {
  const isForm = href === VOLUNTEER_FORM_URL
  if (!isForm) {
    const match = href.match(/^sms:([^?&;]*)/i)
    if (!match) return null
    const digits = match[1].replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '')
    if (digits !== FFC_TEXT_DIGITS) return null
  }

  const text = label?.trim().slice(0, 100)
  return {
    name: isForm ? 'volunteer_apply' : 'contact_text',
    params: {
      send_to: GA_MEASUREMENT_ID,
      conversion_destination: isForm ? 'www.zeffy.com' : 'sms',
      conversion_source: pathname,
      ...(text ? { conversion_label: text } : {}),
    },
  }
}
