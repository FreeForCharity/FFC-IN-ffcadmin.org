import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import ExpectationsCallout from '@/components/ExpectationsCallout'
import FocusStatement from '@/components/FocusStatement'
import { getSetupGuide } from '@/data/setup-guides'
import applicationPrerequisites from '@/data/application-prerequisites.json'
import {
  ACCEPT_INVITATION_PATH,
  GITHUB_INVITE_GUIDANCE,
  REVIEW_TIME,
  SUPPORT_LINE,
} from '@/data/charity-messaging'

export const metadata: Metadata = {
  title: 'Charity Prerequisites — Start Here',
  description:
    'Free For Charity gives your nonprofit a free domain, professional email, a website, design, and training — not just a site. Here is the prerequisite path: check eligibility, set up the accounts every charity needs, then apply on freeforcharity.org.',
  keywords:
    'free nonprofit website, free charity domain, free nonprofit email, 501c3 prerequisites, charity application requirements, Free For Charity apply, nonprofit onboarding',
  alternates: { canonical: 'https://ffcadmin.org/charity-prerequisites/' },
}

/** What FFC provides — the value is far more than a website. */
const VALUE = [
  {
    icon: '🌐',
    title: 'A free domain',
    body: 'A domain of your own (for example, yourcharity.org), registered and managed for you.',
  },
  {
    icon: '✉️',
    title: 'Professional email',
    body: 'Microsoft 365 or Google Workspace mailboxes on your domain, for 501(c)(3) charities. Free once the IRS approves your 501(c)(3). Before that, you pay the public price.',
  },
  {
    icon: '💻',
    title: 'A professional website',
    body: 'A fast, secure, accessible site you can edit yourself with AI.',
  },
  {
    icon: '🎨',
    title: 'Design & brand',
    body: 'Canva Pro brand kit, social templates, and marketing collateral.',
  },
  {
    icon: '📈',
    title: 'Analytics & SEO',
    body: 'GA4, Microsoft Clarity, and the basics of being found online.',
  },
  {
    icon: '🤝',
    title: 'Volunteers & software',
    body: 'Trained volunteers plus access to donated software via TechSoup & Goodstack.',
  },
]

/** Eligibility gates (summarized from the application prerequisites inventory). */
const ELIGIBILITY = [
  {
    title: 'A 501(c)(3) — or on the pre-501(c)(3) track',
    body: 'Recognized public charities qualify; FFC looks them up by EIN in the IRS database and on donor-research sites such as Candid. Forming organizations, including any still waiting on their IRS determination, start on the pre-501(c)(3) track.',
  },
  {
    title: 'A lawful US resident, applying from the US',
    body: 'The application is done by a lawful US resident who is in the US (citizenship isn’t required), from a US internet connection with any VPN switched off. FFC’s fraud screening holds applications from outside the US or behind a VPN.',
  },
  {
    title: 'Under $1M in annual revenue',
    body: 'A hard gate, measured per year. FFC focuses on the smaller charities that need the most help, and asks you for no financial information.',
  },
  {
    title: 'Not primarily funded by federal grants',
    body: 'A requirement, not just a priority: organizations that get most of their funding from federal grants or contracts are not eligible. Having some federal grant funding doesn’t rule you out.',
  },
  {
    title: 'Three named officers',
    body: 'A Chair or President, a Secretary and a Treasurer, each with a personal LinkedIn profile and their own phone number and email. The applicant adds them; FFC doesn’t ask each one separately.',
  },
  {
    title: 'A US city and state for your website',
    body: 'Your footer always shows your city and state. A public street address is optional. Never use a volunteer’s home.',
  },
  {
    title: 'Fiscally sponsored? Your sponsor applies',
    body: 'Your sponsor applies for you on the 501(c)(3) form. Your project applies as well only if it is also seeking its own 501(c)(3). A chapter of a larger group? Talk with us before you apply.',
  },
  {
    title: 'Candid Gold (501(c)(3) track)',
    body: 'A Candid (GuideStar) Gold seal is required before you apply. Your finances go to Candid, not to FFC. A new charity with no money in or out yet can report 0.',
  },
]

/** Core personal prerequisites every applicant sets up (drawn from the setup guides). */
const PERSONAL_PREREQS = [
  'github-account',
  'multi-factor-authentication',
  'password-manager',
  'ai-assistant',
  'linkedin',
  'facebook',
  'cloud-storage-scanning',
  'canva',
  'candid',
]

/** Organizational prerequisites that come once the charity is recognized. */
const ORG_PREREQS = [
  'candid-organization',
  'zeffy-organization',
  'idealist-organization',
  'techsoup',
  'goodstack',
  'canva-organization',
]

type Requirement = 'required' | 'optional' | 'not-asked'
type TrackKey = '501c3' | 'pre501c3'
type TrackEntry = { requirement: string; fieldGuide: string }
type PrerequisiteItem = {
  key: string
  label: string
  what: string
  guides: string[]
} & Record<TrackKey, TrackEntry>

/** Synced from freeforcharity.org by scripts/sync-application-prerequisites.mjs. */
const APPLICATION_ITEMS = applicationPrerequisites.items as PrerequisiteItem[]
const TRACKS: { key: TrackKey; name: string }[] = [
  { key: '501c3', name: '501(c)(3)' },
  { key: 'pre501c3', name: 'Pre-501(c)(3)' },
]

const REQUIREMENT_STYLE: Record<Requirement, { label: string; className: string }> = {
  required: { label: 'Required', className: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
  optional: { label: 'Optional', className: 'bg-gray-50 text-gray-700 border-gray-200' },
  'not-asked': { label: 'Not asked', className: 'bg-white text-gray-500 border-gray-200' },
}

function RequirementCell({ entry, trackName }: { entry: TrackEntry; trackName: string }) {
  const style = REQUIREMENT_STYLE[entry.requirement as Requirement] ?? REQUIREMENT_STYLE.optional
  const badge = (
    <span
      className={`inline-block rounded-full border px-2 py-0.5 text-xs font-semibold ${style.className}`}
    >
      {style.label}
    </span>
  )
  if (entry.requirement === 'not-asked') return badge
  return (
    <span className="flex flex-col items-start gap-1">
      {badge}
      <a
        href={entry.fieldGuide}
        target="_blank"
        rel="noopener noreferrer"
        className="text-xs text-blue-700 underline hover:text-blue-900"
      >
        See the {trackName} field
      </a>
    </span>
  )
}

function ApplicationChecklist() {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
      <table className="min-w-full text-left text-sm">
        <caption className="sr-only">What the charity application asks for, by track</caption>
        <thead className="bg-gray-50 text-gray-700">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold">
              What the application asks for
            </th>
            {TRACKS.map((t) => (
              <th key={t.key} scope="col" className="px-4 py-3 font-semibold whitespace-nowrap">
                {t.name}
              </th>
            ))}
            <th scope="col" className="px-4 py-3 font-semibold">
              How to set it up
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {APPLICATION_ITEMS.map((item) => (
            <tr key={item.key} id={`prereq-${item.key}`}>
              <th scope="row" className="px-4 py-3 align-top font-normal">
                <span className="block font-semibold text-gray-900">{item.label}</span>
                <span className="block text-gray-600">{item.what}</span>
              </th>
              {TRACKS.map((t) => (
                <td key={t.key} className="px-4 py-3 align-top">
                  <RequirementCell entry={item[t.key]} trackName={t.name} />
                </td>
              ))}
              <td className="px-4 py-3 align-top">
                {item.guides
                  .map((slug) => getSetupGuide(slug))
                  .filter((g): g is NonNullable<typeof g> => Boolean(g))
                  .map((g) => (
                    <Link
                      key={g.slug}
                      href={`/guides/${g.slug}`}
                      className="block text-blue-700 underline hover:text-blue-900"
                    >
                      {g.shortTitle}
                    </Link>
                  ))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function GuideChips({ slugs }: { slugs: string[] }) {
  const guides = slugs
    .map((s) => getSetupGuide(s))
    .filter((g): g is NonNullable<typeof g> => Boolean(g))
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
      {guides.map((g) => (
        <Link
          key={g.slug}
          href={`/guides/${g.slug}`}
          className="group flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-3 hover:shadow-md hover:border-gray-300 transition-all"
        >
          <span className="text-2xl" aria-hidden="true">
            {g.icon}
          </span>
          <span className="min-w-0 flex-1 text-sm font-semibold text-gray-900 group-hover:text-blue-700">
            {g.shortTitle}
          </span>
          <span className="text-gray-300 group-hover:text-blue-600" aria-hidden="true">
            →
          </span>
        </Link>
      ))}
    </div>
  )
}

export default function CharityPrerequisitesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Charity Prerequisites' }]} />

      {/* Hero */}
      <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-violet-700 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center mb-4">
            <span className="text-5xl mr-4" aria-hidden="true">
              🏛️
            </span>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold">Start here: prepare your charity</h1>
              <p className="text-blue-100 text-sm mt-1">
                Free domain, email, website — and the tools and training to run them
              </p>
            </div>
          </div>
          <p className="text-blue-50 text-lg max-w-3xl">
            Free For Charity gives your nonprofit much more than a website — a free domain,
            professional email, a site you can edit yourself, design, analytics, donated software,
            and trained volunteers. This page is the <strong>prerequisite path</strong>: confirm
            you&apos;re eligible, set up the accounts every charity needs, then apply.
          </p>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* What you get */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">What Free For Charity provides</h2>
          <p className="text-gray-600 text-sm mb-6 max-w-3xl">
            Most charities find us for the free domain, email, and website — but the value goes
            further. See the full list on{' '}
            <Link href="/what-ffc-delivers" className="text-blue-700 underline hover:text-blue-900">
              What FFC Delivers
            </Link>
            .
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {VALUE.map((v) => (
              <div key={v.title} className="bg-white rounded-xl border border-gray-200 p-5">
                <span className="text-2xl" aria-hidden="true">
                  {v.icon}
                </span>
                <h3 className="text-base font-bold text-gray-900 mt-2">{v.title}</h3>
                <p className="text-sm text-gray-600 mt-1">{v.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Step 1: Eligibility */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-1">1. Check you&apos;re eligible</h2>
          <p className="text-gray-600 text-sm mb-6 max-w-3xl">
            FFC focuses on smaller US charities. The core gates:
          </p>
          <div className="bg-emerald-50 rounded-xl border border-emerald-200 border-l-4 border-l-emerald-500 p-5 mb-4">
            <h3 className="text-base font-bold text-gray-900">Every kind of charity is welcome</h3>
            <FocusStatement className="text-sm text-gray-700 mt-1" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ELIGIBILITY.map((e) => (
              <div
                key={e.title}
                className="bg-white rounded-xl border border-gray-200 border-l-4 border-l-blue-500 p-5"
              >
                <h3 className="text-base font-bold text-gray-900">{e.title}</h3>
                <p className="text-sm text-gray-600 mt-1">{e.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Step 2: Personal prerequisites */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-1">
            2. Set up your personal accounts
          </h2>
          <p className="text-gray-600 text-sm mb-6 max-w-3xl">
            Everything at FFC is run by <strong>real people, not anonymous logins</strong>. The
            applicant (and each board member where it applies) sets up these accounts — each has a
            standalone, every-step guide. See them all on the{' '}
            <Link href="/guides" className="text-blue-700 underline hover:text-blue-900">
              Account &amp; Tool Setup
            </Link>{' '}
            hub.
          </p>
          <GuideChips slugs={PERSONAL_PREREQS} />
          <p className="text-gray-600 text-sm mt-4 max-w-3xl">
            Your GitHub username goes on the application as the <strong>website maintainer</strong>.
            Also create the organization&apos;s <strong>starting email address</strong> for its
            email track — a Gmail address for Google Workspace, or an Outlook.com address for
            Microsoft 365, not both — and make it recoverable. It&apos;s used to sign up for each
            service and to recover accounts later. The application itself asks for your GitHub
            username and each officer&apos;s LinkedIn profile, and you need a Facebook login to make
            your charity&apos;s Page. You&apos;ll use the other accounts as we set up your website
            and email.
          </p>

          <h3 id="application-checklist" className="text-lg font-bold text-gray-900 mt-8 mb-1">
            What the application asks for
          </h3>
          <p className="text-gray-600 text-sm mb-4 max-w-3xl">
            This list comes straight from the application on freeforcharity.org, so it always
            matches the form. Each row says whether your track requires it and links to the field
            that asks for it.
          </p>
          <ApplicationChecklist />
        </section>

        {/* Step 3: Organizational prerequisites */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-1">
            3. Organizational setup (once recognized)
          </h2>
          <p className="text-gray-600 text-sm mb-6 max-w-3xl">
            You can set up the organization&apos;s <strong>Zeffy</strong> (donations) account as
            soon as you have an EIN and a bank account in its name. After 501(c)(3) recognition, set
            up <strong>Idealist</strong> (volunteers) and earn a <strong>Candid Gold</strong> seal.
            All three are required for 501(c)(3)s and optional for pre-501(c)(3) groups. Every
            501(c)(3) must also be validated on <strong>TechSoup</strong>, because that is how you
            get QuickBooks. The application doesn&apos;t ask about it, so please do it before you
            apply. Groups still waiting on the IRS do it once they are approved. You don&apos;t need
            these to apply, but your charity will want them too: <strong>Goodstack</strong>{' '}
            (Microsoft, Google for Nonprofits, Canva and more) and <strong>Canva</strong>. Charity
            email comes later, once your website and domain are live.
          </p>
          <GuideChips slugs={ORG_PREREQS} />
        </section>

        {/* Step 4: Apply */}
        {/* What we ask in return */}
        <section className="mb-12">
          <ExpectationsCallout audience="charity" />
        </section>

        <section className="mb-12">
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 border-l-4 border-l-emerald-500 p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">4. Apply</h2>
            <p className="text-gray-700 text-sm mb-5 max-w-3xl">
              Most charities find and apply to Free For Charity on the main{' '}
              <strong>freeforcharity.org</strong> website. Start there — your application is
              submitted and tracked in FFC&apos;s client portal, the system of record for your whole
              journey. By applying, you agree to the{' '}
              <Link
                href="/terms-of-service#section-18"
                className="text-blue-700 underline hover:text-blue-900"
              >
                Terms of Service
              </Link>{' '}
              (Section 18 covers supported charities, including the full-stack commitment).
            </p>
            <div className="rounded-lg bg-gray-50 border border-gray-200 p-4 mb-5 max-w-3xl">
              <h3 className="text-sm font-bold text-gray-900 mb-2">
                What happens after you apply — the gated journey, in order
              </h3>
              <ol className="list-decimal list-inside space-y-1 text-sm text-gray-700">
                <li>
                  <strong>Your application is fully approved</strong> — with complete, validated
                  data (including your organization&apos;s Facebook and LinkedIn Pages). Review
                  happens {REVIEW_TIME}.
                </li>
                <li>
                  <strong>You accept a GitHub invitation</strong> to your website&apos;s repository.{' '}
                  {GITHUB_INVITE_GUIDANCE}{' '}
                  <Link
                    href={ACCEPT_INVITATION_PATH}
                    className="text-blue-700 underline hover:text-blue-900"
                  >
                    How to accept it
                  </Link>
                  .
                </li>
                <li>
                  <strong>We build your website from what you wrote on the application</strong> and
                  check it on its free GitHub Pages URL — no custom domain yet. There is no second
                  application.
                </li>
                <li>
                  <strong>We email you a preview link</strong> — review your site and send any
                  changes through a ticket in your client area.
                </li>
                <li>
                  <strong>Only then is your domain registered</strong> (or transferred) and pointed
                  at the validated site — followed by professional email.
                </li>
              </ol>
              <p className="text-xs text-gray-500 mt-2">
                Each gate builds on the last — proving the site works before any money is spent on a
                domain protects both your time and FFC&apos;s donor funds.
              </p>
              <p className="text-sm text-gray-700 mt-3">{SUPPORT_LINE}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://freeforcharity.org/501c3/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors text-sm"
              >
                Apply (501c3) at freeforcharity.org
              </a>
              <a
                href="https://freeforcharity.org/pre501c3/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors text-sm"
              >
                Pre-501(c)(3) track
              </a>
            </div>
          </div>
        </section>

        {/* After onboarding */}
        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-3">After FFC builds your site</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link
              href="/site-owner"
              className="group flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 hover:shadow-md transition-all"
            >
              <span className="text-2xl" aria-hidden="true">
                🌱
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold text-gray-900 group-hover:text-emerald-700">
                  Edit My Charity Website
                </span>
                <span className="block text-sm text-gray-600">
                  Keep your site current yourself — in plain English, no coding.
                </span>
              </span>
              <span className="text-gray-300 group-hover:text-emerald-600" aria-hidden="true">
                →
              </span>
            </Link>
            <Link
              href="/get-involved"
              className="group flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 hover:shadow-md transition-all"
            >
              <span className="text-2xl" aria-hidden="true">
                🚀
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold text-gray-900 group-hover:text-blue-700">
                  Volunteer with FFC
                </span>
                <span className="block text-sm text-gray-600">
                  Help build and run sites for other charities.
                </span>
              </span>
              <span className="text-gray-300 group-hover:text-blue-600" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </section>
      </main>
    </div>
  )
}
