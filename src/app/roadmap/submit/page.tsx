import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import { SUPPORT_LINE, WEBSITE_HELP } from '@/data/charity-messaging'

export const metadata: Metadata = {
  title: 'Submit a Request',
  description:
    'Apply for Free For Charity service, find out how to change your charity’s website, request another service, or ask a question. FFC reviews new requests, usually within a few days.',
  keywords:
    'apply Free For Charity, charity application, FFC intake, request nonprofit website, change charity website',
  alternates: { canonical: 'https://ffcadmin.org/roadmap/submit/' },
}

const FFC_APPLICATION_URL = 'https://freeforcharity.org/help-for-charities/'
const INTAKE_ISSUE_URL =
  'https://github.com/FreeForCharity/FFC-IN-ffcadmin.org/issues/new?template=charity-intake.yml'
const ESCALATION_ISSUE_URL =
  'https://github.com/FreeForCharity/FFC-IN-ffcadmin.org/issues/new?template=escalation.yml'

interface PathCard {
  title: string
  body: string
  href: string
  cta: string
  external: boolean
}

const cards: PathCard[] = [
  {
    title: 'Apply for FFC service',
    body: 'New to FFC? Applications and mission-fit verification start on freeforcharity.org — our front door for new charities. We assess mission fit first, then offer the service products you are ready for.',
    href: FFC_APPLICATION_URL,
    cta: 'Apply at freeforcharity.org',
    external: true,
  },
  {
    title: 'I want to change my charity’s website',
    body: WEBSITE_HELP,
    href: '/site-owner/common-edits/',
    cta: 'Make a change yourself',
    external: false,
  },
  {
    title: 'I’m ready for the next service',
    body: 'Application approved, and ready for your website to be built or for another service? Open an intake issue, and we score your readiness and pass it to a sponsoring admin. Don’t use it to change a website you already have.',
    href: INTAKE_ISSUE_URL,
    cta: 'Open an intake issue',
    external: true,
  },
  {
    title: 'I have another question or concern',
    body: 'If we support your charity, open a ticket in your client area or email support@freeforcharity.org instead, which keeps it private. Community members and sponsoring admins can use the public form. Never put sensitive or security details in it.',
    href: ESCALATION_ISSUE_URL,
    cta: 'Open the public form',
    external: true,
  },
]

export default function SubmitPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Roadmap', href: '/roadmap' },
          { label: 'Submit a request' },
        ]}
      />

      <div className="bg-ffc-gradient-teal text-white">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold md:text-4xl">Submit a request</h1>
          <p className="mt-3 max-w-2xl text-lg text-teal-50">
            Pick the path that fits. New applications start on freeforcharity.org, FFC’s front door
            for charities and donors; structured intake and coordination continue here on GitHub.
          </p>
        </div>
      </div>

      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {cards.map((card) => (
            <div
              key={card.title}
              className="flex flex-col rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <h2 className="text-lg font-semibold text-gray-900">{card.title}</h2>
              <p className="mt-2 flex-grow text-sm text-gray-600">{card.body}</p>
              <a
                href={card.href}
                {...(card.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="mt-4 inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-teal-600 to-cyan-600 px-4 py-2 font-semibold text-white hover:opacity-90"
              >
                {card.cta} {card.external ? '↗' : ''}
              </a>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-xl border border-gray-200 bg-white p-6">
          <h2 className="text-xl font-bold text-gray-900">What happens next</h2>
          <ul className="mt-3 space-y-2 text-gray-700">
            <li>
              <strong>Reviewed usually within a few days.</strong> FFC reviews mission fit and
              prioritization-policy alignment, then sets your status on the public roadmap.
            </li>
            <li>
              <strong>Your charity appears on the roadmap</strong> as soon as you apply — even
              before your website-provisioning issue is opened on GitHub.
            </li>
            <li>
              <strong>Readiness is scored transparently.</strong> You’ll receive a breakdown with
              the top improvements to make. See the{' '}
              <Link href="/roadmap/methodology" className="text-blue-600 hover:underline">
                methodology
              </Link>
              .
            </li>
          </ul>
          <p className="mt-4 rounded-lg bg-teal-50 p-4 text-sm text-teal-900">
            Hitting a technical snag submitting? Text <strong>520-222-8104</strong> and an FFC admin
            will help you get unstuck so you can finish the submission yourself.
          </p>
          <p className="mt-3 text-sm text-gray-700">{SUPPORT_LINE}</p>
        </div>
      </main>
    </div>
  )
}
