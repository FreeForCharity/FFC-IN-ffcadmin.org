import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import PromptBox from '@/components/PromptBox'

export const metadata: Metadata = {
  title: 'Edit Your Charity Website with Meta Muse (Free Plan)',
  description:
    'Meta Muse is a free AI agent that connects to GitHub and can use a web browser. See how Free For Charity uses it, where it falls short of Claude, and how to make your first safe website edit.',
  keywords:
    'Meta Muse, free AI agent, Muse GitHub connector, Muse browser, edit charity website, nonprofit AI, Free For Charity, site owner',
  alternates: { canonical: 'https://ffcadmin.org/site-owner/meta-muse/' },
}

/** The day the Meta and GitHub pages linked below were last read. */
const CHECKED_ON = 'January 1, 2027'

const META = {
  home: 'https://ai.meta.com/muse/',
  plans: 'https://www.meta.com/help/subscriptions/1021145227643680/',
  connectors: 'https://www.meta.com/help/superintelligence/1687253048996149/',
  browser: 'https://www.meta.com/help/superintelligence/2124746764949121/',
  approvals: 'https://www.meta.com/help/superintelligence/1385290430137537/',
  data: 'https://www.meta.com/help/superintelligence/2225571704857152/',
  githubApp: 'https://github.com/apps/meta-muse-ai',
}

const MAIN_SITE = 'https://github.com/FreeForCharity/FFC-IN-freeforcharity.org'
const ANB_CHANGES =
  'https://github.com/FreeForCharity/FFC-EX-anbministries.org/pulls?q=is%3Apr+is%3Amerged+created%3A2026-12-30..2027-01-01'

const sections = [
  { id: 'right-for-you', title: 'Is Muse right for you?' },
  { id: 'how-we-use-it', title: 'How we have been using it' },
  { id: 'set-up', title: 'Set up Muse' },
  { id: 'first-edit', title: 'Make your first safe edit' },
  { id: 'browser', title: 'Let Muse use a browser, carefully' },
  { id: 'privacy', title: 'Check two privacy settings' },
  { id: 'questions', title: 'Quick answers' },
]

const comparison = [
  {
    topic: 'Cost',
    muse: 'Free with a usage limit. Meta’s paid plans, from $20 a month, raise the limit.',
    claude: 'We recommend the paid Pro plan. Nonprofits can apply for a discount on team plans.',
  },
  {
    topic: 'Editing your site',
    muse: 'Connects to GitHub and proposes changes for you to read.',
    claude: 'Does the same, and our guides were written for it.',
  },
  {
    topic: 'Using a browser',
    muse: 'Has its own browser inside the chat. You can watch it or take over.',
    claude: 'Can use your Chrome through an extension.',
  },
  {
    topic: 'Big jobs',
    muse: 'You may reach the free limit partway and have to wait for it to refresh.',
    claude: 'Our first choice for building pages and longer work.',
  },
]

const dontHandOver = [
  'Passwords, recovery codes or sign-in codes. Take control and type them yourself.',
  'Your bank, payroll or payment accounts.',
  'Donor names, donation records, or anything about the people you serve.',
  'Your domain or DNS settings. Free For Charity looks after those with you.',
]

const faqs = [
  {
    q: 'How much can I do on the free plan?',
    a: 'Meta says the free plan has a usage limit that refreshes, but it doesn’t publish the number. When you reach it, you can wait or pay for a bigger plan. Small edits, one at a time, make it last.',
  },
  {
    q: 'Muse can’t see my website’s repository. What now?',
    a: 'First check that you accepted your GitHub invitation and connected the same GitHub account. If it still can’t see it, text Clarke at (520) 222-8104, because Free For Charity may need to allow Muse on your repository.',
  },
  {
    q: 'Can I use Muse and Claude together?',
    a: 'Yes. Both propose changes in the same place, so you can switch whenever you like. Finish one change before you start the next, so two agents don’t edit the same page.',
  },
  {
    q: 'What if Muse gets something wrong?',
    a: 'Nothing reaches your live site until the change is merged. Tell Muse what to fix, or close the pull request and start again. If something wrong did go live, text Clarke and we can put the earlier version back.',
  },
  {
    q: 'Can I use Muse for volunteer tasks on other charities’ sites?',
    a: 'Not yet. Our Bring Your Own Agent pilot leaves Muse out until we have finished checking its terms. You can use it on your own charity’s site.',
  },
]

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-blue-700 underline hover:text-blue-900"
    >
      {children}
    </a>
  )
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8 scroll-mt-24"
    >
      <h2 id={`${id}-title`} className="text-2xl font-bold text-gray-900 mb-4">
        {title}
      </h2>
      {children}
    </section>
  )
}

function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <li className="flex items-start">
      <span
        aria-hidden="true"
        className="flex-shrink-0 w-8 h-8 bg-blue-700 text-white rounded-full flex items-center justify-center font-bold mr-4"
      >
        {n}
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="font-bold text-gray-900">{title}</h3>
        <div className="text-sm text-gray-700 space-y-2 mt-1">{children}</div>
      </div>
    </li>
  )
}

export default function MetaMuseGuidePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Edit My Charity Website', href: '/site-owner' },
          { label: 'Meta Muse' },
        ]}
      />

      <div className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Edit your charity&apos;s website with Meta Muse
          </h1>
          <p className="text-blue-50 text-lg max-w-3xl">
            Muse is Meta&apos;s AI agent. On its free plan it connects to GitHub, where your website
            lives, and it can use a web browser. That makes it a main option we support alongside
            Claude, and the one to try first if you don&apos;t want to pay for an AI plan.
          </p>
          <p className="mt-4 text-sm text-blue-100 max-w-3xl">
            Muse is Meta&apos;s product, not ours, and Meta didn&apos;t write or endorse this page.
            We last checked the details on {CHECKED_ON}.
          </p>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <nav aria-label="On this page" className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8">
          <h2 className="text-lg font-bold text-gray-900 mb-3">On this page</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-sm">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="inline-block py-1.5 text-blue-700 underline hover:text-blue-900"
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <Section id="right-for-you" title="Is Muse right for you?">
          <p className="text-gray-700 mb-4">
            <strong>Choose Muse</strong> if you want to start free and mostly make small changes,
            like new hours, a photo or a fixed typo. <strong>Choose Claude</strong> if you can pay
            for a plan or have a lot to build. Claude is still our first recommendation.
          </p>
          <dl className="space-y-4">
            {comparison.map((row) => (
              <div key={row.topic} className="border border-gray-200 rounded-lg p-4">
                <dt className="font-bold text-gray-900 mb-2">{row.topic}</dt>
                <dd className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-700">
                  <p>
                    <strong className="block text-blue-800">Muse</strong>
                    {row.muse}
                  </p>
                  <p>
                    <strong className="block text-amber-800">Claude</strong>
                    {row.claude}
                  </p>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm text-gray-700">
            Muse works in a phone app, on a computer and in WhatsApp. It isn&apos;t available in
            every country yet. Meta lists its{' '}
            <ExternalLink href={META.plans}>plans and who can use them</ExternalLink>. For Claude,
            see our{' '}
            <Link
              href="/developer-environment-setup/claude-desktop"
              className="text-blue-700 underline hover:text-blue-900"
            >
              Claude setup guide
            </Link>
            .
          </p>
        </Section>

        <Section id="how-we-use-it" title="How we have been using it">
          <p className="text-gray-700 mb-4">
            These are real changes, and you can open each one on GitHub.
          </p>
          <ul className="space-y-4 text-sm text-gray-700 list-disc ml-5">
            <li>
              <strong>A charity updating its own site.</strong> A.N.B. Ministries used Muse for{' '}
              <ExternalLink href={ANB_CHANGES}>more than 40 published changes</ExternalLink> between
              December 30 and January 1. They include clearer phone links, a filter for local help
              listings and a tidier phone layout.
            </li>
            <li>
              <strong>Turning a plan into a to-do list.</strong> On December 24, Muse wrote up about
              20 tasks for freeforcharity.org, mostly new volunteer and internship pages. Here is{' '}
              <ExternalLink href={`${MAIN_SITE}/issues/619`}>one of them</ExternalLink>. Claude then
              built <ExternalLink href={`${MAIN_SITE}/pull/639`}>the volunteer pages</ExternalLink>{' '}
              from those tasks the same day.
            </li>
            <li>
              <strong>Measuring what works.</strong> Muse added the code that{' '}
              <ExternalLink href={`${MAIN_SITE}/pull/662`}>
                counts volunteer sign-ups and donation clicks
              </ExternalLink>
              , and only for visitors who agree to it.
            </li>
            <li>
              <strong>Drafting social posts.</strong> Our{' '}
              <ExternalLink href="https://freeforcharity.org/volunteer/social-media/">
                social media volunteers
              </ExternalLink>{' '}
              can draft with Muse, then rewrite until it sounds like the charity.
            </li>
          </ul>
          <div className="mt-5 bg-amber-50 border-l-4 border-amber-500 p-4 rounded text-sm text-amber-900">
            <strong>It doesn&apos;t always get it right the first time.</strong> Hours after that
            counting code went live, Muse needed{' '}
            <a
              href={`${MAIN_SITE}/pull/680`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-medium hover:text-amber-950"
            >
              a second change
            </a>{' '}
            so visits weren&apos;t counted twice. That is why a person reads every change.
          </div>
        </Section>

        <Section id="set-up" title="Set up Muse">
          <p className="text-gray-700 mb-5">You do this once. It works from your phone.</p>
          <ol className="space-y-6">
            <Step n={1} title="Get your GitHub access ready">
              <p>
                You need{' '}
                <Link
                  href="/guides/github-account"
                  className="text-blue-700 underline hover:text-blue-900"
                >
                  a free GitHub account
                </Link>{' '}
                with{' '}
                <Link
                  href="/guides/multi-factor-authentication"
                  className="text-blue-700 underline hover:text-blue-900"
                >
                  a second sign-in step turned on
                </Link>
                , and you need to have{' '}
                <Link
                  href="/site-owner/accept-invitation"
                  className="text-blue-700 underline hover:text-blue-900"
                >
                  accepted the invitation
                </Link>{' '}
                to your charity&apos;s website.
              </p>
            </Step>
            <Step n={2} title="Sign up for Muse">
              <p>
                Start from <ExternalLink href={META.home}>Meta&apos;s own Muse page</ExternalLink>,
                which links to the phone apps and the website. You sign in with a Meta account,
                which you can make from your Facebook or Instagram account, an email address or a
                phone number. Read Meta&apos;s terms before you agree to them.
              </p>
            </Step>
            <Step n={3} title="Ask before every action">
              <p>
                In Muse, open <strong>Settings</strong>, then <strong>Permissions</strong>, and
                choose <strong>Always ask</strong> for connectors. Muse then checks with you before
                it does anything on GitHub. You can loosen this once you know how it behaves.
              </p>
            </Step>
            <Step n={4} title="Connect GitHub">
              <p>
                Go to <strong>Settings</strong>, then <strong>Connectors</strong>. Tap{' '}
                <strong>Connect</strong> next to GitHub and sign in to GitHub when it asks. The app
                GitHub shows you is called{' '}
                <ExternalLink href={META.githubApp}>Meta Muse AI</ExternalLink>. If GitHub lets you
                pick repositories, pick only your charity&apos;s site.
              </p>
              <p>
                Whatever Muse does on GitHub is done as you, under your name, so read each request
                before you allow it.
              </p>
            </Step>
            <Step n={5} title="Check that it can see your site">
              <PromptBox accent="blue" label="Paste this into Muse">
                &ldquo;Look at my charity&apos;s website on GitHub:{' '}
                <strong>FreeForCharity/FFC-EX-&lt;your website address&gt;</strong>. Don&apos;t
                change anything. Tell me which charity it is for and list the pages it has.&rdquo;
              </PromptBox>
              <p>If it names your charity, you&apos;re set up.</p>
            </Step>
          </ol>
        </Section>

        <Section id="first-edit" title="Make your first safe edit">
          <p className="text-gray-700 mb-5">
            Pick something small, like one sentence or your phone number. Muse drafts the change as
            a <strong>pull request</strong>, which is a page that shows what would change before it
            goes live.
          </p>
          <ol className="space-y-6">
            <Step n={1} title="Ask for one change">
              <PromptBox accent="blue" label="Paste this and fill in the blanks">
                &ldquo;In <strong>FreeForCharity/FFC-EX-&lt;your website address&gt;</strong>,
                please{' '}
                <strong>&lt;your change, such as: update our phone number to 555-0100&gt;</strong>.
                Read AGENTS.md in that repository first and follow it. Work on a new branch and open
                a pull request. Do not merge it. Then tell me in plain words what you changed and
                give me the link.&rdquo;
              </PromptBox>
            </Step>
            <Step n={2} title="Read the change yourself">
              <p>
                Open the link and choose <strong>Files changed</strong>. Red is the old wording and
                green is the new. If Muse touched anything you didn&apos;t ask for, tell it to put
                that back.
              </p>
            </Step>
            <Step n={3} title="Wait for the green checks">
              <p>
                GitHub tests the site for a few minutes. If a check turns red, ask Muse to read the
                error and fix it.
              </p>
            </Step>
            <Step n={4} title="Publish it yourself">
              <p>
                When you&apos;re happy, press the merge button on GitHub, which may say{' '}
                <strong>Merge when ready</strong>. Your site updates a few minutes later. Keep this
                last step for yourself rather than Muse.
              </p>
            </Step>
          </ol>
          <p className="mt-6 text-sm text-gray-700">
            For more ready-made requests, open the{' '}
            <Link
              href="/site-owner/common-edits"
              className="text-blue-700 underline hover:text-blue-900"
            >
              common edits cookbook
            </Link>
            . Its prompts work in Muse too.
          </p>
        </Section>

        <Section id="browser" title="Let Muse use a browser, carefully">
          <p className="text-gray-700 mb-4">
            Muse has a web browser inside the chat. It is handy for looking at your live site after
            a change, finding broken links, or checking how a page reads. Tap{' '}
            <strong>Open browser</strong> to watch, and <strong>Take control of the browser</strong>{' '}
            to step in.
          </p>
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded mb-4">
            <h3 className="font-bold text-red-900 mb-2">Don&apos;t hand Muse any of these</h3>
            <ul className="space-y-1 text-sm text-red-900 list-disc ml-5">
              {dontHandOver.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <p className="text-sm text-gray-700 mb-3">
            <strong>Be extra careful with the Muse extension for Chrome.</strong> Meta says it can
            use any website you&apos;re already signed in to, without asking you to sign in again.
            Sign out of your bank, donor and email accounts first, or stay with the browser inside
            the chat.
          </p>
          <p className="text-sm text-gray-700">
            Meta explains <ExternalLink href={META.browser}>how the browser works</ExternalLink> and{' '}
            <ExternalLink href={META.approvals}>how to approve or stop an action</ExternalLink>. It
            also says you&apos;re responsible for what Muse does for you.
          </p>
        </Section>

        <Section id="privacy" title="Check two privacy settings">
          <p className="text-gray-700 mb-4">
            Both of these may be on when you start, and you can turn them off.
          </p>
          <ul className="space-y-3 text-sm text-gray-700 list-disc ml-5">
            <li>
              <strong>Training Meta&apos;s AI on your chats.</strong> Go to{' '}
              <strong>Settings</strong>, then <strong>Data controls</strong>, and switch off{' '}
              <strong>Help improve our AI models</strong>.
            </li>
            <li>
              <strong>Sharing your interests with Facebook and Instagram.</strong> Go to{' '}
              <strong>Settings</strong>, then <strong>Connectors</strong>, choose the{' '}
              <strong>Interests Connector</strong> and disconnect it. Meta connects it by itself for
              anyone who signed up on or after December 22, 2026.
            </li>
          </ul>
          <p className="mt-4 text-sm text-gray-700">
            Meta&apos;s page on{' '}
            <ExternalLink href={META.data}>managing your Muse data</ExternalLink> covers both, and
            how to delete what Muse has saved. Its{' '}
            <ExternalLink href={META.connectors}>connectors page</ExternalLink> shows how to
            disconnect GitHub.
          </p>
        </Section>

        <Section id="questions" title="Quick answers">
          <dl className="space-y-4">
            {faqs.map((f) => (
              <div key={f.q} className="border-l-4 border-blue-200 pl-4">
                <dt className="font-bold text-gray-900 text-sm">{f.q}</dt>
                <dd className="text-sm text-gray-700">{f.a}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <div className="bg-blue-50 rounded-xl p-6 md:p-8 border border-blue-200">
          <h2 className="text-xl font-bold text-gray-900 mb-3">Where to next</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/site-owner" className="text-blue-700 underline hover:text-blue-900">
                Edit my charity website: the full walkthrough
              </Link>
            </li>
            <li>
              <Link
                href="/developer-environment-setup"
                className="text-blue-700 underline hover:text-blue-900"
              >
                Compare every AI agent we support
              </Link>
            </li>
            <li>
              <Link
                href="/guides/goodstack"
                className="text-blue-700 underline hover:text-blue-900"
              >
                Get nonprofit discounts through Goodstack
              </Link>
            </li>
          </ul>
        </div>
      </main>
    </div>
  )
}
