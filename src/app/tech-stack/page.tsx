import Link from 'next/link'
import type { Metadata } from 'next'
import NonprofitCallout from '@/components/NonprofitCallout'
import { SUPPORT_LINE } from '@/data/charity-messaging'
import {
  AGENT_HELP,
  AGENT_RULES,
  JOBS,
  LAST_CHECKED,
  LEAVING,
  PAGE_HISTORY,
  PLANNED,
  TOOLS,
  toolsWithSeveralJobs,
  type Job,
  type OwnToolId,
} from '@/data/own-tech-stack'
import catalog from '@/data/workflow-catalog.json'

export const metadata: Metadata = {
  title: 'How FFC Runs Its Own Systems',
  description:
    'The tools Free For Charity itself runs on, job by job: AI agents first, then websites, domains, automations, support, donations, volunteers, statistics, testing and backups.',
  keywords:
    'nonprofit technology, AI agents, charity websites, GitHub, Cloudflare, Microsoft 365, Zeffy, WHMCS, volunteer web development',
  alternates: { canonical: 'https://ffcadmin.org/tech-stack/' },
}

const linkClass = 'text-blue-700 underline hover:text-blue-900'

/** An internal path uses next/link, so it respects basePath. Anything else is a plain link. */
function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return href.startsWith('/') ? (
    <Link href={href} className={linkClass}>
      {children}
    </Link>
  ) : (
    <a href={href} className={linkClass}>
      {children}
    </a>
  )
}

/** A tool's guide is linked once, in the first job that uses it. */
function firstJobUsing(tool: OwnToolId) {
  return JOBS.find((job) => job.uses.some((use) => use.tool === tool))?.id
}

function JobSection({ job }: { job: Job }) {
  return (
    <section
      id={job.id}
      aria-labelledby={`${job.id}-title`}
      className="scroll-mt-24 pt-8 not-first:border-t not-first:border-gray-200"
    >
      <h2 id={`${job.id}-title`} className="text-2xl font-bold text-gray-900">
        {job.title}
      </h2>
      <p className="mt-2 text-gray-700">{job.summary}</p>

      {job.id === 'ai-agents' && (
        <ul className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {AGENT_HELP.map((help) => (
            <li key={help.title} className="rounded-lg border border-indigo-200 bg-indigo-50 p-3">
              <p className="font-semibold text-indigo-900">{help.title}</p>
              <p className="mt-1 text-sm text-gray-700">{help.text}</p>
            </li>
          ))}
        </ul>
      )}

      <ul className="mt-4 divide-y divide-gray-200 border-y border-gray-200">
        {job.uses.map((use) => {
          const tool = TOOLS[use.tool]
          return (
            <li key={use.tool} className="py-3 md:flex md:gap-4">
              <p className="font-semibold text-gray-900 md:w-52 md:shrink-0">
                {tool.name}
                {use.note && (
                  <span className="ml-2 inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-900">
                    {use.note}
                  </span>
                )}
              </p>
              <p className="text-gray-700">
                {use.does}
                {tool.guide && firstJobUsing(use.tool) === job.id && (
                  <>
                    {' '}
                    <Link
                      href={tool.guide}
                      className={`${linkClass} whitespace-nowrap`}
                      aria-label={`${tool.name} guide`}
                    >
                      Guide
                    </Link>
                  </>
                )}
              </p>
            </li>
          )
        })}
      </ul>

      {job.agents && (
        <p className="mt-4 rounded-lg border-l-4 border-indigo-500 bg-indigo-50 p-4 text-gray-800">
          <strong className="text-indigo-900">What AI agents do here:</strong> {job.agents}
        </p>
      )}

      {job.id === 'ai-agents' && (
        <div className="mt-5">
          <h3 className="text-lg font-semibold text-gray-900">The rules our agents follow</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-gray-700">
            {AGENT_RULES.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
        </div>
      )}

      {job.links && (
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {job.links.map((link) => (
            <li key={link.href}>
              <TextLink href={link.href}>
                {link.href === '/automation'
                  ? `See all ${catalog.workflows.length} workflows`
                  : link.label}
              </TextLink>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default function TechStack() {
  const [agents, ...otherJobs] = JOBS

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-12 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <h1 className="text-3xl font-bold md:text-4xl">How FFC runs its own systems</h1>
          <p className="mt-3 max-w-3xl text-lg text-blue-50">
            The tools Free For Charity uses to look after its charities, and what each one does.
          </p>
          <p className="mt-3 text-sm text-blue-100">Last checked {LAST_CHECKED}</p>
        </div>
      </div>

      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="mb-6 rounded-xl border border-blue-200 bg-blue-50 p-4 text-gray-900">
          <strong>Looking for tools for your charity?</strong> See the{' '}
          <TextLink href="https://freeforcharity.org/techstack/">
            Free For Charity tech stack
          </TextLink>
          . This page is the record of what FFC itself runs.
        </p>

        <div className="rounded-xl bg-white p-5 shadow-lg md:p-8">
          <section
            aria-labelledby="at-a-glance"
            className="rounded-xl border-2 border-indigo-300 bg-indigo-50 p-4 md:p-6"
          >
            <h2 id="at-a-glance" className="text-2xl font-bold text-gray-900">
              Everything at a glance
            </h2>
            <p className="mt-1 text-gray-700">Pick a job to see how we do it.</p>

            <a
              href={`#${agents.id}`}
              className="group mt-4 block rounded-lg bg-indigo-700 p-4 text-white hover:bg-indigo-800"
            >
              <span className="block text-lg font-semibold underline">{agents.title}</span>
              <span className="mt-1 block text-indigo-50">
                {agents.uses.map((use) => TOOLS[use.tool].name).join(' · ')}
              </span>
              <span className="mt-1 block text-sm text-indigo-100">
                They help with every job below.
              </span>
            </a>

            <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {otherJobs.map((job) => (
                <li key={job.id}>
                  <a
                    href={`#${job.id}`}
                    className="block h-full rounded-lg border border-indigo-200 bg-white p-3 hover:border-indigo-500"
                  >
                    <span className="block font-semibold text-blue-700 underline">{job.title}</span>
                    <span className="mt-1 block text-sm text-gray-700">
                      {job.uses.map((use) => TOOLS[use.tool].name).join(' · ')}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="several-jobs" className="mt-8">
            <h2 id="several-jobs" className="text-2xl font-bold text-gray-900">
              One tool, several jobs
            </h2>
            <p className="mt-2 text-gray-700">
              Most of our work runs on a few tools, so there are fewer accounts to look after.
            </p>
            <ul className="mt-4 divide-y divide-gray-200 border-y border-gray-200">
              <li className="py-3 md:flex md:gap-4">
                <p className="font-semibold text-gray-900 md:w-52 md:shrink-0">
                  <a href={`#${agents.id}`} className={linkClass}>
                    {agents.title}
                  </a>
                </p>
                <p className="font-semibold text-indigo-900">All {otherJobs.length} other jobs</p>
              </li>
              {toolsWithSeveralJobs().map(({ id, tool, jobs }) => (
                <li key={id} className="py-3 md:flex md:gap-4">
                  <p className="font-semibold text-gray-900 md:w-52 md:shrink-0">
                    {tool.name}{' '}
                    <span className="font-normal text-gray-600">({jobs.length} jobs)</span>
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-2 md:mt-0">
                    {jobs.map((job) => (
                      <li key={job.id}>
                        <a
                          href={`#${job.id}`}
                          className="inline-block rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm text-blue-800 hover:border-blue-500"
                        >
                          {job.short}
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </section>

          <div className="mt-8 space-y-8">
            {JOBS.map((job) => (
              <JobSection key={job.id} job={job} />
            ))}
          </div>

          <section aria-labelledby="planned" className="mt-10 border-t border-gray-200 pt-8">
            <h2 id="planned" className="text-2xl font-bold text-gray-900">
              Planned, not in use yet
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {PLANNED.map((item) => (
                <li
                  key={item.title}
                  className="rounded-lg border border-dashed border-gray-400 p-4"
                >
                  <p className="font-semibold">
                    <TextLink href={item.href}>{item.title}</TextLink>
                  </p>
                  <p className="mt-1 text-gray-700">{item.text}</p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="leaving" className="mt-10 border-t border-gray-200 pt-8">
            <h2 id="leaving" className="text-2xl font-bold text-gray-900">
              What we are moving away from
            </h2>
            <ul className="mt-4 space-y-2 text-gray-700">
              {LEAVING.map((item) => (
                <li key={item.title}>
                  <strong className="text-gray-900">{item.title}:</strong> {item.text}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-gray-700">
              Older WordPress instructions are kept in the{' '}
              <TextLink href="/legacy-wordpress-administration/wordpress-hosting-techstack">
                WordPress hosting tech stack
              </TextLink>
              .
            </p>
          </section>

          <section
            id="support-model"
            aria-labelledby="support-model-title"
            className="mt-10 scroll-mt-24 rounded-lg border border-yellow-200 bg-yellow-50 p-5"
          >
            <h2 id="support-model-title" className="text-2xl font-bold text-gray-900">
              Get help
            </h2>
            <p className="mt-2 text-gray-700">{SUPPORT_LINE}</p>
          </section>

          <section aria-labelledby="history" className="mt-10">
            <h2 id="history" className="text-lg font-semibold text-gray-900">
              Changes to this page
            </h2>
            <ul className="mt-2 space-y-1 text-sm text-gray-700">
              {PAGE_HISTORY.map((entry) => (
                <li key={entry.date}>
                  <strong>{entry.date}:</strong> {entry.text}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>

      <NonprofitCallout />
    </div>
  )
}
