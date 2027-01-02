import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import PromptBox from '@/components/PromptBox'

export const metadata: Metadata = {
  title: 'Use Meta Muse for Charity Website Work (Free Plan)',
  description:
    'Meta Muse is a free AI agent that connects to GitHub and can use a web browser. See real work it did for Free For Charity, where Claude suits better, and how to make your first safe website change.',
  keywords:
    'Meta Muse, free AI agent, Muse GitHub connector, Muse browser, edit charity website, nonprofit AI, Free For Charity, site owner, volunteer',
  alternates: { canonical: 'https://ffcadmin.org/guides/meta-muse/' },
}

const ANTHROPIC = {
  pricing: 'https://claude.com/pricing',
  github: 'https://claude.com/docs/connectors/github',
}

const MAIN_SITE = 'https://github.com/FreeForCharity/FFC-IN-freeforcharity.org'

/** Muse's work on FFC's own sites. Each one was checked against the public GitHub record. */
const stories = [
  {
    title: 'It turned a plan into a to-do list',
    need: 'We wanted pages for each volunteer role and internship, and had only the idea.',
    did: 'Muse wrote up about 20 tasks on GitHub on December 24. Claude built the volunteer pages from them the same day.',
    proof: [
      { label: 'One of the tasks', href: `${MAIN_SITE}/issues/619` },
      { label: 'The pages Claude built', href: `${MAIN_SITE}/pull/639` },
    ],
  },
  {
    title: 'It measured what works, with permission',
    need: 'We wanted to see which social posts lead people to volunteer or give.',
    did: 'Muse added code that tells Meta when a visitor clicks to volunteer or donate, but only if that visitor agreed to it. When we moved that job to Google Tag Manager, Muse took out the old code so nobody was counted twice.',
    proof: [
      { label: 'The first change', href: `${MAIN_SITE}/pull/662` },
      { label: 'The clean-up', href: `${MAIN_SITE}/pull/680` },
    ],
  },
  {
    title: 'It gave donors a proper thank-you',
    need: 'Donations finish with Zeffy, our donation service, so our own site never saw a gift go through.',
    did: 'Muse built a thank-you page for donors to land on. It can record a gift’s amount, but not who gave it.',
    proof: [{ label: 'The thank-you page change', href: `${MAIN_SITE}/pull/683` }],
  },
  {
    title: 'It dropped its own work when the plan changed',
    need: 'Muse had already written a similar change for this site when we chose Google Tag Manager instead.',
    did: 'Muse closed its change unpublished and left a note saying why, so the next person can follow what happened.',
    proof: [
      {
        label: 'The closed change and its note',
        href: 'https://github.com/FreeForCharity/FFC-IN-ffcadmin.org/pull/2225',
      },
    ],
  },
]

/** The day the Meta, GitHub and Anthropic pages linked below were last read. */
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

const sections = [
  { id: 'right-for-you', title: 'Is Muse right for you?' },
  { id: 'how-we-use-it', title: 'What Muse has done for us' },
  { id: 'before', title: 'Before you sign up' },
  { id: 'set-up', title: 'Set up Muse' },
  { id: 'first-change', title: 'Ask for your first change' },
  { id: 'browser', title: 'Let Muse use a browser, carefully' },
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
    claude:
      'Does the same on a paid plan, and our guides were written for it. On the free plan, its built-in GitHub connection only reads your files.',
  },
  {
    topic: 'Using a browser',
    muse: 'Has its own browser inside the chat. You can watch it or take over.',
    claude: 'Can use your Chrome through an extension, on a paid plan.',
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
    a: 'Meta says the free plan has a usage limit that refreshes, but it doesn’t publish the number. When you reach it, you can wait or pay for a bigger plan. Small changes, one at a time, make it last.',
  },
  {
    q: 'Muse can’t see my website’s repository. What now?',
    a: 'First check that you accepted both GitHub invitations, to our organization and to your website’s repository, and connected the same GitHub account. If it still can’t see it, text Clarke at (520) 222-8104, because Free For Charity may need to allow Muse on your repository.',
  },
  {
    q: 'Can I use Muse and Claude together?',
    a: 'Yes. Both propose changes in the same place, so you can switch whenever you like. Finish one change before you start the next, so two agents don’t change the same page.',
  },
  {
    q: 'What if Muse gets something wrong?',
    a: 'Nothing reaches your live site until the change is merged. Tell Muse what to fix, or close the pull request and start again. If something wrong did go live, text Clarke and we can put the earlier version back.',
  },
  {
    q: 'Can I use Muse for volunteer tasks on other charities’ sites?',
    a: 'Not yet. You can join our GitHub organization now, but our Bring Your Own Agent pilot leaves Muse out until we have read its terms. You can use it on your own charity’s site.',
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
          { label: 'Guides', href: '/guides' },
          { label: 'Meta Muse' },
        ]}
      />

      <div className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Use Meta Muse for charity website work
          </h1>
          <p className="text-blue-50 text-lg max-w-3xl">
            Muse is Meta&apos;s AI agent. On its free plan it connects to GitHub, where our charity
            websites live, and it can use a web browser. That makes it a main option we support
            alongside Claude, and the one to try first if you don&apos;t want to pay for an AI plan.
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
          <ul className="space-y-2 text-gray-700 mb-4 list-disc ml-5">
            <li>
              <strong>If you run a charity&apos;s site,</strong> you can follow this whole guide
              with your own website. You ask for a change, Muse makes it, and you read it and
              approve it. Nobody edits files by hand.
            </li>
            <li>
              <strong>If you volunteer with us,</strong> you can use Muse to draft social posts or
              get to know GitHub. It isn&apos;t cleared yet for volunteer work on a charity&apos;s
              website, as the{' '}
              <a href="#questions" className="text-blue-700 underline hover:text-blue-900">
                quick answers
              </a>{' '}
              explain.
            </li>
          </ul>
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
            <ExternalLink href={META.plans}>plans and who can use them</ExternalLink>. Anthropic
            lists{' '}
            <ExternalLink href={ANTHROPIC.pricing}>what each Claude plan includes</ExternalLink> and{' '}
            <ExternalLink href={ANTHROPIC.github}>what its GitHub connection can read</ExternalLink>
            . To set Claude up, see our{' '}
            <Link
              href="/developer-environment-setup/claude-desktop"
              className="text-blue-700 underline hover:text-blue-900"
            >
              Claude setup guide
            </Link>
            .
          </p>
        </Section>

        <Section id="how-we-use-it" title="What Muse has done for us">
          <p className="text-gray-700 mb-4">
            These are real jobs from December 24 to January 1. Four of them link to their public
            record on GitHub.
          </p>
          <div className="space-y-4">
            <article className="border border-gray-200 rounded-lg p-4 text-sm text-gray-700">
              <h3 className="font-bold text-gray-900 text-base mb-2">
                It helped a charity update its own site
              </h3>
              <p>
                One of our charities used Muse for more than 40 published changes to its own website
                between December 30 and January 1. They include clearer phone links, a filter for
                local help listings and a tidier phone layout.
              </p>
            </article>
            {stories.map((story) => (
              <article
                key={story.title}
                className="border border-gray-200 rounded-lg p-4 text-sm text-gray-700"
              >
                <h3 className="font-bold text-gray-900 text-base mb-2">{story.title}</h3>
                <p className="mb-2">
                  <strong>What we needed:</strong> {story.need}
                </p>
                <p className="mb-2">
                  <strong>What Muse did:</strong> {story.did}
                </p>
                <ul className="flex flex-wrap gap-x-5 gap-y-1">
                  {story.proof.map((link) => (
                    <li key={link.href}>
                      <ExternalLink href={link.href}>{link.label}</ExternalLink>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="mt-5 bg-amber-50 border-l-4 border-amber-500 p-4 rounded text-sm text-amber-900">
            <h3 className="font-bold mb-2">How the work got done</h3>
            <p>
              Muse connects to GitHub through Meta&apos;s app and works under the name of the person
              who connected it. It writes each change on a separate copy of the site, and GitHub
              tests that copy. Nothing goes live until the change is merged, so a person should read
              it first.
            </p>
          </div>
          <p className="mt-4 text-sm text-gray-700">
            Muse can help with words too. Our{' '}
            <ExternalLink href="https://freeforcharity.org/volunteer/social-media/">
              social media volunteers
            </ExternalLink>{' '}
            can draft posts with it, then rewrite until they sound like the charity.
          </p>
        </Section>

        <Section id="before" title="Before you sign up">
          <ul className="space-y-3 text-sm text-gray-700 list-disc ml-5">
            <li>
              <strong>Your chats can train Meta&apos;s AI</strong> unless you turn that off. Step 3
              below shows how.
            </li>
            <li>
              <strong>Your interests can be shared with Facebook and Instagram.</strong> Muse can
              write a summary of your interests and share it with your other Meta accounts. Meta
              turns this on by itself for anyone who signed up on or after December 22, 2026. Step 3
              turns it off too.
            </li>
            <li>
              <strong>Keep donor details out of it.</strong> Never give Muse donor details,
              passwords or anything private about the people you serve.
            </li>
            <li>
              <strong>We haven&apos;t read Muse&apos;s own terms.</strong> What we say about Muse
              comes from Meta&apos;s help pages and our own use. Read the terms yourself before you
              agree to them.
            </li>
          </ul>
        </Section>

        <Section id="set-up" title="Set up Muse">
          <p className="text-gray-700 mb-5">You do this once. It works from your phone.</p>
          <ol className="space-y-6">
            <Step n={1} title="Join our GitHub organization">
              <p>
                Everyone who works on our sites joins our GitHub organization first, site owners and
                volunteers alike. We give access by group, and GitHub only lets members into a
                group. It costs nothing.
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>
                  Create{' '}
                  <Link
                    href="/guides/github-account"
                    className="text-blue-700 underline hover:text-blue-900"
                  >
                    a free GitHub account
                  </Link>{' '}
                  and turn on{' '}
                  <Link
                    href="/guides/multi-factor-authentication"
                    className="text-blue-700 underline hover:text-blue-900"
                  >
                    a second sign-in step
                  </Link>
                  .
                </li>
                <li>
                  Text your GitHub username to Clarke at{' '}
                  <a
                    href="sms:520-222-8104"
                    className="text-blue-700 underline hover:text-blue-900"
                  >
                    (520)&nbsp;222-8104
                  </a>
                  . Site owners, add your charity&apos;s name. If your username was on your
                  application, you can skip this.
                </li>
                <li>
                  Accept the invitation that GitHub emails you. It lasts 7 days. Sign in to GitHub
                  as that username before you open it. If you see a 404 page, you are signed out or
                  in another account. The{' '}
                  <Link
                    href="/site-owner/accept-invitation#organization"
                    className="text-blue-700 underline hover:text-blue-900"
                  >
                    invitation walkthrough
                  </Link>{' '}
                  shows every click.
                </li>
                <li>
                  Site owners, accept the second invitation too. It is for your website&apos;s
                  repository, the place on GitHub where your site is kept.
                </li>
              </ul>
            </Step>
            <Step n={2} title="Sign up for Muse">
              <p>
                Start from <ExternalLink href={META.home}>Meta&apos;s own Muse page</ExternalLink>,
                which links to the phone apps and the website. You sign in with a Meta account,
                which you can make from your Facebook or Instagram account, an email address or a
                phone number. Read the terms before you agree to them.
              </p>
            </Step>
            <Step n={3} title="Turn off the two sharing settings">
              <p>
                <strong>Training on your chats:</strong> go to <strong>Settings</strong>, then{' '}
                <strong>Data controls</strong>. Switch off{' '}
                <strong>Help improve our AI models</strong> and confirm with{' '}
                <strong>Turn off</strong>.
              </p>
              <p>
                <strong>Your interests:</strong> go to <strong>Settings</strong>, then{' '}
                <strong>Connectors</strong>. Choose the <strong>Interests Connector</strong>, press{' '}
                <strong>Disconnect</strong>, and check that it says it is disconnected.
              </p>
              <p>
                Meta&apos;s page on{' '}
                <ExternalLink href={META.data}>managing your Muse data</ExternalLink> covers both,
                and how to delete what Muse has saved.
              </p>
            </Step>
            <Step n={4} title="Ask before every action">
              <p>
                In Muse, open <strong>Settings</strong>, then <strong>Permissions</strong>, and
                choose <strong>Always ask</strong> for connectors. Muse then checks with you before
                it does anything on GitHub. You can loosen this once you know how it behaves.
              </p>
            </Step>
            <Step n={5} title="Connect GitHub">
              <p>
                Go to <strong>Settings</strong>, then <strong>Connectors</strong>. Tap{' '}
                <strong>Connect</strong> next to GitHub and sign in to GitHub when it asks. The app
                GitHub shows you is called{' '}
                <ExternalLink href={META.githubApp}>Meta Muse AI</ExternalLink>. If GitHub lets you
                pick repositories, pick only your charity&apos;s site.
              </p>
              <p>
                Whatever Muse does on GitHub is done as you, under your name, so read each request
                before you allow it. Meta&apos;s{' '}
                <ExternalLink href={META.connectors}>connectors page</ExternalLink> explains how to
                disconnect it again.
              </p>
            </Step>
            <Step n={6} title="Check that it can see your site">
              <PromptBox accent="blue" label="Paste this into Muse">
                &ldquo;Look at my charity&apos;s website on GitHub:{' '}
                <strong>FreeForCharity/FFC-EX-&lt;your website address&gt;</strong>. Don&apos;t
                change anything. Tell me which charity it is for and list the pages it has.&rdquo;
              </PromptBox>
              <p>If it names your charity, you&apos;re set up.</p>
            </Step>
          </ol>
        </Section>

        <Section id="first-change" title="Ask for your first change">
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
                Manage my site: the full walkthrough for site owners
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
