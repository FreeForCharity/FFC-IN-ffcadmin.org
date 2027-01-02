import type { Metadata } from 'next'
import IntakeHelpRedirect from '@/components/intake-help/IntakeHelpRedirect'

// ffcadmin.org/501c3 receives external backlinks (Moz, 2026-12) but has no
// page here. The 501(c)(3) application lives on freeforcharity.org, so send
// visitors and link equity there. GitHub Pages can't 301, so this uses the
// same meta-refresh + canonical stub as the retired /intake-help/ pages.
const target = 'https://freeforcharity.org/501c3/'

export const metadata: Metadata = {
  title: '501(c)(3) Application (moved)',
  description: 'The 501(c)(3) application lives on freeforcharity.org.',
  robots: { index: false, follow: true },
  alternates: { canonical: target },
}

export default function Page() {
  return <IntakeHelpRedirect title="the 501(c)(3) application" target={target} />
}
