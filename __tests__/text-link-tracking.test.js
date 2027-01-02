/**
 * Taps on the volunteer form and "text FFC" links are counted, and nothing else is.
 */
import { fireEvent, render } from '@testing-library/react'
import TextLinkTracking from '../src/components/TextLinkTracking'
import { textLinkEvent } from '../src/lib/text-link-events'
import { FFC_CONTACT_SMS_HREF } from '../src/data/charity-messaging'
import { FFC_SMS_HREF, VOLUNTEER_FORM_URL } from '../src/data/volunteer-signup'

describe('textLinkEvent', () => {
  it.each(['/volunteer/', '/volunteer/social-media/', '/movsm/'])(
    'counts the volunteer form from %s as a sign-up, like freeforcharity.org does',
    (page) => {
      expect(textLinkEvent(VOLUNTEER_FORM_URL, page, ' Sign up to volunteer ')).toEqual({
        name: 'volunteer_apply',
        params: {
          // Without this, Google's tag drops the event (checked live 2026-12-24).
          send_to: 'G-541Y8JRDLX',
          conversion_destination: 'www.zeffy.com',
          conversion_source: page,
          conversion_label: 'Sign up to volunteer',
        },
      })
    }
  )

  it.each(['/site-owner/accept-invitation/', '/volunteer/', '/movsm/', '/'])(
    'counts a text from %s as a question',
    (page) => {
      expect(textLinkEvent(FFC_CONTACT_SMS_HREF, page)?.name).toBe('contact_text')
    }
  )

  it('recognizes a pre-filled text', () => {
    expect(textLinkEvent('sms:+15202228104?&body=Hi', '/volunteer/')?.name).toBe('contact_text')
  })

  it.each(['sms:+18005551234', 'tel:520-222-8104', 'https://ffcadmin.org/volunteer/', ''])(
    'ignores %s',
    (href) => {
      expect(textLinkEvent(href, '/volunteer/')).toBeNull()
    }
  )
})

describe('TextLinkTracking', () => {
  beforeEach(() => {
    window.gtag = jest.fn()
  })

  it('sends one event per tap, also when the tap lands inside the link', () => {
    const { getByText } = render(
      <>
        <a href={FFC_SMS_HREF}>
          <span>Text FFC</span>
        </a>
        <a href="#other">Other</a>
        <TextLinkTracking />
      </>
    )
    fireEvent.click(getByText('Other'))
    expect(window.gtag).not.toHaveBeenCalled()

    fireEvent.click(getByText('Text FFC'))
    expect(window.gtag).toHaveBeenCalledTimes(1)
    expect(window.gtag).toHaveBeenCalledWith(
      'event',
      'contact_text',
      expect.objectContaining({ conversion_destination: 'sms', conversion_label: 'Text FFC' })
    )
  })
})
