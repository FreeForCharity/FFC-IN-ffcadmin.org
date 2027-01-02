import Link from 'next/link'
import type { Metadata } from 'next'

const TARGET = '/tech-stack/'

export const metadata: Metadata = {
  title: 'How FFC Runs Its Own Systems (other spelling)',
  description: 'This address opens the page on how Free For Charity runs its own systems.',
  robots: { index: false, follow: true },
  alternates: { canonical: `https://ffcadmin.org${TARGET}` },
}

/**
 * The other spelling of /tech-stack/, so an address heard on the phone still
 * lands. GitHub Pages can't send a forward, so a meta refresh does it (React
 * moves the tag into <head>), with visible links if it doesn't run. The refresh
 * address is relative, so it also works under the GitHub Pages subpath.
 */
export default function TechstackSpelling() {
  return (
    <div className="min-h-screen bg-gray-50">
      <meta httpEquiv="refresh" content="0; url=../tech-stack/" />
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900">Opening the page you asked for</h1>
        <p className="mt-4 text-lg text-gray-700">
          Continue to{' '}
          <Link href={TARGET} className="text-blue-700 underline hover:text-blue-900">
            how FFC runs its own systems
          </Link>
          , or see{' '}
          <a
            href="https://freeforcharity.org/techstack/"
            className="text-blue-700 underline hover:text-blue-900"
          >
            the tech stack we recommend for charities
          </a>
          .
        </p>
      </main>
    </div>
  )
}
