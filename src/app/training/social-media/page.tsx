import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import TrainingTrack from '@/components/TrainingTrack'
import { getPath } from '@/data/training-modules'

export const metadata: Metadata = {
  title: 'Social Media Volunteer Training',
  description:
    'Learn to run social media for a nonprofit: secure your accounts, plan three posts a week, get each one approved, use Canva templates, and tag links to see what worked.',
  keywords:
    'social media volunteer training, nonprofit social media, Facebook Page, Meta Business Suite, Canva templates, UTM links, Free For Charity',
  alternates: {
    canonical: 'https://ffcadmin.org/training/social-media/',
  },
}

const NEXT_LINKS = [
  {
    href: '/volunteer/social-media',
    label: 'Social Media Volunteer role',
    note: 'your first steps, and how to get your first task',
  },
  {
    href: '/canva-designer-path',
    label: 'Canva Designer path',
    note: 'learn to build the templates yourself',
  },
  { href: '/training', label: 'All training tracks', note: 'see every role and what it owns' },
]

export default function SocialMediaTrainingPage() {
  const path = getPath('social-media')
  if (!path) return null

  return (
    <div className="min-h-screen bg-gray-50">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Training', href: '/training' },
          { label: 'Social Media' },
        ]}
      />

      {/* Hero */}
      <div className={`bg-gradient-to-r ${path.gradient} text-white py-16 px-4 sm:px-6 lg:px-8`}>
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center mb-4">
            <span className="text-5xl mr-4" aria-hidden="true">
              {path.icon}
            </span>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold">Social Media Volunteer Training</h1>
              <p className="text-white text-sm mt-1">Three good posts a week for a charity</p>
            </div>
          </div>
          <p className="text-white text-lg max-w-3xl">{path.intro}</p>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-blue-50 border-l-4 border-blue-500 p-5 rounded mb-8 text-sm text-blue-900">
          <strong>Learn by doing one real week.</strong> Set up your accounts, then plan three posts
          for one charity and take them through approval. No certification is needed.
        </div>

        <TrainingTrack pathId="social-media" accent="blue" />

        {/* Footer nav */}
        <div className="mt-10 bg-white rounded-xl shadow-lg p-6 md:p-8 border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Where to next</h2>
          <ul className="space-y-2 text-sm text-gray-700">
            {NEXT_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-blue-700 underline hover:text-blue-900">
                  {link.label}
                </Link>
                <span className="text-gray-600"> &mdash; {link.note}</span>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  )
}
