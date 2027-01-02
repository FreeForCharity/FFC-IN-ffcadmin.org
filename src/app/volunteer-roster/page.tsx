import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import {
  ROSTER_GENERATED_AT,
  formatMonth,
  githubPrLinks,
  githubProfileUrl,
  githubRepoUrl,
  rosterTotals,
  totalPrs,
  listedVolunteers,
  type GithubVolunteer,
} from '@/data/github-volunteers'

export const metadata: Metadata = {
  title: 'Volunteer Roster',
  description:
    'Every volunteer and outside contributor who has opened pull requests in Free For Charity repositories, with links to their GitHub profiles and work.',
  keywords:
    'volunteer roster, GitHub volunteers, nonprofit volunteers, Free For Charity contributors, charity site managers',
  alternates: {
    canonical: 'https://ffcadmin.org/volunteer-roster/',
  },
}

const MAX_REPOS_SHOWN = 3

function RosterTable({ people, caption }: { people: GithubVolunteer[]; caption: string }) {
  return (
    <div className="overflow-x-auto bg-white rounded-xl shadow border border-gray-200">
      <table className="min-w-full text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-gray-100 text-left text-gray-700">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold">
              GitHub
            </th>
            <th scope="col" className="px-4 py-3 font-semibold text-right">
              PRs
            </th>
            <th scope="col" className="px-4 py-3 font-semibold text-right">
              Merged
            </th>
            <th scope="col" className="px-4 py-3 font-semibold">
              Repositories
            </th>
            <th scope="col" className="px-4 py-3 font-semibold">
              Active
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {people.map((v) => (
            <tr key={v.login} className="align-top">
              <th scope="row" className="px-4 py-3 font-medium text-gray-900">
                <a
                  href={githubProfileUrl(v.login)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline hover:text-blue-900"
                >
                  @{v.login}
                </a>
                <ul className="mt-0.5 space-y-0.5">
                  {githubPrLinks(v).map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${link.label} by @${v.login}`}
                        className="text-xs font-normal text-gray-600 underline hover:text-gray-900"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </th>
              <td className="px-4 py-3 text-right tabular-nums">
                {totalPrs(v)}
                {v.agentPrs > 0 && (
                  <div className="text-xs text-gray-500">{v.agentPrs} via Copilot</div>
                )}
              </td>
              <td className="px-4 py-3 text-right tabular-nums">{v.merged}</td>
              <td className="px-4 py-3">
                <ul className="space-y-0.5">
                  {v.repos.slice(0, MAX_REPOS_SHOWN).map((repo) => (
                    <li key={repo}>
                      <a
                        href={githubRepoUrl(repo)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-700 underline hover:text-gray-900 break-all"
                      >
                        {repo}
                      </a>
                    </li>
                  ))}
                  {v.repos.length > MAX_REPOS_SHOWN && (
                    <li className="text-xs text-gray-500">
                      and {v.repos.length - MAX_REPOS_SHOWN} more
                    </li>
                  )}
                </ul>
              </td>
              <td className="px-4 py-3 whitespace-nowrap text-gray-700">
                {v.firstPr === v.lastPr
                  ? formatMonth(v.firstPr)
                  : `${formatMonth(v.firstPr)} – ${formatMonth(v.lastPr)}`}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function VolunteerRosterPage() {
  const totals = rosterTotals()
  const ffc = listedVolunteers('ffc')
  const charity = listedVolunteers('charity')
  const outside = listedVolunteers('outside')
  const unlisted = totals.contributors - ffc.length - charity.length - outside.length

  return (
    <div className="min-h-screen bg-gray-50">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Volunteer Roster' }]} />

      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">Volunteer Roster</h1>
          <p className="text-blue-50 text-lg max-w-3xl">
            Everyone who has done the work in Free For Charity&apos;s GitHub, whether they volunteer
            with FFC or manage their own charity&apos;s site with our system. Each name links to
            their GitHub profile and pull requests.
          </p>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <section className="mb-12" aria-label="Roster totals">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { value: totals.volunteers, label: 'Volunteers' },
              { value: totals.ffc, label: 'FFC volunteers and board' },
              { value: totals.charity, label: 'Charity-side site managers' },
              { value: totals.outside, label: 'Outside contributors' },
              { value: totals.merged.toLocaleString('en-US'), label: 'Pull requests merged' },
            ].map((s) => (
              <div
                key={s.label}
                className="bg-white rounded-xl shadow border border-gray-200 p-6 text-center"
              >
                <div className="text-3xl font-bold text-gray-900">{s.value}</div>
                <div className="text-sm text-gray-600 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-3">
            Counted from pull requests in public FreeForCharity repositories, as of{' '}
            {ROSTER_GENERATED_AT}. Outside contributors are counted separately from volunteers, and
            the merged total covers everyone listed. The founder and automated bots are not
            included.
            {unlisted > 0 &&
              ` ${unlisted} ${unlisted === 1 ? 'person is' : 'people are'} counted but not named.`}
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">FFC volunteers and board</h2>
          <p className="text-gray-600 text-sm mb-4">
            People who volunteer with Free For Charity across many charities&apos; sites and our
            shared templates and tools.
          </p>
          <RosterTable people={ffc} caption="FFC volunteers and board members" />
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Charity-side site managers</h2>
          <p className="text-gray-600 text-sm mb-4">
            People who keep their own charity&apos;s website up to date using FFC&apos;s system.
            They do the same work as any volunteer, so we count them too.
          </p>
          <RosterTable people={charity} caption="Charity-side site managers" />
        </section>

        {outside.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Outside contributors</h2>
            <p className="text-gray-600 text-sm mb-4">
              Developers with no other tie to FFC who found an issue and sent a fix. We count them
              on their own, apart from volunteers.
            </p>
            <RosterTable people={outside} caption="Outside contributors" />
          </section>
        )}

        <section className="bg-white rounded-xl shadow p-6 border border-gray-200 text-sm text-gray-700">
          <h2 className="text-lg font-bold text-gray-900 mb-2">How this roster is counted</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>Each pull request counts for the person who opened it.</li>
            <li>
              Pull requests the Copilot coding agent opened count for the person who asked for them.
            </li>
            <li>
              Badges and access levels are on the{' '}
              <Link href="/recognition" className="text-blue-600 underline hover:text-blue-800">
                Recognition
              </Link>{' '}
              page. To join the roster,{' '}
              <Link href="/get-involved" className="text-blue-600 underline hover:text-blue-800">
                start contributing
              </Link>
              .
            </li>
          </ul>
        </section>
      </main>
    </div>
  )
}
