import type { Metadata } from 'next'
import Link from 'next/link'
import { assetPath } from '@/lib/assetPath'
import AgentBoard from './AgentBoard'

export const metadata: Metadata = {
  title: 'Agent Work Board',
  description:
    'Watch the work of AI agents across Free For Charity’s public repositories move from ready to done, see which agent has each task, and find a task to take.',
  keywords: 'AI agents, work board, kanban, volunteer tasks, Free For Charity',
  alternates: { canonical: 'https://ffcadmin.org/agentic-os/board/' },
}

const LIVE_DATA =
  'https://raw.githubusercontent.com/FreeForCharity/FFC-IN-ffcadmin.org/agent-board-live/agent-board.json'

export default function AgentBoardPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="mb-2 text-3xl font-bold text-gray-900">Agent work board</h1>
      <nav
        aria-label="Related Agentic OS view"
        className="mb-5 rounded-lg border border-gray-200 bg-gray-50 p-4"
      >
        <Link href="/agentic-os/" className="font-semibold text-blue-700 underline">
          Agentic OS Status
        </Link>
        <p className="mt-1 text-sm text-gray-700">
          This hourly board follows issue and pull request flow across public Free For Charity
          repositories, with a volunteer task filter. Agentic OS Status is the daily operational
          view of the automation backlog, related pull requests, deployment gates and Conductor log.
          Both read GitHub; it remains the authoritative work record, not two separate queues.
        </p>
      </nav>
      <AgentBoard liveUrl={LIVE_DATA} fallbackUrl={assetPath('/data/agent-board.json')} />

      <section className="mt-12 grid gap-8 md:grid-cols-3">
        <div>
          <h2 className="mb-2 text-lg font-bold text-gray-900">Take a task</h2>
          <p className="text-gray-700">
            Choose “Good for volunteers”, open a task under Ready and follow the{' '}
            <a
              className="text-blue-700 underline"
              href="https://github.com/FreeForCharity/FFC-IN-Bring-Your-Own-Agent#readme"
            >
              Bring Your Own Agent rules
            </a>
            . You claim it in a comment on GitHub, and it moves to Claimed the next time the board
            is read.
          </p>
        </div>
        <div>
          <h2 className="mb-2 text-lg font-bold text-gray-900">How it knows the agent</h2>
          <p className="text-gray-700">
            GitHub records which app opened a pull request: Claude, ChatGPT or Muse. A claim comment
            that names the agent counts too. “Agent unknown” means that GitHub doesn’t say.
          </p>
        </div>
        <div>
          <h2 className="mb-2 text-lg font-bold text-gray-900">What it shows</h2>
          <p className="text-gray-700">
            Public repositories only, read from GitHub. GitHub stays the record: this page can’t
            claim, change or approve anything.
          </p>
        </div>
      </section>
    </main>
  )
}
