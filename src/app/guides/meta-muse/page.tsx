import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import { VOLUNTEER_FORM_URL } from '@/data/volunteer-signup'
import GuideTechStack from '@/components/GuideTechStack'
import { TWO_PEOPLE_FAQ } from '@/data/website-tool-guides'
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
  terms: 'https://muse.ai/terms',
  plans: 'https://www.meta.com/help/subscriptions/1021145227643680/',
  connectors: 'https://www.meta.com/help/superintelligence/1687253048996149/',
  browser: 'https://www.meta.com/help/superintelligence/2124746764949121/',
  approvals: 'https://www.meta.com/help/superintelligence/1385290430137537/',
  data: 'https://www.meta.com/help/superintelligence/2225571704857152/',
  githubApp: 'https://github.com/apps/meta-muse-ai',
}

const RULES_REPO = 'https://github.com/FreeForCharity/FFC-IN-Bring-Your-Own-Agent'
const PRACTICE_SITE = 'https://github.com/FreeForCharity/FFC-EX-makeacalendarinvite.org'

/** The same places the Bring Your Own Agent page sends volunteers. */
const VOLUNTEER = {
  site: PRACTICE_SITE,
  practice: `${PRACTICE_SITE}/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22`,
  join: `${RULES_REPO}/issues/new?template=join.yml`,
  tasks:
    'https://github.com/search?q=org%3AFreeForCharity+is%3Aissue+is%3Aopen+label%3Aagent-welcome+-label%3Aclaimed&type=issues',
  officeHours: 'https://freeforcharity.org/volunteer-office-hours/',
}

const sections = [
  { id: 'right-for-you', title: 'Is Muse right for you?' },
  { id: 'how-we-use-it', title: 'What Muse has done for us' },
  { id: 'before', title: 'Before you sign up' },
  { id: 'set-up', title: 'Set up Muse' },
  { id: 'first-change', title: 'Site managers: your first change' },
  { id: 'first-task', title: 'Volunteers: your first task' },
  { id: 'browser', title: 'Let Muse use a browser, carefully' },
  { id: 'questions', title: 'Quick answers' },
]

const comparison = [
  {
    topic: 'Cost',
    muse: 'Free with a usage limit. Meta’s paid plans, from $20 a month, raise the limit.',
    claude:
      'Paid. A Claude Team standard seat is $20 a person each month on a yearly plan, or $8 for a 501(c)(3).',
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
  'The decision on who gets your charity’s help. Muse’s terms say a person has to really review choices like that.',
]

const faqs = [
  TWO_PEOPLE_FAQ,
  {
    q: 'How much can I do on the free plan?',
    a: 'Meta says the free plan has a usage limit that refreshes, but it doesn’t publish the number. When you reach it, you can wait or pay for a bigger plan. Small changes, one at a time, make it last.',
  },
  {
    q: 'Muse can’t see my website’s repository. What now?',
    a: 'First check that you accepted our invitation and connected the same GitHub account. If you volunteer, also check that you picked your own copy of the site when you connected. If it still can’t see it, text Clarke at (520) 222-8104, because Free For Charity may need to allow Muse on your repository.',
  },
  {
    q: 'Can I use Muse and Claude together?',
    a: 'Yes. Both propose changes in the same place, so you can switch whenever you like. Finish one change before you start the next, so two agents don’t change the same page.',
  },
  {
    q: 'What if Muse gets something wrong?',
    a: 'Nothing reaches your live site until you say yes. Tell Muse what to fix, or close the pull request and start again. If something wrong did go live, text Clarke and we can put the earlier version back.',
  },
  {
    q: 'Can I use Muse for volunteer tasks on other charities’ sites?',
    a: 'Yes. Muse is welcome in our Bring Your Own Agent pilot and in all our volunteer work, like every other agent we use. Follow “Volunteers: your first task” above. If you also look after your own charity’s site, its work comes first.',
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
              <strong>If you run a charity&apos;s site,</strong> you can use Muse on your own
              website. You ask for a change, Muse makes it, and you read it and approve it. Nobody
              edits files by hand.
            </li>
            <li>
              <strong>If you volunteer with us,</strong> you can use Muse for your volunteer tasks,
              from checking a page to changing a charity&apos;s site. It works in a copy of the
              site, you read the change, and one of our approvers publishes it. Set up Muse, then
              follow{' '}
              <a href="#first-task" className="text-blue-700 underline hover:text-blue-900">
                your first volunteer task
              </a>
              .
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
                between December 30 and January 1. They include a city filter for its list of local
                help, call buttons that show the phone number and a smaller cookie notice on phones.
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
              tests that copy. Nothing goes live until a person says yes and the change is merged.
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
              <strong>Your work stays yours, but it can train Meta&apos;s AI.</strong> You own what
              you make with Muse. Meta may use it, and your chats, to improve its AI unless you turn
              that off. Step 3 below shows how.
            </li>
            <li>
              <strong>Your interests can be shared with Facebook and Instagram.</strong> Muse can
              write a summary of your interests and share it with your other Meta accounts, and it
              can shape the ads you see. Meta turns this on by itself for anyone who signed up on or
              after December 22, 2026. Step 3 turns it off too.
            </li>
            <li>
              <strong>Keep donor details out of it.</strong> Meta can log and review what Muse does,
              so never give it donor details, passwords or anything private about the people you
              serve.
            </li>
            <li>
              <strong>You must be 18 or older.</strong> That is in{' '}
              <ExternalLink href={META.terms}>Muse&apos;s terms</ExternalLink>, which you agree to
              when you sign up, so read them first. In the US they send disputes to arbitration, and
              you have 30 days to opt out of that. Meta&apos;s general terms apply too.
            </li>
          </ul>
        </Section>

        <Section id="set-up" title="Set up Muse">
          <p className="text-gray-700 mb-5">
            You do this once, on a computer or in Muse&apos;s phone app. We haven&apos;t tested the
            GitHub steps on a phone yet.
          </p>
          <ol className="space-y-6">
            <Step n={1} title="Get your GitHub access">
              <p>
                First create{' '}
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
                . What comes next depends on what you do with us.
              </p>
              <p>
                <strong>You only manage your own charity&apos;s site:</strong> text your GitHub
                username and your charity&apos;s name to Clarke at{' '}
                <a href="sms:520-222-8104" className="text-blue-700 underline hover:text-blue-900">
                  (520)&nbsp;222-8104
                </a>
                . If your username was on your application, you can skip that. Then{' '}
                <Link
                  href="/site-owner/accept-invitation"
                  className="text-blue-700 underline hover:text-blue-900"
                >
                  accept one invitation
                </Link>
                , to your website&apos;s repository, which is the place on GitHub where your site is
                kept. You don&apos;t need to join our organization.
              </p>
              <p>
                <strong>You volunteer with us:</strong> join our GitHub organization, because we
                give volunteers access by group and GitHub only lets members into a group. It costs
                nothing. Sign up on our{' '}
                <ExternalLink href={VOLUNTEER_FORM_URL}>volunteer form</ExternalLink> with your
                GitHub username, then accept{' '}
                <ExternalLink href="https://github.com/orgs/FreeForCharity/invitation">
                  the invitation to join
                </ExternalLink>
                .
              </p>
              <p>
                GitHub emails the invitation, and it lasts 7 days. Sign in to GitHub as that
                username before you open it. If you see a 404 page, you are signed out or in another
                account.
              </p>
            </Step>
            <Step n={2} title="Sign up for Muse">
              <p>
                Start from <ExternalLink href={META.home}>Meta&apos;s own Muse page</ExternalLink>,
                which links to the phone apps and the website. You sign in with a Meta account,
                which you can make from your Facebook or Instagram account, an email address or a
                phone number. Read <ExternalLink href={META.terms}>the terms</ExternalLink> before
                you agree to them.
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
                it does anything on GitHub. Its terms say you answer for what it does, and that a
                person should review changes before they happen. If you loosen this later, still
                read every change before it goes live.
              </p>
            </Step>
            <Step n={5} title="Connect GitHub">
              <p>
                Go to <strong>Settings</strong>, then <strong>Connectors</strong>. Tap{' '}
                <strong>Connect</strong> next to GitHub and sign in to GitHub when it asks. The app
                GitHub shows you is called{' '}
                <ExternalLink href={META.githubApp}>Meta Muse AI</ExternalLink>. If GitHub lets you
                pick repositories, pick only the one you need: your charity&apos;s site, or your own
                copy of a site if you volunteer.
              </p>
              <p>
                <strong>It has to exist first.</strong> We create your charity&apos;s repository,
                and the invitation in Step 1 gives you access to it. If you volunteer, make your
                copy before you connect: open{' '}
                <ExternalLink href={VOLUNTEER.site}>our practice site on GitHub</ExternalLink>,
                press <strong>Fork</strong>, then <strong>Create fork</strong>. On a phone, see{' '}
                <a href="#first-task" className="text-blue-700 underline hover:text-blue-900">
                  Step 2 of your first task
                </a>
                . A read-only task needs no copy.
              </p>
              <p>
                Connect only accounts that are yours to use. Whatever Muse does on GitHub is done as
                you, under your name, so read each request before you allow it. Meta&apos;s{' '}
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
              <p>
                If it names your charity, Muse found the right site. That doesn&apos;t prove it can
                work there yet, because anyone can read a public repository. Your first small
                change, in the next section, is the real test.
              </p>
              <PromptBox accent="blue" label="If you volunteer, paste this instead">
                &ldquo;Look at our practice website on GitHub:{' '}
                <strong>FreeForCharity/FFC-EX-makeacalendarinvite.org</strong>. Don&apos;t change
                anything. Tell me what the website is for and list the pages it has.&rdquo;
              </PromptBox>
            </Step>
          </ol>
        </Section>

        <Section id="first-change" title="Site managers: your first change">
          <p className="text-gray-700 mb-5">
            This is for your own charity&apos;s site. Pick something small, like one sentence or
            your phone number. Muse drafts the change as a <strong>pull request</strong>, which is a
            page that shows what would change before it goes live.
          </p>
          <ol className="space-y-6">
            <Step n={1} title="Ask for one change">
              <PromptBox accent="blue" label="Paste this and fill in the blanks">
                &ldquo;In <strong>FreeForCharity/FFC-EX-&lt;your website address&gt;</strong>,
                please{' '}
                <strong>&lt;your change, such as: update our phone number to 555-0100&gt;</strong>.
                Read AGENTS.md in that repository first and follow it. Work on a new branch, open a
                pull request and wait for the checks. Fix anything that fails. Then tell me in plain
                words what you changed and show me how it looks. Don&apos;t merge until I say
                yes.&rdquo;
              </PromptBox>
            </Step>
            <Step n={2} title="Look at the change">
              <p>
                Read what Muse says it changed, and look at the picture or the page it shows you. If
                it touched anything you didn&apos;t ask for, tell it to put that back. To see every
                line, open the pull request and choose <strong>Files changed</strong>. Red is the
                old wording and green is the new.
              </p>
            </Step>
            <Step n={3} title="Say yes">
              <PromptBox accent="blue" label="Paste this into Muse">
                &ldquo;Yes, merge that pull request. Then check the live page and tell me what you
                see.&rdquo;
              </PromptBox>
              <p>
                <strong>Merging</strong> puts the change on your live site, a few minutes later.
                With <strong>Always ask</strong> on, Muse checks with you once more before it acts
                on GitHub, so allow it. We haven&apos;t confirmed that Muse&apos;s GitHub connection
                can merge on every site. If it says it can&apos;t, see{' '}
                <Link
                  href="/site-owner#merge-help"
                  className="text-blue-700 underline hover:text-blue-900"
                >
                  what to say next
                </Link>
                .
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

        <Section id="first-task" title="Volunteers: your first task">
          <p className="text-gray-700 mb-5">
            Start on our practice site, Make a Calendar Invite. Muse works in your own copy of it,
            called a <strong>fork</strong>, so nothing changes on the real site until one of our
            approvers says yes. Every later task works the same way.
          </p>
          <ol className="space-y-6">
            <Step n={1} title="Pick a task and claim it">
              <p>
                Open the <ExternalLink href={VOLUNTEER.practice}>starter tasks</ExternalLink>. The
                ones called <strong>Read-only practice</strong> are a good first pick, because Muse
                only looks and reports.
              </p>
              <p>
                Then add a comment to the task, so nobody else does it too:{' '}
                <strong className="break-words">
                  CLAIM: &lt;your GitHub name&gt; with Muse, &lt;date and time in UTC&gt;
                </strong>
                . You have 48 hours to send your change.
              </p>
            </Step>
            <Step n={2} title="Make your own copy of the site">
              <p>
                Open <ExternalLink href={VOLUNTEER.site}>the practice site on GitHub</ExternalLink>,
                press <strong>Fork</strong>, then <strong>Create fork</strong>. In Muse, check that
                the GitHub connection can use that copy. You can skip this step if you made the copy
                when you set up Muse, or for a read-only task.
              </p>
              <p>
                <strong>On a phone:</strong> use{' '}
                <ExternalLink href="https://github.com/mobile">GitHub&apos;s own app</ExternalLink>,
                because GitHub says you can make the copy there. We haven&apos;t tested it
                ourselves. If it doesn&apos;t work, make the copy on a computer, or pick a read-only
                task instead.
              </p>
              <p>
                If we later add you to a group for a site, you won&apos;t need a copy of that one.
              </p>
            </Step>
            <Step n={3} title="Give Muse the task">
              <PromptBox accent="blue" label="Paste this and fill in the blanks">
                &ldquo;Do this task for me: <strong>&lt;link to the task&gt;</strong>. First read
                AGENTS.md in FreeForCharity/FFC-IN-Bring-Your-Own-Agent and in the site&apos;s
                repository, and follow both. Work on a new branch in my copy,{' '}
                <strong>&lt;your GitHub name&gt;/FFC-EX-makeacalendarinvite.org</strong>, and change
                only what the task names. Show me the whole change. When I say yes, open a pull
                request to FreeForCharity/FFC-EX-makeacalendarinvite.org and say in it that Muse
                wrote the change. Do not merge it.&rdquo;
              </PromptBox>
              <p>
                If Muse can&apos;t open the pull request, open your copy on GitHub, press{' '}
                <strong>Contribute</strong>, then <strong>Open pull request</strong>. For a
                read-only task, ask Muse for a report, check it against the site, and post it on the
                task as a comment.
              </p>
            </Step>
            <Step n={4} title="Read all of it yourself">
              <p>
                Open <strong>Files changed</strong> in the pull request and read every line. You
                answer for the change, whichever agent wrote it. The tests on your first change may
                wait until one of us starts them. If one turns red, ask Muse to read the error and
                fix it.
              </p>
            </Step>
            <Step n={5} title="An approver checks it">
              <p>
                A person at Free For Charity reads your change and merges it, or asks you for a fix.
                Answer them yourself, and let Muse make the fix. Nobody approves their own change.
              </p>
              <p>
                For a read-only task, an approver reads your report and says on the task whether it
                is accepted. The{' '}
                <ExternalLink href={`${RULES_REPO}/blob/main/APPROVERS.md`}>
                  approvers page
                </ExternalLink>{' '}
                names them.
              </p>
            </Step>
            <Step n={6} title="Ask for real tasks">
              <p>
                Once your first change is merged or your report is accepted, send us a{' '}
                <ExternalLink href={VOLUNTEER.join}>join request</ExternalLink> and name Meta Muse
                as your agent. After we add you, pick from the{' '}
                <ExternalLink href={VOLUNTEER.tasks}>open tasks</ExternalLink>.
              </p>
            </Step>
          </ol>
          <p className="mt-6 text-sm text-gray-700">
            <strong>Want company?</strong> Bring Muse to our{' '}
            <ExternalLink href={VOLUNTEER.officeHours}>volunteer office hours</ExternalLink>,
            Wednesdays 7:30 to 8:30 p.m. Eastern. The{' '}
            <Link
              href="/bring-your-own-agent"
              className="text-blue-700 underline hover:text-blue-900"
            >
              Bring Your Own Agent
            </Link>{' '}
            page explains how the program works.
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

        <GuideTechStack slug="meta-muse" />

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
