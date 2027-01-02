import type { Metadata } from 'next'
import Link from 'next/link'
import { TicketOrEmail } from '@/components/SupportOrder'
import Breadcrumbs from '@/components/Breadcrumbs'
import { PickTask, ReadAndMerge } from '@/components/FirstTask'
import GitHubAccess from '@/components/GitHubAccess'
import PromptBox from '@/components/PromptBox'

export const metadata: Metadata = {
  alternates: { canonical: 'https://ffcadmin.org/developer-environment-setup/claude-desktop/' },
  title: 'Claude Desktop Setup',
  description:
    'The easiest way to start developing for Free For Charity: the Claude app on your computer and phone, with a Pro plan. Connect GitHub in its Code tab and go from issue to pull request with no build tools to install. Our recommended starting point for new developers.',
  keywords:
    'Claude Desktop, Claude Mobile, Claude Pro, Claude Code, GitHub, beginner developer, Free For Charity, AI agent',
}

interface GuideSection {
  id: string
  number: string
  title: string
  icon: string
}

const sections: GuideSection[] = [
  { id: 'overview', number: '1', title: 'Why Claude Desktop', icon: '🟠' },
  { id: 'install', number: '2', title: 'Install Desktop + Mobile', icon: '⬇️' },
  { id: 'sign-in', number: '3', title: 'Sign In (Pro Needed)', icon: '🔑' },
  { id: 'how-it-works', number: '4', title: 'How the Beginner Flow Works', icon: '💡' },
  { id: 'github', number: '5', title: 'Confirm GitHub Access', icon: '🐙' },
  { id: 'connect', number: '6', title: 'Connect GitHub', icon: '🔌' },
  { id: 'mobile', number: '7', title: 'Use Claude Mobile', icon: '📱' },
  { id: 'first-change', number: '8', title: 'Your First Issue to Merge', icon: '🔁' },
  { id: 'graduate', number: '9', title: 'When to Move to an IDE', icon: '🎓' },
  { id: 'security', number: '10', title: 'Security and Good Habits', icon: '🛡️' },
  { id: 'troubleshooting', number: '11', title: 'Troubleshooting', icon: '🩺' },
]

export default function ClaudeDesktopSetupGuide() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Developer Environment Setup', href: '/developer-environment-setup' },
          { label: 'Claude Desktop' },
        ]}
      />

      {/* Header */}
      <div className="bg-gradient-to-r from-amber-500 to-orange-600 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center mb-4">
            <span className="text-5xl mr-4" aria-hidden="true">
              🟠
            </span>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold">Claude Desktop Setup</h1>
              <p className="text-amber-100 text-sm mt-1">
                The easiest way to start — our recommendation for new developers
              </p>
            </div>
          </div>
          <p className="text-amber-50 text-lg max-w-3xl">
            Claude Desktop plus Claude Mobile is the gentlest on-ramp to Free For Charity
            development. You sign in, connect GitHub, and let Claude open pull requests for you —
            with no build tools to install. CI runs the tests automatically.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
              Beginner-friendly
            </span>
            <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
              Claude Pro needed
            </span>
            <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
              ~20 minutes
            </span>
          </div>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* TOC */}
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">On this page</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="flex items-center p-2 rounded-lg hover:bg-amber-50 transition-colors group"
              >
                <span className="text-xl mr-3" aria-hidden="true">
                  {section.icon}
                </span>
                <span className="text-sm font-medium text-gray-700 group-hover:text-amber-700">
                  <span className="text-amber-600 font-bold mr-1">{section.number}.</span>
                  {section.title}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* 1. Overview */}
        <section id="overview" className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8">
          <div className="flex items-center mb-6">
            <span className="text-4xl mr-4" aria-hidden="true">
              🟠
            </span>
            <h2 className="text-2xl font-bold text-gray-900">1. Why Claude Desktop</h2>
          </div>
          <p className="text-gray-700 mb-4">
            For someone new to development, the simplest setup is a desktop app that already knows
            how to talk to GitHub. Claude Desktop does that in its <strong>Code</strong> tab. You
            describe a change in plain English; Claude reads the repository, makes the edit, and
            opens a pull request. Free For Charity&apos;s CI then runs the build and tests
            automatically — so you do not need Node, Git, or a code editor on day one.
          </p>
          <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded">
            <p className="text-amber-900 text-sm">
              <strong>Already pay for ChatGPT, Gemini, or Copilot instead?</strong> Keep your AI —
              see the{' '}
              <Link
                href="/developer-environment-setup"
                className="text-amber-900 underline font-medium"
              >
                hub
              </Link>{' '}
              to set that one up. This guide assumes Claude is your AI of choice.
            </p>
          </div>
        </section>

        {/* 2. Install */}
        <section id="install" className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8">
          <div className="flex items-center mb-6">
            <span className="text-4xl mr-4" aria-hidden="true">
              ⬇️
            </span>
            <h2 className="text-2xl font-bold text-gray-900">2. Install Desktop + Mobile</h2>
          </div>
          <ol className="space-y-3 text-sm text-gray-700 list-decimal ml-5">
            <li>
              Download <strong>Claude Desktop</strong> for macOS or Windows from{' '}
              <a
                href="https://claude.ai/download"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-700 underline hover:text-amber-900"
              >
                claude.ai/download
              </a>{' '}
              and run the installer.
            </li>
            <li>
              Install <strong>Claude Mobile</strong> on your phone from the Apple App Store or
              Google Play so you can review and drive work on the go.
            </li>
            <li>Launch Claude Desktop.</li>
          </ol>
        </section>

        {/* 3. Sign in */}
        <section id="sign-in" className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8">
          <div className="flex items-center mb-6">
            <span className="text-4xl mr-4" aria-hidden="true">
              🔑
            </span>
            <h2 className="text-2xl font-bold text-gray-900">3. Sign In (Pro Needed)</h2>
          </div>
          <p className="text-gray-700 mb-4">
            Sign in with your Claude account. Changing a website needs <strong>Claude Code</strong>,
            which comes with <strong>Claude Pro</strong> ($20 a month) and the plans above it.
            Setting this up for a charity? Use the Team plan, which includes Claude Code too. A
            standard seat is $20 a person each month on a yearly plan, or $8 for a verified
            501(c)(3). At least two people at your charity need the same plan, so one can carry on
            if the other is locked out.
          </p>
          <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded">
            <p className="text-amber-900 text-sm">
              <strong>On the free plan?</strong> Claude can read a repository and help you plan or
              write. It can&apos;t change files or open a pull request. Prices were read on January
              1, 2027.
            </p>
          </div>
        </section>

        {/* 4. How it works */}
        <section id="how-it-works" className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8">
          <div className="flex items-center mb-6">
            <span className="text-4xl mr-4" aria-hidden="true">
              💡
            </span>
            <h2 className="text-2xl font-bold text-gray-900">4. How the Beginner Flow Works</h2>
          </div>
          <p className="text-gray-700 mb-4">
            The key idea: <strong>everything happens through GitHub.</strong> In the Code tab,
            Claude can read a repository, make a branch, commit changes, and open a pull request.
            Choose <strong>Cloud</strong> and that work runs on Claude&apos;s servers, even after
            you close the app. Free For Charity&apos;s CI pipeline then builds the site and runs the
            tests for you. You never have to install a toolchain or run commands locally.
          </p>
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 text-sm text-emerald-900">
            <strong>No local tooling required.</strong> Node.js, pnpm, and Playwright only matter
            when you graduate to an IDE (see step 9). For now, Claude + GitHub + CI is the whole
            toolchain.
          </div>
        </section>

        {/* 5. GitHub access */}
        <section id="github" className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8">
          <div className="flex items-center mb-6">
            <span className="text-4xl mr-4" aria-hidden="true">
              🐙
            </span>
            <h2 className="text-2xl font-bold text-gray-900">5. Get Your GitHub Access</h2>
          </div>
          <GitHubAccess accent="amber" />
        </section>

        {/* 6. Connect GitHub */}
        <section id="connect" className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8">
          <div className="flex items-center mb-6">
            <span className="text-4xl mr-4" aria-hidden="true">
              🔌
            </span>
            <h2 className="text-2xl font-bold text-gray-900">6. Connect GitHub</h2>
          </div>
          <ol className="space-y-3 text-sm text-gray-700 list-decimal ml-5 mb-4">
            <li>
              In Claude Desktop, open the <strong>Code</strong> tab. The Chat tab can read a
              repository, but it can&apos;t change one.
            </li>
            <li>
              In the <strong>Runs on</strong> menu choose <strong>Cloud</strong>, then{' '}
              <strong>Repositories</strong>, and connect GitHub when it asks. On the Team plan, the
              person who set it up first turns on GitHub under{' '}
              <strong>Organization settings</strong>, then <strong>Connectors</strong>.
            </li>
            <li>
              Pick the repository: your own charity&apos;s, or your own fork. Claude&apos;s GitHub
              app has to be on it before Claude can send a change (see step 5).
            </li>
            <li>Paste the prompt below to check that it works.</li>
          </ol>

          <PromptBox accent="amber">
            &ldquo;Tell me which repository this is, whether it is my own fork, and whether you can
            push a branch and open a pull request from here. Don&apos;t change anything yet. If
            something is missing, tell me what to do in plain words.&rdquo;
          </PromptBox>

          <div className="mt-4 bg-emerald-50 border border-emerald-200 rounded-lg p-4 text-sm text-emerald-900">
            <strong>Prefer to work on your own computer?</strong> Choose <strong>Local</strong>{' '}
            instead and open the folder. Claude then uses the GitHub sign-in on that computer, so
            you need Git and GitHub&apos;s command line tool (<code>gh</code>) installed first. Ask
            Claude to walk you through both.
          </div>

          <div className="mt-4 bg-amber-50 border-l-4 border-amber-500 p-4 rounded">
            <p className="text-amber-900 text-sm">
              Button names change between versions. If yours look different, ask Claude where to
              find them. Approve the GitHub sign-in yourself, and never paste a token into chat, an
              issue, or a repository.
            </p>
          </div>
        </section>

        {/* 7. Mobile */}
        <section id="mobile" className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8">
          <div className="flex items-center mb-6">
            <span className="text-4xl mr-4" aria-hidden="true">
              📱
            </span>
            <h2 className="text-2xl font-bold text-gray-900">7. Use Claude Mobile</h2>
          </div>
          <p className="text-gray-700 mb-4">
            The same work runs from your phone. Connect GitHub first, as in step 6, because the
            phone uses the same connection.
          </p>
          <ol className="space-y-2 text-sm text-gray-700 list-decimal ml-5">
            <li>
              Open the Claude app and tap <strong>Code</strong>.
            </li>
            <li>Pick the repository.</li>
            <li>
              Describe the change, and ask for a pull request in the same message. You can close the
              app while it works.
            </li>
          </ol>
        </section>

        {/* 8. First change */}
        <section id="first-change" className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8">
          <div className="flex items-center mb-6">
            <span className="text-4xl mr-4" aria-hidden="true">
              🔁
            </span>
            <h2 className="text-2xl font-bold text-gray-900">8. Your First Issue to Merge</h2>
          </div>
          <p className="text-gray-700 mb-4">
            With GitHub connected, you can run the entire Free For Charity contribution loop from
            the Code tab. Try a small, safe change like fixing a typo.
          </p>

          <div className="space-y-4">
            <div className="border-l-4 border-amber-500 pl-4">
              <h3 className="font-bold text-gray-900 mb-1">Step 1 — Pick a task</h3>
              <PickTask accent="amber" />
            </div>
            <div className="border-l-4 border-amber-500 pl-4">
              <h3 className="font-bold text-gray-900 mb-1">Step 2 — Make the change on a branch</h3>
              <PromptBox accent="amber">
                &ldquo;Create a new branch for issue #&lt;number&gt; in{' '}
                <strong>FreeForCharity/&lt;repository&gt;</strong> (never commit to{' '}
                <code>main</code>) and make the change it describes. If I can&apos;t push to that
                repository, stop and tell me. Use my own fork only if I say I am a volunteer. Our
                template is <strong>FreeForCharity/FFC-IN-FFC_Single_Page_Template</strong>; for an
                example of how a finished Free For Charity site is structured, look at{' '}
                <strong>FreeForCharity/FFC-IN-ffcadmin.org</strong> and match its conventions. Show
                me exactly what you changed before opening anything.&rdquo;
              </PromptBox>
            </div>
            <div className="border-l-4 border-amber-500 pl-4">
              <h3 className="font-bold text-gray-900 mb-1">Step 3 — Open a PR and let CI run</h3>
              <PromptBox accent="amber">
                &ldquo;Open a pull request from that branch to <code>main</code> of{' '}
                <strong>FreeForCharity/&lt;repository&gt;</strong> with a Conventional Commit title,
                say in it which AI agent made the change, link the issue with &lsquo;Fixes
                #&lt;number&gt;&rsquo;, then watch the CI checks (format, lint, build, tests,
                Playwright) and tell me if any fail. Then show me what changed. On my own
                charity&apos;s site, merge it when I say yes. On any other site, stop at the pull
                request.&rdquo;
              </PromptBox>
            </div>
            <div className="border-l-4 border-amber-500 pl-4">
              <h3 className="font-bold text-gray-900 mb-1">
                Step 4: Say yes, and your agent merges
              </h3>
              <ReadAndMerge accent="amber" />
            </div>
          </div>
        </section>

        {/* 9. Graduate */}
        <section id="graduate" className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8">
          <div className="flex items-center mb-6">
            <span className="text-4xl mr-4" aria-hidden="true">
              🎓
            </span>
            <h2 className="text-2xl font-bold text-gray-900">9. When to Move to an IDE</h2>
          </div>
          <p className="text-gray-700 mb-4">
            Most charity website work never needs more than this. Consider graduating to a full IDE
            only when a task genuinely calls for running builds and tests on your own machine,
            debugging a browser test, or doing a large refactor across many files.
          </p>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start">
              <span className="text-blue-600 mr-2">&bull;</span>
              <span>
                Want to keep using Claude?{' '}
                <Link
                  href="/developer-environment-setup/vscode"
                  className="text-amber-700 underline hover:text-amber-900"
                >
                  VS Code
                </Link>{' '}
                or{' '}
                <Link
                  href="/developer-environment-setup/google-antigravity"
                  className="text-amber-700 underline hover:text-amber-900"
                >
                  Antigravity
                </Link>{' '}
                both let you run Claude as a CLI agent and an in-editor plug-in.
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 mr-2">&bull;</span>
              <span>There is no rush — the beginner path stays valid for the long term.</span>
            </li>
          </ul>
        </section>

        {/* 10. Security */}
        <section id="security" className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8">
          <div className="flex items-center mb-6">
            <span className="text-4xl mr-4" aria-hidden="true">
              🛡️
            </span>
            <h2 className="text-2xl font-bold text-gray-900">10. Security and Good Habits</h2>
          </div>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start">
              <span className="text-red-500 mr-2 mt-0.5">&#10005;</span>
              <span>Never paste tokens or keys into chat, issues, commits, or pull requests.</span>
            </li>
            <li className="flex items-start">
              <span className="text-amber-600 mr-2 mt-0.5">&#10003;</span>
              <span>Use Claude&apos;s own GitHub sign-in, never a hand-entered token.</span>
            </li>
            <li className="flex items-start">
              <span className="text-amber-600 mr-2 mt-0.5">&#10003;</span>
              <span>
                Review the diff before a pull request merges — you are the human in the loop.
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-amber-600 mr-2 mt-0.5">&#10003;</span>
              <span>Always work on a branch and open a PR — never commit straight to main.</span>
            </li>
          </ul>
          <div className="mt-4 bg-amber-50 border-l-4 border-amber-500 p-4 rounded">
            <p className="text-amber-900 text-sm">
              See the FFC{' '}
              <a
                href="https://github.com/FreeForCharity/FFC-IN-ffcadmin.org/blob/main/.claude/rules/01-security.md"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-900 underline"
              >
                security rules
              </a>{' '}
              for the full policy.
            </p>
          </div>
        </section>

        {/* 11. Troubleshooting */}
        <section id="troubleshooting" className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8">
          <div className="flex items-center mb-6">
            <span className="text-4xl mr-4" aria-hidden="true">
              🩺
            </span>
            <h2 className="text-2xl font-bold text-gray-900">11. Troubleshooting</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold text-gray-900 border border-gray-200">
                    Symptom
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 border border-gray-200">
                    Fix
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-3 border border-gray-200">
                    No Code tab, or it asks you to upgrade
                  </td>
                  <td className="p-3 border border-gray-200">
                    Check that you are signed in to the account with the paid plan, and that the app
                    is up to date. The free plan doesn&apos;t include Claude Code.
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-3 border border-gray-200">No repositories on your phone</td>
                  <td className="p-3 border border-gray-200">
                    Connect GitHub on a computer first, at claude.ai/code or in the desktop app.
                  </td>
                </tr>
                <tr>
                  <td className="p-3 border border-gray-200">
                    &ldquo;GitHub refused Claude&apos;s check of your access&rdquo;
                  </td>
                  <td className="p-3 border border-gray-200">
                    This has happened to site managers who work with Claude in the cloud and
                    aren&apos;t in our organization. To fix it, <TicketOrEmail />.
                  </td>
                </tr>
                <tr>
                  <td className="p-3 border border-gray-200">Can&apos;t open a PR on our repo</td>
                  <td className="p-3 border border-gray-200">
                    Check that you accepted your invitation: to your charity&apos;s repository if
                    you manage its site, or to our organization if you volunteer. On a site you have
                    no access to, work from your own fork. Then check that Claude&apos;s GitHub app
                    is on that repository (see step 5).
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Footer nav */}
        <div className="bg-gradient-to-br from-gray-50 to-amber-50 rounded-xl shadow-lg p-6 md:p-8 border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Related</h2>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>
              <Link
                href="/developer-environment-setup"
                className="text-amber-700 underline hover:text-amber-900"
              >
                &larr; Back to Developer Environment Setup
              </Link>
            </li>
            <li>
              <Link
                href="/developer-environment-setup/codex"
                className="text-amber-700 underline hover:text-amber-900"
              >
                Prefer ChatGPT? Set up OpenAI Codex instead
              </Link>
            </li>
            <li>
              <Link
                href="/developer-environment-setup/vscode"
                className="text-amber-700 underline hover:text-amber-900"
              >
                Ready for more? Move up to VS Code (advanced)
              </Link>
            </li>
          </ul>
        </div>
      </main>
    </div>
  )
}
