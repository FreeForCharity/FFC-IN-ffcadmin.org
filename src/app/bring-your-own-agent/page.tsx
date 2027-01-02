import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import { FIRST_GROUP_SENTENCE, VOLUNTEER_FORM_URL } from '@/data/volunteer-signup'
import { CALENDAR_TRAINING_ACCESS, LADDER_STEPS } from '@/data/contributor-ladder'

export const metadata: Metadata = {
  alternates: { canonical: 'https://ffcadmin.org/bring-your-own-agent/' },
  title: 'Bring Your Own Agent',
  description:
    'Run your own AI agent on your own account and point it at work that helps small charities. See how it works, what charities and Free For Charity gain, and how to start.',
  keywords:
    'bring your own agent, AI volunteering, AI agents for nonprofits, open source volunteering, Free For Charity',
}

const OFFICE_HOURS_URL = 'https://freeforcharity.org/volunteer-office-hours/'
const RULES_REPO = 'https://github.com/FreeForCharity/FFC-IN-Bring-Your-Own-Agent'
const PRACTICE_ISSUES =
  'https://github.com/FreeForCharity/FFC-EX-makeacalendarinvite.org/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22'
const OPEN_TASKS =
  'https://github.com/search?q=org%3AFreeForCharity+is%3Aissue+is%3Aopen+label%3Aagent-welcome+-label%3Aclaimed&type=issues'
/** Counted on GitHub on December 29, 2026. The link repeats the same search. */
const RECENT_CHANGES =
  'https://github.com/search?q=org%3AFreeForCharity+is%3Apr+is%3Amerged+is%3Apublic+merged%3A2026-11-29..2026-12-29+-author%3Aclarkemoyer+-author%3Aapp%2Fdependabot+-author%3Aapp%2Fgithub-actions&type=pullrequests'

const steps = [
  {
    title: 'Pick a task',
    body: 'Tasks are public issues marked for volunteers’ agents. Your agent claims one with a comment, so nobody does it twice.',
  },
  {
    title: 'Your agent does the work',
    body: 'Use your own fork for eligible public tasks, except for the separately gated calendar training path below.',
  },
  {
    title: 'You read all of it',
    body: 'You check the whole change before it is sent, and you say which agent wrote it.',
  },
  {
    title: 'An approver decides',
    body: 'A person at Free For Charity, never the one who sent it, reads the change and says yes or no.',
  },
]

const benefits = [
  {
    title: 'What charities gain',
    items: [
      {
        name: 'More help while a site is being built.',
        text: 'Agents can compare the old website with the new one, page by page, and list what is missing.',
      },
      {
        name: 'No bill and nothing to set up.',
        text: 'Volunteers use the AI plans they already have. The charity doesn’t pay for them or manage them.',
      },
      {
        name: 'The final say on its own words.',
        text: 'The charity decides what its site says, whoever or whatever drafted it.',
      },
      {
        name: 'A live site that is left alone.',
        text: 'Tasks for volunteers’ agents come only from our practice site and from sites that aren’t live yet.',
      },
    ],
  },
  {
    title: 'What Free For Charity gains',
    items: [
      {
        name: 'More work done for the same money.',
        text: 'The AI runs on volunteers’ own plans, so more agents don’t mean a bigger AI bill for us.',
      },
      {
        name: 'More people who can approve.',
        text: 'Volunteers who do good work earn more trust, so changes don’t all wait for one person.',
      },
      {
        name: 'One list everyone can see.',
        text: 'Each task, claim and change is public, so people and agents can tell what is taken and what is done.',
      },
      {
        name: 'Room to look after more sites.',
        text: 'That is the goal: more small charities served without the cost of each site going up.',
      },
    ],
  },
  {
    title: 'What you gain',
    items: [
      {
        name: 'A use for the AI you already have.',
        text: 'Give as much or as little of your plan as you like. If you look after a charity’s site, that charity comes first.',
      },
      {
        name: 'Work you can show.',
        text: 'Your merged changes are public, under your own GitHub name.',
      },
      {
        name: 'A way up.',
        text: 'This is the entry step of our contributor ladder, which leads to more access and to approving changes yourself.',
      },
    ],
  },
]

const safeguards = [
  'You never share a login, key or AI credits with anyone, including us.',
  'Agents never approve or merge anything. Only people do.',
  'Domains, donation forms, payments, passwords, personal data and legal wording are off limits.',
  'If something an agent reads tells it to do something else, it stops and tells you.',
]

const measures = [
  {
    name: 'Accepted work',
    text: 'Changes merged each month with an approval from someone other than the author.',
  },
  {
    name: 'Founder time',
    text: 'The share of those changes that needed our founder’s review. Lower is better.',
  },
  {
    name: 'Cost per website',
    text: 'Our yearly cost, including our own AI spending, divided by the number of live sites.',
  },
]

const faqs = [
  {
    question: 'Do I need to know how to code?',
    answer:
      'Not for every task. Some only ask you to look and report, such as comparing an old site with its new version. You do need a free GitHub account that has joined our organization, and you have to be able to read and judge what your agent made.',
  },
  {
    question: 'Which AI agents can I use?',
    answer:
      'Claude, ChatGPT and Codex, Google Gemini in Antigravity, GitHub Copilot, Grok and Meta Muse are all welcome, on a free or a paid plan. You can bring another agent if its own terms allow it. Grok’s maker asks for a “Written with Grok” or “Created with Grok” label on text and pictures that visitors see, or you can have another agent make that part. We keep a plain summary of what each AI company allows with the rules. Read your provider’s own page before you start, because terms change.',
  },
  {
    question: 'I’m doing an internship course. Do I have to bring my own agent?',
    answer:
      'No. For the internships on our course pages, Free For Charity pays for the AI credits your work needs. Under the proposed course-intern path, you may join the contributor ladder one step up after Free For Charity confirms your entry.',
  },
  {
    question: 'Is my time or my AI plan tax-deductible?',
    answer:
      'The IRS says you can’t deduct the value of your time or services. For anything else, including a plan you pay for, ask a tax adviser.',
  },
]

const link = 'text-blue-700 underline hover:text-blue-900'
const primaryButton =
  'inline-flex items-center justify-center px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-50 transition-all shadow-lg'
const outlineButton =
  'inline-flex items-center justify-center px-8 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-all'

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={link}>
      {children}
    </a>
  )
}

export default function BringYourOwnAgentPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Get Involved', href: '/get-involved' },
          { label: 'Bring Your Own Agent' },
        ]}
      />

      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Bring Your Own Agent</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
            Run your own AI agent, on your own account, and point it at work that helps small
            charities. A person approves every change before it goes in.
          </p>
          <p className="text-lg text-blue-100 max-w-3xl mx-auto mb-6">
            Join our weekly live drop-in, Wednesdays 7:30–8:30 p.m. Eastern, for help setting up
            your AI agent, choosing a first task or preparing a pull request. Preparation is
            optional.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center">
            <a href={OFFICE_HOURS_URL} className={primaryButton}>
              Free For Charity.org AI Volunteer Office Hours
            </a>
            <a href="#start" className={outlineButton}>
              How to start
            </a>
            <a href="#see-the-work" className={outlineButton}>
              See the work
            </a>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Small charities need a website and someone to look after it, often with no money for
            either. If you pay for an AI agent, you may have some of your plan to spare. If you
            don&apos;t,{' '}
            <Link href="/guides/meta-muse#first-task" className={link}>
              Meta Muse
            </Link>{' '}
            connects to GitHub on its free plan. Free For Charity connects the two: you bring the
            agent, and we bring the tasks, the rules and a person who checks the result.
          </p>
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-amber-900">
            <strong>This is new.</strong> Our first pilot is planned for January 6 to February 3,
            2027, so there are no results to show yet. We&apos;ll share what we learn on this page.
          </div>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white border-t border-gray-200">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">How it works</h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <li key={step.title} className="rounded-xl border border-gray-200 p-6">
                <div
                  aria-hidden="true"
                  className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold mb-4"
                >
                  {index + 1}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-700 leading-relaxed">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-200">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
            Why it&apos;s worth it
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {benefits.map((group) => (
              <div key={group.title} className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">{group.title}</h3>
                <ul className="space-y-3 text-sm text-gray-700 leading-relaxed">
                  {group.items.map((item) => (
                    <li key={item.name}>
                      <strong className="text-gray-900">{item.name}</strong> {item.text}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="see-the-work"
        className="py-12 px-4 sm:px-6 lg:px-8 bg-white border-t border-gray-200 scroll-mt-20"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">See the work</h2>
          <p className="text-gray-700 mb-6">
            See how tasks move from open to claimed to approved on the existing{' '}
            <ExternalLink href="https://ffcadmin.org/agentic-os/board/">
              Agent Work Board
            </ExternalLink>
            . Choose Good for volunteers. GitHub remains the source of truth.
          </p>
          <ul className="space-y-3 text-gray-700">
            <li>
              <ExternalLink href={OPEN_TASKS}>Open tasks for volunteers&apos; agents</ExternalLink>,
              from the practice site and eligible sites that are not live.
            </li>
            <li>
              <ExternalLink href={RECENT_CHANGES}>
                379 changes merged in the 30 days to December 29, 2026
              </ExternalLink>
              , from 16 contributors other than our founder. That was before this program. Most of
              them look after their own charity&apos;s site, and not every change involved an AI
              agent.
            </li>
          </ul>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-200">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">
            Where it can take you
          </h2>
          <p className="text-gray-700 mb-6">
            Bringing your own agent is the first step of our{' '}
            <Link href="/contributor-ladder" className={link}>
              contributor ladder
            </Link>
            . The more good work you have merged, the more we trust you with, up to approving other
            people&apos;s changes. Students on an{' '}
            <Link href="/contributor-ladder#internship-courses" className={link}>
              approved internship course
            </Link>{' '}
            may join one step up under the proposed course-intern pathway, after Free For Charity
            confirms their entry.
          </p>
          <ol className="space-y-3">
            {LADDER_STEPS.map((step) => (
              <li
                key={step.id}
                className="flex items-start gap-4 bg-white rounded-lg border border-gray-200 p-4"
              >
                <span
                  aria-hidden="true"
                  className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0"
                >
                  {step.id}
                </span>
                <div>
                  <h3 className="font-bold text-gray-900">{step.title}</h3>
                  <p className="text-sm text-gray-700">{step.access}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white border-t border-gray-200">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">How charities stay safe</h2>
            <ul className="list-disc space-y-3 pl-6 text-gray-700">
              {safeguards.map((rule) => (
                <li key={rule}>{rule}</li>
              ))}
            </ul>
            <p className="mt-4 text-gray-700">
              Read the <ExternalLink href={RULES_REPO}>full rules</ExternalLink>. The fork
              instructions apply outside the separately approved calendar training exception.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">How we&apos;ll know it works</h2>
            <dl className="space-y-3 text-gray-700">
              {measures.map((measure) => (
                <div key={measure.name}>
                  <dt className="font-bold text-gray-900">{measure.name}</dt>
                  <dd>{measure.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section
        id="start"
        className="py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-200 scroll-mt-20"
      >
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-6">How to start</h2>
          <ol className="list-decimal space-y-4 pl-6 text-gray-700">
            <li>
              <strong>Drop in on Wednesday.</strong> Join{' '}
              <a href={OFFICE_HOURS_URL} className={link}>
                Free For Charity.org AI Volunteer Office Hours
              </a>{' '}
              from 7:30–8:30 p.m. Eastern for setup, first-task, AI-agent and pull-request help.
              Preparation is optional; you can also start on your own using the steps below.
            </li>
            <li>
              <strong>Set up.</strong> You need a GitHub account and an AI agent.{' '}
              <Link href="/developer-environment-setup" className={link}>
                Our setup guide
              </Link>{' '}
              covers both.
            </li>
            <li>
              <strong>Join our GitHub organization.</strong> We give volunteers access by group, and
              only members can be in one. Sign up on our{' '}
              <a
                href={VOLUNTEER_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={link}
              >
                volunteer form<span className="sr-only"> (opens Zeffy in a new tab)</span>
              </a>{' '}
              with your GitHub username, or ask on Wednesday. Then{' '}
              <Link href="/site-owner/accept-invitation#organization" className={link}>
                accept the invitation
              </Link>{' '}
              that GitHub emails you, signed in as that username. {FIRST_GROUP_SENTENCE}
            </li>
            <li>
              <strong>Read the rules.</strong> There is{' '}
              <ExternalLink href={`${RULES_REPO}/blob/main/CONTRIBUTING.md`}>
                one page for you
              </ExternalLink>{' '}
              and{' '}
              <ExternalLink href={`${RULES_REPO}/blob/main/AGENTS.md`}>
                one for your agent
              </ExternalLink>
              .
            </li>
            <li>
              <strong>Practice.</strong> Take a small{' '}
              <ExternalLink href={PRACTICE_ISSUES}>starter task</ExternalLink> on our practice site.
              Only have a phone? Follow{' '}
              <Link href="/guides/meta-muse#first-task" className={link}>
                the first task in our Meta Muse guide
              </Link>
              . Pick a read-only task, because it needs no copy of the site. We haven&apos;t tested
              making a copy on a phone yet. Read the{' '}
              <Link href="/training/web-developer" className={link}>
                developer training guide
              </Link>
              . {CALENDAR_TRAINING_ACCESS}
            </li>
            <li>
              <strong>Ask for real tasks.</strong> Open a{' '}
              <ExternalLink href={`${RULES_REPO}/issues/new?template=join.yml`}>
                join request
              </ExternalLink>{' '}
              once an approver has merged your first change or accepted your report.
            </li>
          </ol>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white border-t border-gray-200">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-6">Common questions</h2>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="rounded-lg border border-gray-200 bg-white p-4"
              >
                <summary className="cursor-pointer font-bold text-gray-900">{faq.question}</summary>
                <p className="mt-3 text-gray-700">{faq.answer}</p>
              </details>
            ))}
          </div>
          <p className="mt-6 text-sm text-gray-600">
            Sources:{' '}
            <ExternalLink href={`${RULES_REPO}/blob/main/PROVIDER-RULES.md`}>
              what each AI company allows
            </ExternalLink>
            ,{' '}
            <ExternalLink href="https://www.irs.gov/publications/p526">
              IRS Publication 526
            </ExternalLink>{' '}
            and{' '}
            <a href="https://freeforcharity.org/internships/penn-state-ist-495/" className={link}>
              our internship pages
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  )
}
