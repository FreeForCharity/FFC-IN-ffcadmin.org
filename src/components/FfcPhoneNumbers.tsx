import {
  FFC_CONTACT_PHONE,
  FFC_CONTACT_TEL_HREF,
  FFC_OFFICE_PHONE,
  FFC_OFFICE_TEL_HREF,
} from '@/data/charity-messaging'

/**
 * Both FFC phone numbers, each labeled with who answers it. Renders inline
 * text only; the caller supplies the wrapping element and styles.
 */
export default function FfcPhoneNumbers({
  linkClassName = 'text-blue-600 hover:underline',
}: {
  linkClassName?: string
}) {
  return (
    <>
      <a href={FFC_OFFICE_TEL_HREF} className={linkClassName}>
        {FFC_OFFICE_PHONE}
      </a>{' '}
      (State College office, calls only) or{' '}
      <a href={FFC_CONTACT_TEL_HREF} className={linkClassName}>
        {FFC_CONTACT_PHONE}
      </a>{' '}
      (Clarke Moyer, direct)
    </>
  )
}
