import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import ExpectationsCallout from '@/components/ExpectationsCallout'
import TrackPrerequisites from '@/components/TrackPrerequisites'
import { FFC_SMS_DISPLAY, FFC_SMS_HREF, VOLUNTEER_FORM_URL } from '@/data/volunteer-signup'
import { VOLUNTEER_ROLES, getVolunteerRole, recruitingUrl } from '@/data/volunteer-roles'

export function generateStaticParams() {
  return VOLUNTEER_ROLES.map((r) => ({ role: r.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ role: string }>
}): Promise<Metadata> {
  const { role: slug } = await params
  const role = getVolunteerRole(slug)
  if (!role) return {}
  return {
    title: `Start Here: ${role.title}`,
    description: `Your first steps in this Free For Charity role: accounts to set up, training to follow, and how to get your first task. ${role.tagline}.`,
    keywords: role.keywords,
    alternates: { canonical: `https://ffcadmin.org/volunteer/${role.slug}/` },
  }
}

export default async function VolunteerRolePage({ params }: { params: Promise<{ role: string }> }) {
  const { role: slug } = await params
  const role = getVolunteerRole(slug)
  if (!role) return null

  return (
    <div className="min-h-screen bg-gray-50">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Volunteer', href: '/volunteer' },
          { label: role.title },
        ]}
      />

      {/* Hero */}
      <div className={`bg-gradient-to-r ${role.gradient} text-white py-16 px-4 sm:px-6 lg:px-8`}>
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center mb-4">
            <span className="text-5xl mr-4" aria-hidden="true">
              {role.icon}
            </span>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide">Start here</p>
              <h1 className="text-3xl md:text-4xl font-bold">{role.title}</h1>
              <p className="text-white/90 text-sm mt-1">{role.tagline}</p>
            </div>
          </div>
          <p className="text-white/90 text-lg max-w-3xl">{role.intro}</p>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Recruiting lives on freeforcharity.org; this page is for people who have said yes. */}
        <aside
          aria-label="Not signed up yet?"
          className="rounded-xl border border-blue-200 bg-blue-50 p-5 mb-8 text-sm text-gray-800"
        >
          <strong>Not signed up yet?</strong> This page is for volunteers who are ready to begin.{' '}
          <a
            href={recruitingUrl(role.slug)}
            className="font-semibold text-blue-700 underline hover:text-blue-900"
          >
            Read about the role and sign up on freeforcharity.org
          </a>
          .
        </aside>

        <section className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Your first steps</h2>
          <ol className="list-decimal pl-5 space-y-4 text-sm text-gray-700">
            <li>
              {role.pathId ? (
                <>
                  <strong>Set up your accounts.</strong> The{' '}
                  <a href="#accounts" className="text-blue-700 underline hover:text-blue-900">
                    list below
                  </a>{' '}
                  links to a step-by-step guide for each one.
                </>
              ) : (
                <>
                  <strong>Pick the work you want to do.</strong> Military volunteers can take{' '}
                  <Link
                    href="/get-involved"
                    className="text-blue-700 underline hover:text-blue-900"
                  >
                    any FFC role
                  </Link>
                  .
                </>
              )}
            </li>
            {role.pathId && (
              <li>
                <strong>Join our GitHub organization.</strong> Sign up on our{' '}
                <a
                  href={VOLUNTEER_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline hover:text-blue-900"
                >
                  volunteer form<span className="sr-only"> (opens Zeffy in a new tab)</span>
                </a>{' '}
                with your GitHub username, if you haven&apos;t yet. Then{' '}
                <Link
                  href="/site-owner/accept-invitation#organization"
                  className="text-blue-700 underline hover:text-blue-900"
                >
                  accept the invitation
                </Link>{' '}
                GitHub emails you. Every volunteer does, even if you never edit a website, because
                our shared task list is there.
              </li>
            )}
            <li>
              <strong>{role.pathId ? 'Work through the training.' : 'Learn how it counts.'}</strong>{' '}
              {role.pathId
                ? 'It is free and self-paced, and you can start contributing before you finish it.'
                : 'See what the medal requires and how to record your hours.'}
              <Link
                href={role.startHref}
                className="mt-3 flex w-fit items-center justify-center px-6 py-3 bg-gray-900 text-white rounded-lg font-semibold hover:bg-gray-800 transition-colors"
              >
                {role.startLabel}
              </Link>
            </li>
            <li>
              <strong>Ask for your first task.</strong> Text FFC at{' '}
              <a
                href={FFC_SMS_HREF}
                className="text-blue-700 underline hover:text-blue-900 whitespace-nowrap"
              >
                {FFC_SMS_DISPLAY}
              </a>{' '}
              when you are ready, or any time you are stuck.
            </li>
          </ol>
        </section>

        {/* Account prerequisites (shared with the matching track) */}
        {role.pathId && (
          <div id="accounts" className="scroll-mt-20">
            <TrackPrerequisites pathId={role.pathId} accent="blue" />
          </div>
        )}

        <section className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">What you&apos;ll do</h2>
          <ul className="space-y-2 text-sm text-gray-700">
            {role.responsibilities.map((r) => (
              <li key={r} className="flex items-start">
                <span className="text-emerald-600 mr-2 mt-0.5" aria-hidden="true">
                  &#10003;
                </span>
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* What we ask of volunteers */}
        <ExpectationsCallout audience="volunteer" className="mb-8" />

        {/* Other roles */}
        <section className="bg-white rounded-xl shadow-lg p-6 md:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Other roles</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {VOLUNTEER_ROLES.filter((r) => r.slug !== role.slug).map((r) => (
              <Link
                key={r.slug}
                href={`/volunteer/${r.slug}`}
                className="flex items-center p-2 rounded-lg hover:bg-gray-50 transition-colors group"
              >
                <span className="text-xl mr-3" aria-hidden="true">
                  {r.icon}
                </span>
                <span className="text-sm font-semibold text-gray-900 group-hover:text-blue-700">
                  {r.title}
                </span>
              </Link>
            ))}
          </div>
          <p className="mt-4 text-sm text-gray-600">
            Not sure?{' '}
            <Link href="/get-involved" className="text-blue-600 underline hover:text-blue-800">
              See all volunteer tracks
            </Link>{' '}
            or{' '}
            <Link href="/site-owner" className="text-blue-600 underline hover:text-blue-800">
              edit your own charity&apos;s site
            </Link>
            .
          </p>
        </section>
      </main>
    </div>
  )
}
