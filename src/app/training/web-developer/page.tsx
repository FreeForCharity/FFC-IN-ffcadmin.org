import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import TrainingTrack from '@/components/TrainingTrack'
import { getPath, TIER_LABELS, TIER_BLURB } from '@/data/training-modules'

export const metadata: Metadata = {
  title: 'Web Developer Training',
  description:
    'The practitioner path for building and maintaining FFC charity websites with an AI agent: accounts, building with AI, site build & code, content, publishing, security, and the domain/governance fundamentals — hands-on, no certification required.',
  keywords:
    'web developer training, nonprofit website development, Next.js, AI agent development, GitHub workflow, Free For Charity',
  alternates: {
    canonical: 'https://ffcadmin.org/training/web-developer/',
  },
}

export default function WebDeveloperTrainingPage() {
  const path = getPath('web-developer')
  if (!path) return null

  return (
    <div className="min-h-screen bg-gray-50">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Training', href: '/training' },
          { label: 'Web Developer' },
        ]}
      />

      {/* Hero */}
      <div className={`bg-gradient-to-r ${path.gradient} text-white py-16 px-4 sm:px-6 lg:px-8`}>
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center mb-4">
            <span className="text-5xl mr-4" aria-hidden="true">
              {path.icon}
            </span>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold">Web Developer Training</h1>
              <p className="text-blue-50 text-sm mt-1">
                Build &amp; maintain charity websites with your AI agent
              </p>
            </div>
          </div>
          <p className="text-blue-50 text-lg max-w-3xl">{path.intro}</p>
          <div className="mt-6 inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
            <span aria-hidden="true">🔵</span>
            {TIER_LABELS.T2} level — hands-on, no certification required
          </div>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-blue-50 border-l-4 border-blue-500 p-5 rounded mb-8 text-sm text-blue-900">
          <strong>Practitioner level.</strong> {TIER_BLURB.T2} Set up your environment first, then
          work through what you own below. Newcomers should start with{' '}
          <Link
            href="/developer-environment-setup/claude-desktop"
            className="underline font-medium"
          >
            Claude Desktop
          </Link>
          ; you can ignore VS Code, Antigravity, and local builds until a task needs them.
        </div>

        <section
          aria-labelledby="first-pr"
          className="mb-10 rounded-xl border border-blue-200 bg-white p-6 shadow-sm md:p-8"
        >
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-blue-800">
            AI-assisted developer • first contribution
          </p>
          <h2 id="first-pr" className="mb-3 text-2xl font-bold text-gray-900">
            Your first pull request
          </h2>
          <p className="mb-5 text-gray-700">
            Bring your own AI coding assistant. Work on the real Make a Calendar Invite training
            website, not a disposable exercise. You can start during Wednesday volunteer office
            hours; no Microsoft exam or full training course is required first.
          </p>
          <ol className="list-decimal space-y-4 pl-6 text-gray-800">
            <li>
              <strong>Secure your accounts (required before access).</strong> Set up GitHub with
              multi-factor authentication and a password manager; connect your preferred agent using
              your own account. Never paste credentials, private records or tokens into a prompt or
              pull request. Follow the{' '}
              <Link href="/developer-environment-setup" className="text-blue-700 underline">
                developer environment setup
              </Link>
              .
            </li>
            <li>
              <strong>Confirm your contribution path and claim one issue.</strong> Ask a mentor to
              verify your GitHub identity. Scoped same-repository Write is an exception for this
              training repository only, after a maintainer verifies the repository safeguards and
              approves and confirms your individual access. The access gates are not yet verified.
              Otherwise, use a permitted fork for an eligible public task or work locally with
              your mentor. Browse the{' '}
              <a
                href="https://github.com/FreeForCharity/FFC-EX-makeacalendarinvite.org/issues?q=is%3Aopen+is%3Aissue+label%3A%22good+first+issue%22"
                className="text-blue-700 underline"
              >
                starter issue queue
              </a>
              ; check assignments and linked pull requests before claiming a task. Do not assume
              training access extends to other repositories.
            </li>
            <li>
              <strong>Build and verify.</strong> Read the repository README and AGENTS.md. Use a
              separate feature branch and ask your AI agent to explain the task, proposed changes,
              and relevant tests. Review every diff, run the documented checks, and include the test
              results in your pull request. Stay within the issue's scope.
            </li>
            <li>
              <strong>Open a pull request from your own branch.</strong> Link the issue, explain the
              change, include evidence, and request a trusted owner or maintainer's review. Respond
              to feedback; do not merge your own work or deploy. Keep credentials, workflows, DNS
              and production settings out of training exercises.
            </li>
            <li>
              <strong>Graduate by demonstrating competence.</strong> A mentor reviews your first
              tested pull request and records the achievement. Continue the role-specific modules
              below as your work requires. Access to additional repositories is separately approved
              under the contributor ladder.
            </li>
          </ol>
          <div className="mt-6 rounded-lg bg-blue-50 p-4 text-sm text-blue-900">
            <strong>Donate unused AI capacity:</strong> after your mentor confirms readiness, your
            own scheduled agent may claim an approved task, work in a separate branch and open a
            reviewable pull request. Stop at the agreed time or included usage limit, whichever
            comes first. No shared credentials, paid overages, unattended merges or deployment. If
            an issue is claimed or blocked, choose another approved task or stop.
          </div>
          <div className="mt-6 flex flex-wrap gap-4">
            <a
              href="https://github.com/FreeForCharity/FFC-EX-makeacalendarinvite.org"
              className="font-semibold text-blue-700 underline"
            >
              Open the training repository
            </a>
            <a
              href="https://freeforcharity.org/contribute/"
              className="font-semibold text-blue-700 underline"
            >
              Volunteer and contribution guidance
            </a>
            <Link href="/contributor-ladder" className="font-semibold text-blue-700 underline">
              Contributor ladder
            </Link>
          </div>
        </section>

        <TrainingTrack pathId="web-developer" accent="blue" />

        {/* Footer nav */}
        <div className="mt-10 bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl shadow-lg p-6 md:p-8 border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Where to next</h2>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>
              <Link
                href="/developer-environment-setup"
                className="text-blue-700 underline hover:text-blue-900"
              >
                Developer Environment Setup
              </Link>
              <span className="text-gray-500"> &mdash; pick your AI agent and connect GitHub</span>
            </li>
            <li>
              <Link href="/training" className="text-blue-700 underline hover:text-blue-900">
                All training tracks
              </Link>
              <span className="text-gray-500"> &mdash; see every role and what it owns</span>
            </li>
            <li>
              <Link
                href="/contributor-ladder"
                className="text-blue-700 underline hover:text-blue-900"
              >
                Contributor Ladder
              </Link>
              <span className="text-gray-500"> &mdash; grow from Contributor to Maintainer</span>
            </li>
          </ul>
        </div>
      </main>
    </div>
  )
}
