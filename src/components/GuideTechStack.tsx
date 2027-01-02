import Link from 'next/link'
import {
  GUIDE_STACK,
  STACK_SECTIONS,
  guidesInSection,
  type StackSectionId,
} from '@/data/guide-tech-stack'
import { getSetupGuide } from '@/data/setup-guides'

const TECH_STACK = 'https://freeforcharity.org/techstack/'

/** Guides with a page of their own, so they aren’t in SETUP_GUIDES. */
const OWN_PAGE_NAMES: Record<string, string> = { 'meta-muse': 'Meta Muse' }

const nameOf = (slug: string) =>
  OWN_PAGE_NAMES[slug] ?? getSetupGuide(slug)?.shortTitle.replace(' (org)', '') ?? slug

/**
 * Where a guide’s tool sits on freeforcharity.org/techstack: links back to each
 * part of the page, and across to the other guides in that part.
 */
export default function GuideTechStack({ slug }: { slug: string }) {
  const sections = Object.entries(GUIDE_STACK[slug] ?? {}) as [StackSectionId, string][]
  if (sections.length === 0) return null

  return (
    <section className="mt-10 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-lg font-bold text-gray-900 mb-1">Where this fits in our tech stack</h2>
      <p className="text-sm text-gray-600 mb-4">
        The tech stack is the list of tools we recommend.
        {sections.length > 1 && ' This one helps in more than one place.'}{' '}
        <a href={TECH_STACK} className="text-blue-600 underline hover:text-blue-800">
          See the whole tech stack
        </a>
        .
      </p>
      <ul className="space-y-4">
        {sections.map(([section, use]) => {
          const others = guidesInSection(section, slug)
          return (
            <li key={section} className="border-l-4 border-blue-200 pl-4 text-sm">
              <a
                href={`${TECH_STACK}#${section}`}
                className="font-semibold text-blue-700 underline hover:text-blue-900"
              >
                {STACK_SECTIONS[section]}
              </a>
              <p className="text-gray-700">{use}</p>
              {others.length > 0 && (
                <p className="mt-1 leading-6 text-gray-600">
                  Other guides for this:{' '}
                  {others.map((other, i) => (
                    <span key={other}>
                      {i > 0 && ', '}
                      <Link
                        href={`/guides/${other}`}
                        className="text-blue-600 underline hover:text-blue-800"
                      >
                        {nameOf(other)}
                      </Link>
                    </span>
                  ))}
                </p>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
