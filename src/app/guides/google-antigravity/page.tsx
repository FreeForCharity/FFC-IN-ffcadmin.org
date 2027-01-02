import type { Metadata } from 'next'
import Link from 'next/link'
import { TicketOrEmail } from '@/components/SupportOrder'
import Breadcrumbs from '@/components/Breadcrumbs'
import PromptBox from '@/components/PromptBox'

export const metadata: Metadata = {
  title: 'Google Antigravity for Charity Site Owners (Free Plan)',
  description:
    'Set up Google Antigravity on the $0 Free Plan to manage your charity’s FFC-built website in plain English. This guide uses the computer app. Antigravity also has a phone app and a web version on the free plan.',
  keywords:
    'Google Antigravity free plan, charity website free AI, edit nonprofit website free, site owner Antigravity setup, Antigravity phone app, Free For Charity, no-code website edit',
  alternates: {
    canonical: 'https://ffcadmin.org/guides/google-antigravity/',
  },
}

interface PageSection {
  id: string
  number: string
  title: string
  icon: string
}

const sections: PageSection[] = [
  { id: 'trade-off', number: '1', title: 'Who this is for (and how it compares)', icon: '⚖️' },
  { id: 'before-you-start', number: '2', title: 'Before you start', icon: '✅' },
  { id: 'install', number: '3', title: 'Download and sign in ($0 Free Plan)', icon: '⬇️' },
  { id: 'connect-github', number: '4', title: 'Connect to your charity repo (once)', icon: '🐙' },
  { id: 'first-edit', number: '5', title: 'Make your first edit & publish', icon: '✏️' },
  { id: 'free-quota', number: '6', title: 'Stretching your free weekly quota', icon: '🔋' },
  { id: 'safety', number: '7', title: 'Safety popups and good habits', icon: '🛡️' },
  { id: 'troubleshooting', number: '8', title: 'Troubleshooting', icon: '🩺' },
]

export default function SiteOwnerGoogleAntigravityPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Setup Guides', href: '/guides' },
          { label: 'Google Antigravity (Free Plan)' },
        ]}
      />

      {/* Hero */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center mb-4">
            <span className="text-5xl mr-4" aria-hidden="true">
              🚀
            </span>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold">
                Manage Your Site Free with Google Antigravity
              </h1>
              <p className="text-teal-100 text-sm mt-1">
                A $0 path for charity site managers who don&apos;t pay for AI
              </p>
            </div>
          </div>
          <p className="text-teal-50 text-lg max-w-3xl">
            Want to keep your charity&apos;s website updated without paying for an AI subscription?
            Google Antigravity&apos;s free plan gives you a friendly app where you describe website
            changes in plain English, review them, and publish — with no credit card and no coding.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
              100% Free ($0 plan)
            </span>
            <span className="bg-amber-400/25 border border-amber-200/50 px-3 py-1 rounded-full text-sm font-medium">
              This guide uses a computer
            </span>
            <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
              Personal Google account
            </span>
            <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
              ~20 minutes
            </span>
          </div>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* What we have and have not tested, upfront */}
        <div className="bg-amber-50 border-2 border-amber-400 rounded-xl p-5 md:p-6 mb-8">
          <div className="flex items-start gap-4">
            <span className="text-3xl flex-shrink-0" aria-hidden="true">
              📱
            </span>
            <div>
              <h2 className="text-lg font-bold text-amber-950">
                Read this first: this guide uses the computer app
              </h2>
              <p className="text-sm text-amber-900 mt-1">
                Since December 2026, Google Antigravity also has a phone app (Android 14 or newer,
                iOS 26 or newer) and a web version, both on the free plan. We haven&apos;t tested
                them on our websites yet, so the steps below are for the app on a Windows, Mac or
                Linux computer.
              </p>
              <p className="text-sm text-amber-900 mt-2">
                Want a free assistant we&apos;ve used on our websites from a phone?{' '}
                <Link
                  href="/guides/meta-muse"
                  className="underline font-semibold text-amber-950 hover:text-amber-700"
                >
                  See the Meta Muse guide
                </Link>
                .
              </p>
              <p className="text-sm text-amber-900 mt-2">
                Already pay for Claude or ChatGPT? Use{' '}
                <Link
                  href="/guides/claude"
                  className="underline font-semibold text-amber-950 hover:text-amber-700"
                >
                  Claude
                </Link>{' '}
                (our overall recommendation) or{' '}
                <Link
                  href="/guides/codex"
                  className="underline font-semibold text-amber-950 hover:text-amber-700"
                >
                  OpenAI Codex
                </Link>{' '}
                instead.
              </p>
            </div>
          </div>
        </div>

        {/* TOC */}
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">On this page</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="flex items-center p-2 rounded-lg hover:bg-teal-50 transition-colors group"
              >
                <span className="text-xl mr-3" aria-hidden="true">
                  {section.icon}
                </span>
                <span className="text-sm font-medium text-gray-700 group-hover:text-teal-700">
                  <span className="text-teal-600 font-bold mr-1">{section.number}.</span>
                  {section.title}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* 1. Who this is for */}
        <section
          id="trade-off"
          className="scroll-mt-20 bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8"
        >
          <div className="flex items-center mb-6">
            <span className="text-4xl mr-4" aria-hidden="true">
              ⚖️
            </span>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                1. Who this is for (and how it compares)
              </h2>
              <p className="text-gray-600">Choose the right assistant for how you actually work</p>
            </div>
          </div>

          <p className="text-gray-700 mb-5">
            With Google&apos;s newer Gemini models and the standalone{' '}
            <strong>Antigravity App</strong>, managing a charity site on Google&apos;s free tier is
            now practical without touching code or installing developer build tools. Still, it comes
            with clear trade-offs compared to paid tools:
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold text-gray-900 border border-gray-200">
                    Option
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 border border-gray-200">
                    Cost
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 border border-gray-200">
                    Manage from phone?
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 border border-gray-200">
                    Best fit
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-teal-50/50">
                  <td className="p-3 border border-gray-200 font-semibold text-gray-900">
                    Google Antigravity (this page)
                  </td>
                  <td className="p-3 border border-gray-200 font-semibold text-emerald-700">
                    $0 Free Plan (weekly quota)
                  </td>
                  <td className="p-3 border border-gray-200 font-semibold text-amber-800">
                    Yes, but we haven’t tested it
                  </td>
                  <td className="p-3 border border-gray-200 text-gray-700">
                    Charity managers who want to stay <strong>100% free</strong> and mostly edit
                    from a laptop or desktop
                  </td>
                </tr>
                <tr>
                  <td className="p-3 border border-gray-200 font-semibold text-gray-900">
                    Meta Muse
                  </td>
                  <td className="p-3 border border-gray-200 font-semibold text-emerald-700">
                    Free, with a usage limit
                  </td>
                  <td className="p-3 border border-gray-200 font-semibold text-emerald-700">
                    Yes — Muse app
                  </td>
                  <td className="p-3 border border-gray-200 text-gray-700">
                    You want to stay free and use your phone
                  </td>
                </tr>
                <tr>
                  <td className="p-3 border border-gray-200 font-semibold text-gray-900">
                    <Link
                      href="/developer-environment-setup/claude-desktop"
                      className="text-teal-700 underline hover:text-teal-900"
                    >
                      Claude Desktop + Mobile
                    </Link>
                  </td>
                  <td className="p-3 border border-gray-200 text-gray-700">
                    A Team standard seat is $20 a person each month on a yearly plan, or $8 for a
                    501(c)(3)
                  </td>
                  <td className="p-3 border border-gray-200 font-semibold text-emerald-700">
                    Yes — Claude Mobile app
                  </td>
                  <td className="p-3 border border-gray-200 text-gray-700">
                    Our overall recommendation — gentlest setup plus full phone + computer editing
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-3 border border-gray-200 font-semibold text-gray-900">
                    <Link
                      href="/developer-environment-setup/codex"
                      className="text-teal-700 underline hover:text-teal-900"
                    >
                      ChatGPT / OpenAI Codex
                    </Link>
                  </td>
                  <td className="p-3 border border-gray-200 text-gray-700">
                    ChatGPT Plus or Pro (paid)
                  </td>
                  <td className="p-3 border border-gray-200 font-semibold text-emerald-700">
                    Yes — ChatGPT mobile / web
                  </td>
                  <td className="p-3 border border-gray-200 text-gray-700">
                    Best if you already pay for ChatGPT and want desktop + mobile access
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 2. Before you start */}
        <section
          id="before-you-start"
          className="scroll-mt-20 bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8"
        >
          <div className="flex items-center mb-6">
            <span className="text-4xl mr-4" aria-hidden="true">
              ✅
            </span>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">2. Before you start</h2>
              <p className="text-gray-600">Three quick things to have ready</p>
            </div>
          </div>

          <ol className="space-y-4 text-sm text-gray-700">
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-7 h-7 bg-teal-600 text-white rounded-full flex items-center justify-center font-bold text-xs">
                1
              </span>
              <div>
                <h3 className="font-bold text-gray-900">
                  Your GitHub account, with your repository invitation accepted
                </h3>
                <p>
                  Make sure you&apos;ve completed steps 1–4 on the{' '}
                  <Link href="/site-owner" className="text-teal-700 underline hover:text-teal-900">
                    Edit My Charity Website
                  </Link>{' '}
                  path — especially{' '}
                  <Link
                    href="/site-owner/accept-invitation"
                    className="text-teal-700 underline hover:text-teal-900 font-medium"
                  >
                    accepting your invitation
                  </Link>{' '}
                  to your charity&apos;s repo (named{' '}
                  <code className="bg-gray-100 px-1.5 py-0.5 rounded">
                    FreeForCharity/FFC-EX-your-domain.org
                  </code>
                  ). You don&apos;t need to join our GitHub organization unless you also volunteer
                  on other sites.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-7 h-7 bg-teal-600 text-white rounded-full flex items-center justify-center font-bold text-xs">
                2
              </span>
              <div>
                <h3 className="font-bold text-gray-900">A personal Google / Gmail account (18+)</h3>
                <p>
                  Antigravity&apos;s free individual plan requires a{' '}
                  <strong>personal Google account</strong> (for example, your{' '}
                  <code className="bg-gray-100 px-1.5 py-0.5 rounded">@gmail.com</code> account —
                  the same person-first login FFC uses everywhere).
                </p>
                <div className="mt-2 bg-amber-50 border-l-4 border-amber-500 p-3 rounded text-xs text-amber-900">
                  <strong>Important:</strong> Do <strong>not</strong> sign in with a charity{' '}
                  <strong>Google Workspace</strong> account (like <code>you@yourcharity.org</code>).
                  Google Workspace accounts do not include individual Antigravity free plans. Use
                  your personal Google account instead.
                </div>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-7 h-7 bg-teal-600 text-white rounded-full flex items-center justify-center font-bold text-xs">
                3
              </span>
              <div>
                <h3 className="font-bold text-gray-900">A Windows, Mac, or Linux computer</h3>
                <p>
                  The steps here use the desktop app. It runs on Windows, Mac and Linux, with Chrome
                  installed. You do <strong>not</strong> need to install Node.js,{' '}
                  <code className="bg-gray-100 px-1 rounded">pnpm</code>, Playwright, or a code
                  editor to follow this guide.
                </p>
              </div>
            </li>
          </ol>
        </section>

        {/* 3. Download and sign in */}
        <section
          id="install"
          className="scroll-mt-20 bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8"
        >
          <div className="flex items-center mb-6">
            <span className="text-4xl mr-4" aria-hidden="true">
              ⬇️
            </span>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                3. Download and sign in ($0 Free Plan)
              </h2>
              <p className="text-gray-600">About 5 minutes — no credit card required</p>
            </div>
          </div>

          <ol className="space-y-3 text-sm text-gray-700 list-decimal ml-5">
            <li>
              Go to{' '}
              <a
                href="https://antigravity.google/download"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-700 underline hover:text-teal-900 font-medium"
              >
                antigravity.google/download
              </a>{' '}
              and download the <strong>Antigravity App</strong> for your computer (Windows, macOS,
              or Linux).
            </li>
            <li>Run the installer and accept the defaults.</li>
            <li>
              Open the <strong>Antigravity App</strong>. Look for the friendly chat window and
              left-hand sidebar (<strong>New Conversation</strong>, <strong>Projects</strong>,{' '}
              <strong>Settings</strong>). If it mentions a separate &ldquo;Antigravity IDE&rdquo;
              code editor, you can ignore it — the standalone desktop app is all you need.
            </li>
            <li>
              Click <strong>Sign in with Google</strong> and sign in with your{' '}
              <strong>personal Google account</strong> in Chrome. No credit card is asked for; you
              automatically start on the <strong>Free Individual plan ($0)</strong>.
            </li>
          </ol>

          <div className="mt-4 bg-blue-50 border-l-4 border-blue-600 p-4 rounded text-sm text-blue-900">
            <strong>Tip — create one clean folder for your charity:</strong> On your computer,
            create a simple folder (for example, <code>Documents/My-Charity-Website</code>) and open
            it under <strong>Projects</strong> in Antigravity. That gives the assistant a safe home
            workspace for your site.
          </div>
        </section>

        {/* 4. Connect to GitHub */}
        <section
          id="connect-github"
          className="scroll-mt-20 bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8"
        >
          <div className="flex items-center mb-6">
            <span className="text-4xl mr-4" aria-hidden="true">
              🐙
            </span>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                4. Connect to your charity repo (once)
              </h2>
              <p className="text-gray-600">
                Let Antigravity wire up GitHub so it can see your website
              </p>
            </div>
          </div>

          <p className="text-gray-700 mb-4">
            Open a <strong>New Conversation</strong> in the Antigravity App and paste the prompt
            below, filling in your charity&apos;s repository address. Antigravity will walk you
            through connecting to GitHub (with GitHub&apos;s own command line tool and a browser
            sign-in) without installing heavy developer build tools.
          </p>

          <PromptBox accent="emerald" label="Paste this into Antigravity — fill in your repo">
            &ldquo;I manage my charity&apos;s website on GitHub at{' '}
            <strong>github.com/FreeForCharity/FFC-EX-&lt;your-domain.org&gt;</strong>. I can change
            this repository and I&apos;m using Antigravity on the free plan. Please connect to
            GitHub with GitHub&apos;s own command line tool, so I sign in through my browser and
            never need a token. Keep setup lightweight — do not install Node.js, pnpm, or
            Playwright, because GitHub Actions runs our checks. When you&apos;re connected, tell me
            in plain English what website is inside it. Then check my permission on that repository:
            do I have write, maintain or admin access? Anyone can read it, so reading it
            doesn&apos;t prove access. Don&apos;t change anything yet.&rdquo;
          </PromptBox>

          <div className="mt-4 bg-emerald-50 border border-emerald-200 rounded-lg p-4 text-sm text-emerald-900">
            <strong>You&apos;re ready when</strong> Antigravity describes your charity&apos;s site
            and says you have write, maintain or admin access. If it says you can only read, check
            that you accepted your invitation and signed in to GitHub with the username you gave us.
            From here on, you just ask for edits in plain English.
          </div>

          <div className="mt-4 bg-amber-50 border-l-4 border-amber-500 p-4 rounded text-sm text-amber-900">
            <strong>Security reminder:</strong> Approve sign-ins through your browser or
            Antigravity&apos;s secure sign-in prompt.{' '}
            <strong>Never paste a password, token, or secret key into chat.</strong>
          </div>
        </section>

        {/* 5. First edit */}
        <section
          id="first-edit"
          className="scroll-mt-20 bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8"
        >
          <div className="flex items-center mb-6">
            <span className="text-4xl mr-4" aria-hidden="true">
              ✏️
            </span>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                5. Make your first edit &amp; publish
              </h2>
              <p className="text-gray-600">
                Describe → review → approve — and let GitHub run the automatic checks
              </p>
            </div>
          </div>

          <p className="text-gray-700 mb-4">
            Start a <strong>New Conversation</strong> and try one small, safe change — like fixing a
            typo or updating your phone number. Notice the sentence about GitHub Actions in the
            prompt below: telling Antigravity to let GitHub run the automatic checks saves a huge
            amount of your free weekly quota.
          </p>

          <PromptBox accent="emerald" label="Paste this — fill in the blanks">
            &ldquo;In my charity&apos;s website repository{' '}
            <strong>FreeForCharity/FFC-EX-&lt;your-domain.org&gt;</strong>, please{' '}
            <strong>
              &lt;describe the change, e.g. update our phone number on the home page to
              (555)&nbsp;123-4567&gt;
            </strong>
            . Follow the repository&apos;s <code>AGENTS.md</code> and make the change on a new
            branch (never commit to <code>main</code>). Edit only the file(s) needed and skip local
            builds or Playwright tests so GitHub Actions handles the checks. Show me what you
            changed in plain language before opening a pull request.&rdquo;
          </PromptBox>

          <div className="mt-5 space-y-4">
            <div className="border-l-4 border-teal-500 pl-4">
              <h3 className="font-bold text-gray-900 mb-1">Adding or replacing a photo or logo?</h3>
              <p className="text-sm text-gray-700">
                Just{' '}
                <strong>drag and drop the image file directly into the Antigravity chat box</strong>{' '}
                (or paste it) and tell Antigravity where it belongs on your site. Ask it to add
                descriptive alt text and follow your site&apos;s image conventions.
              </p>
            </div>

            <div className="border-l-4 border-teal-500 pl-4">
              <h3 className="font-bold text-gray-900 mb-1">
                When the summary looks right, publish it
              </h3>
              <p className="text-sm text-gray-700">
                Look at what Antigravity changed. If it&apos;s right, paste this. Antigravity runs
                GitHub&apos;s checks, puts the change on your site and looks at the live page:
              </p>
              <PromptBox accent="emerald" label="Paste this to publish">
                &ldquo;Yes, publish it. Commit this on the new branch with a clear Conventional
                Commit message, push it, and open a pull request with a clear title. Wait for the
                checks and fix anything that fails. If a fix changes what visitors see, show me
                first. Then merge it, check the live page and tell me what you see.&rdquo;
              </PromptBox>
              <p className="text-sm text-gray-700 mt-3">
                If Antigravity asks for permission to run a GitHub command, allow it. Your website
                updates a few minutes later. If it says it can&apos;t merge, see{' '}
                <Link
                  href="/site-owner#merge-help"
                  className="text-teal-700 underline hover:text-teal-900"
                >
                  what to say next
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        {/* 6. Stretching free quota */}
        <section
          id="free-quota"
          className="scroll-mt-20 bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8"
        >
          <div className="flex items-center mb-6">
            <span className="text-4xl mr-4" aria-hidden="true">
              🔋
            </span>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                6. Stretching your free weekly quota
              </h2>
              <p className="text-gray-600">
                How the $0 plan stays plenty for normal charity website updates
              </p>
            </div>
          </div>

          <p className="text-gray-700 mb-4 text-sm">
            Google Antigravity&apos;s free plan gives you a <strong>weekly agent quota</strong> that
            resets every week (there are no pay-as-you-go top-ups on the free tier). Quota is
            measured by <strong>how much work the agent does</strong> — reading dozens of files,
            long conversations, and running local builds burn quota much faster than focused edits.
            Five simple habits make the free plan go a long way:
          </p>

          <ul className="space-y-3 text-sm text-gray-700">
            <li className="flex items-start">
              <span className="text-teal-600 mr-2 mt-0.5 font-bold">1.</span>
              <span>
                <strong>Start a New Conversation for each separate edit.</strong> Long chats make
                the agent re-read old history on every reply. Fresh chat = much less quota used.
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-teal-600 mr-2 mt-0.5 font-bold">2.</span>
              <span>
                <strong>Be specific about where the change lives.</strong> Saying &ldquo;update the
                hours in the footer&rdquo; lets the agent open one file instead of searching your
                entire website.
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-teal-600 mr-2 mt-0.5 font-bold">3.</span>
              <span>
                <strong>Let GitHub Actions run the build and tests.</strong> Avoid asking
                Antigravity to run full local builds or Playwright browser tests on simple text or
                photo updates — GitHub runs those checks on your pull request for free.
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-teal-600 mr-2 mt-0.5 font-bold">4.</span>
              <span>
                <strong>Bundle small related wording tweaks in one clear message</strong> (for
                example, updating your phone number, hours, and address together), rather than
                making three separate back-and-forth rounds for the same section.
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-teal-600 mr-2 mt-0.5 font-bold">5.</span>
              <span>
                <strong>Check the quota meter before big updates.</strong> The model selector in
                Antigravity shows how much weekly quota you have left. If you hit the cap mid-week,
                your live website is untouched — just wait for the weekly reset, or switch to a paid
                plan like Claude Pro if your charity edits heavily.
              </span>
            </li>
          </ul>
        </section>

        {/* 7. Safety popups */}
        <section id="safety" className="scroll-mt-20 bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8">
          <div className="flex items-center mb-6">
            <span className="text-4xl mr-4" aria-hidden="true">
              🛡️
            </span>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">7. Safety popups and good habits</h2>
              <p className="text-gray-600">What those &ldquo;Allow&rdquo; prompts mean</p>
            </div>
          </div>

          <p className="text-gray-700 text-sm mb-4">
            Antigravity asks before it runs commands that could touch files outside your project
            folder or reach the internet. Keep those prompts on. If your version shows a{' '}
            <strong>Terminal Sandbox</strong> setting, keep that on too.
          </p>

          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start">
              <span className="text-teal-600 mr-2 mt-0.5">&#10003;</span>
              <span>
                <strong>Expect a brief approval prompt</strong> when Antigravity needs to talk to
                GitHub (pushing your branch or opening a pull request). Read the one-line summary
                and approve if it matches what you asked for.
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-teal-600 mr-2 mt-0.5">&#10003;</span>
              <span>
                <strong>Always read the summary before approving your pull request.</strong> Nothing
                reaches your live site until you say yes and GitHub&apos;s checks are green.
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-teal-600 mr-2 mt-0.5">&#10003;</span>
              <span>
                <strong>Keep your FFC footer intact.</strong> Never ask the assistant to delete the
                required Free For Charity attribution, EIN, Candid link, or privacy/policy pages.
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-red-500 mr-2 mt-0.5">&#10005;</span>
              <span>
                <strong>Never paste passwords, API keys, or GitHub tokens</strong> into the chat.
              </span>
            </li>
          </ul>
        </section>

        {/* 8. Troubleshooting */}
        <section
          id="troubleshooting"
          className="scroll-mt-20 bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8"
        >
          <div className="flex items-center mb-6">
            <span className="text-4xl mr-4" aria-hidden="true">
              🩺
            </span>
            <h2 className="text-2xl font-bold text-gray-900">8. Troubleshooting</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold text-gray-900 border border-gray-200">
                    What you see
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-900 border border-gray-200">
                    What to do
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-3 border border-gray-200 font-medium">
                    Google sign-in says account isn&apos;t eligible
                  </td>
                  <td className="p-3 border border-gray-200">
                    You signed in with a charity <strong>Google Workspace</strong> account (
                    <code>@yourcharity.org</code>). Sign out and sign in with your{' '}
                    <strong>personal Google / Gmail account</strong> instead.
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-3 border border-gray-200 font-medium">
                    Can I use this on my iPhone or Android?
                  </td>
                  <td className="p-3 border border-gray-200">
                    Yes. Google released a phone app and a web version in December 2026, and both
                    are on the free plan. We haven&apos;t tested them on our websites yet, so ask it
                    to open a pull request on something small first. We have used{' '}
                    <Link href="/guides/meta-muse" className="text-teal-700 underline">
                      Meta Muse
                    </Link>{' '}
                    this way, and it&apos;s free.
                  </td>
                </tr>
                <tr>
                  <td className="p-3 border border-gray-200 font-medium">
                    I ran out of free weekly quota
                  </td>
                  <td className="p-3 border border-gray-200">
                    Nothing on your live site is affected — any draft changes stay safely on their
                    branch. Wait for your weekly reset, use a New Conversation per edit, and make
                    sure GitHub Actions (not your laptop) runs the build checks.
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-3 border border-gray-200 font-medium">
                    It offers to build me an app
                  </td>
                  <td className="p-3 border border-gray-200">
                    Say no almost every time. An app is high risk, and it is usually a shortcut that
                    turns out badly. Ask which ready-made tool does the same job, and look at our{' '}
                    <a
                      href="https://freeforcharity.org/techstack/"
                      className="text-teal-700 underline"
                    >
                      tech stack
                    </a>{' '}
                    first.
                  </td>
                </tr>
                <tr>
                  <td className="p-3 border border-gray-200 font-medium">
                    GitHub says &ldquo;404&rdquo; or &ldquo;permission denied&rdquo;
                  </td>
                  <td className="p-3 border border-gray-200">
                    Confirm you accepted the invitation to your repo (see{' '}
                    <Link href="/site-owner/accept-invitation" className="text-teal-700 underline">
                      the walkthrough
                    </Link>
                    ) and that you connected the exact same GitHub username you gave FFC.
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-3 border border-gray-200 font-medium">
                    A GitHub check turned red on my pull request
                  </td>
                  <td className="p-3 border border-gray-200">
                    Nothing went live. Paste:{' '}
                    <em>
                      &ldquo;One of the GitHub checks failed on my pull request. Please read the
                      error log, fix it on the same branch, and explain what went wrong in plain
                      English.&rdquo;
                    </em>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-sm text-gray-600 mt-5">
            Still stuck? If we support your charity, <TicketOrEmail />. If that doesn&apos;t solve
            it, or you volunteer with us, text Clarke Moyer at{' '}
            <a href="sms:520-222-8104" className="text-teal-700 underline hover:text-teal-900">
              (520)&nbsp;222-8104
            </a>
            .
          </p>
        </section>

        {/* Footer nav */}
        <div className="bg-gradient-to-br from-gray-50 to-teal-50 rounded-xl shadow-lg p-6 md:p-8 border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Where to next</h2>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>
              <Link href="/site-owner" className="text-teal-700 underline hover:text-teal-900">
                &larr; Back to Edit Your Charity&apos;s Website
              </Link>
              <span className="text-gray-500"> &mdash; the complete site-owner path</span>
            </li>
            <li>
              <Link
                href="/site-owner/common-edits"
                className="text-teal-700 underline hover:text-teal-900"
              >
                Common Edits Cookbook
              </Link>
              <span className="text-gray-500">
                {' '}
                &mdash; copy-paste prompts for contact info, hours, photos, blogs &amp; more
              </span>
            </li>
            <li>
              <Link
                href="/developer-environment-setup/claude-desktop"
                className="text-teal-700 underline hover:text-teal-900"
              >
                Want the assistant we recommend? Claude on your computer and phone
              </Link>
            </li>
            <li>
              <Link
                href="/developer-environment-setup/google-antigravity"
                className="text-teal-700 underline hover:text-teal-900"
              >
                Want the full developer IDE setup? Google Antigravity for developers
              </Link>
            </li>
          </ul>
        </div>
      </main>
    </div>
  )
}
