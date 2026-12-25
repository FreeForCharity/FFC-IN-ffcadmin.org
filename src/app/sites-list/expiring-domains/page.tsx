import { Metadata } from 'next'
import { FFC_CLIENT_AREA_URL, FFC_HELP_FOR_CHARITIES_URL } from '@/data/charity-messaging'
import { EXPIRING_DOMAINS, todayInStateCollege } from '@/data/expiring-domains'
import { ViewNav } from '../PersonaView'
import ExpiringDomainsList from './ExpiringDomainsList'

export const metadata: Metadata = {
  alternates: { canonical: 'https://ffcadmin.org/sites-list/expiring-domains/' },
  title: 'Domains FFC Plans to Let Expire',
  description:
    'Domain names Free For Charity no longer needs and is offering to other charities before they expire, with the last day to ask for each one.',
  // Kept out of search engines (and so out of the sitemap and site search): a
  // searchable list of lapsing charity names is what people who grab expired
  // names to pose as the old charity look for. FFC shares the link instead.
  robots: { index: false, follow: true },
}

const STEPS = [
  {
    title: 'FFC checks with the group',
    text: 'FFC confirms that the group that used the name has closed or no longer wants it.',
  },
  {
    title: 'The group can keep it',
    text: 'FFC offers to move the name to the group’s own account.',
  },
  {
    title: 'The name is listed here',
    text: 'Other charities can ask for it until the last day shown.',
  },
  {
    title: 'It moves or it expires',
    text: 'FFC passes the name to a charity that asked, or turns off renewal and lets it run out.',
  },
]

export default function ExpiringDomainsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-teal-700 to-slate-800 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">Domains FFC Plans to Let Expire</h1>
          <p className="text-teal-100 text-lg max-w-3xl">
            Free For Charity pays to renew these names, and the groups that used them no longer need
            them. If one would suit your charity, ask for it before it expires.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <ViewNav current="/sites-list/expiring-domains" />

        <section className="bg-white p-6 rounded-lg shadow-md mb-8 border border-gray-200">
          <h2 className="text-xl font-bold text-ffc-teal-dark mb-3">Domains on offer</h2>
          <ExpiringDomainsList domains={EXPIRING_DOMAINS} today={todayInStateCollege()} />
          <p className="mt-4 text-xs text-gray-500">
            Expiry dates come from the domain registry, not from FFC’s billing system. FFC’s domains
            renew by themselves about a month before they expire, so the last day to ask comes
            earlier.
          </p>
        </section>

        <section className="bg-white p-6 rounded-lg shadow-md mb-8 border border-gray-200">
          <h2 className="text-xl font-bold text-ffc-teal-dark mb-3">How to ask for one</h2>
          <p className="text-gray-700 mb-3">
            Open a support ticket in the{' '}
            <a href={FFC_CLIENT_AREA_URL} className="text-blue-600 underline">
              FFC client area
            </a>{' '}
            with the domain in the subject line, and tell us:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-gray-700 mb-3">
            <li>your charity’s legal name and EIN</li>
            <li>what you would use the name for</li>
          </ul>
          <p className="text-gray-700 mb-3">
            FFC reviews each request before a name moves, and asking doesn’t reserve it. A name
            can’t be used to pose as the group that had it before or to raise money in that group’s
            name.
          </p>
          <p className="text-gray-700">
            New to FFC? See{' '}
            <a href={FFC_HELP_FOR_CHARITIES_URL} className="text-blue-600 underline">
              how FFC helps charities
            </a>
            . If one of these names was yours and you still want it, open a ticket and say so. You
            come first.
          </p>
        </section>

        <section className="bg-white p-6 rounded-lg shadow-md mb-8 border border-gray-200">
          <h2 className="text-xl font-bold text-ffc-teal-dark mb-3">How a name gets here</h2>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.title} className="text-sm text-gray-700">
                <strong className="block text-gray-900 mb-1">
                  {i + 1}. {s.title}
                </strong>
                {s.text}
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-gray-600">
            Names in the first two steps aren’t published, because a group that hasn’t answered may
            still be running.
          </p>
        </section>
      </div>
    </div>
  )
}
