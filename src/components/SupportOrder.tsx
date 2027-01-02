import Link from 'next/link'
import {
  FFC_CLIENT_AREA_URL,
  FFC_CONTACT_PHONE,
  FFC_CONTACT_SMS_HREF,
  FFC_SUPPORT_EMAIL,
} from '@/data/charity-messaging'

const link = 'text-teal-700 underline hover:text-teal-900'

/** "open a ticket in your client area, or email support@…", with both linked. */
export function TicketOrEmail() {
  return (
    <>
      open a ticket in{' '}
      <a href={FFC_CLIENT_AREA_URL} className={link}>
        your client area
      </a>
      , or email{' '}
      <a href={`mailto:${FFC_SUPPORT_EMAIL}`} className={link}>
        {FFC_SUPPORT_EMAIL}
      </a>
      , which opens one too
    </>
  )
}

/**
 * Where a charity we support goes for a website change, in order: its own
 * repository, a ticket or an email, then a text. Same order as WEBSITE_HELP. A
 * website that is down is the one exception (Clarke, 2027-01-02).
 */
export default function SupportOrder() {
  return (
    <>
      <ol className="list-decimal space-y-1 pl-5">
        <li>
          <strong>Make the change yourself</strong> in your own website&apos;s files, with{' '}
          <Link href="/site-owner/common-edits" className={link}>
            your AI assistant
          </Link>
          .
        </li>
        <li>
          <strong>If you run into a problem,</strong> <TicketOrEmail />.
        </li>
        <li>
          <strong>If that doesn&apos;t solve it,</strong> text Clarke Moyer at{' '}
          <a href={FFC_CONTACT_SMS_HREF} className={link}>
            {FFC_CONTACT_PHONE}
          </a>
          .
        </li>
      </ol>
      <p className="mt-2">
        <strong>Is your website down?</strong> Skip these steps and text Clarke right away.
      </p>
    </>
  )
}
