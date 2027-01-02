'use client'

import Link from 'next/link'
import { guides } from '@/data/guides'

declare global {
  interface Window {
    openCookiePreferences?: () => void
  }
}

const GUIDESTAR_PROFILE_URL = 'https://www.guidestar.org/profile/46-2471893'

export default function Footer() {
  return (
    <footer className="bg-black text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Charity site-owner CTA band */}
        <div className="mb-10 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-white">Run a charity FFC built a site for?</h3>
            <p className="text-sm text-emerald-50">
              Follow the complete, every-step path to start editing your own website — no coding.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/site-owner"
              className="inline-flex items-center justify-center rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-teal-700 hover:bg-emerald-50 transition-colors"
            >
              <span aria-hidden="true">🌱&nbsp;</span>Edit My Site
            </Link>
            <Link
              href="/site-owner/accept-invitation"
              className="inline-flex items-center justify-center rounded-lg border border-white/70 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              Accept my GitHub invitation →
            </Link>
          </div>
        </div>

        {/* Top Section with 7 columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-8 mb-8">
          {/* Endorsements */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Endorsements</h3>
            <div className="space-y-4">
              {/* GuideStar Platinum Seal Widget */}
              <div className="flex flex-col items-start">
                <a
                  href={GUIDESTAR_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:opacity-80 transition-opacity mb-3"
                  aria-label="View Free For Charity's GuideStar Platinum Transparency Profile"
                >
                  {/* External Candid (GuideStar) Transparency Seal — served directly as
                      an SVG by GuideStar's widget host, so it is intentionally a plain
                      <img> rather than next/image. The /TransparencySeal/<orgId> endpoint
                      returns the current seal image; gximage2 returns a script, not an image. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://widgets.guidestar.org/TransparencySeal/9326392"
                    alt="Candid (GuideStar) Platinum Transparency Seal"
                    width={150}
                    height={150}
                    loading="lazy"
                    className="h-auto max-w-[150px]"
                  />
                </a>
                <a
                  href={GUIDESTAR_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-blue-400 hover:text-blue-300 transition-colors inline-flex items-center"
                  aria-label="View Full GuideStar Profile"
                >
                  Direct GuideStar Profile Link
                  <svg
                    className="w-4 h-4 ml-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                </a>
                <p className="mt-2 text-xs text-gray-400">Free For Charity EIN: 46-2471893</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/tech-stack"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  How FFC Runs Its Systems
                </Link>
              </li>
              <li>
                <Link
                  href="/documentation"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Documentation
                </Link>
              </li>
              <li>
                <Link
                  href="/get-involved"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Get Involved
                </Link>
              </li>
              <li>
                <Link
                  href="/volunteer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Volunteer
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-400 hover:text-white transition-colors">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Technical Guides */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Technical Guides</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/guides" className="text-gray-400 hover:text-white transition-colors">
                  All Guides
                </Link>
              </li>
              {guides.map((guide) => (
                <li key={guide.href}>
                  <Link
                    href={guide.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {guide.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Free For Charity Policy */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Free For Charity Policy</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/cookie-policy"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Cookie Policy
                </Link>
              </li>
              <li>
                <button
                  onClick={() => window.openCookiePreferences?.()}
                  className="text-gray-400 hover:text-white transition-colors text-left"
                  aria-label="Open cookie preferences dialog"
                >
                  Manage Cookie Preferences
                </button>
              </li>
              <li>
                <Link
                  href="/terms-of-service"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/donation-policy"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Donation Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/vulnerability-disclosure-policy"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Vulnerability Disclosure Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/security-acknowledgements"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Security Acknowledgements
                </Link>
              </li>
            </ul>
          </div>

          {/* Learning Paths */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Learning Paths</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/site-owner"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Edit My Charity Website
                </Link>
              </li>
              <li>
                <Link
                  href="/developer-environment-setup"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Dev Environment Setup
                </Link>
              </li>
              <li>
                <Link
                  href="/get-involved"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Get Involved
                </Link>
              </li>
              <li>
                <Link
                  href="/bring-your-own-agent"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Bring Your Own Agent
                </Link>
              </li>
              <li>
                <Link
                  href="/contributor-ladder"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Contributor Ladder
                </Link>
              </li>
              <li>
                <Link href="/training" className="text-gray-400 hover:text-white transition-colors">
                  All Training Tracks
                </Link>
              </li>
              <li>
                <Link
                  href="/training-plan"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Microsoft 365 Administrator
                </Link>
              </li>
              <li>
                <Link
                  href="/training/google-workspace-admin"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Google Workspace Administrator
                </Link>
              </li>
              <li>
                <Link
                  href="/training/web-developer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Web Developer
                </Link>
              </li>
              <li>
                <Link
                  href="/training/data-analytics"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Data &amp; Analytics
                </Link>
              </li>
              <li>
                <Link
                  href="/canva-designer-path"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Canva Designer
                </Link>
              </li>
              <li>
                <Link
                  href="/training/social-media"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Social Media
                </Link>
              </li>
            </ul>
          </div>

          {/* For Charities & Donors (sister site) */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">For Charities &amp; Donors</h3>
            <p className="text-sm text-gray-400 mb-3">
              Apply for a free site, donate, or read the public-facing FFC pages.
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/what-ffc-delivers"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  What FFC Delivers
                </Link>
              </li>
              <li>
                <a
                  href="https://freeforcharity.org/help-for-charities/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center hover:text-white transition-colors"
                  style={{ color: 'var(--color-ffc-teal)' }}
                >
                  Apply for a free site →
                </a>
              </li>
              <li>
                <a
                  href="https://freeforcharity.org/donate/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center hover:text-white transition-colors"
                  style={{ color: 'var(--color-ffc-orange)' }}
                >
                  Donate →
                </a>
              </li>
              <li>
                <a
                  href="https://freeforcharity.org/hub/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Supported Charity Login
                </a>
              </li>
              <li>
                <a
                  href="https://freeforcharity.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  freeforcharity.org home
                </a>
              </li>
              <li>
                <a
                  href="https://freeforcharity.org/about-us/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  About FFC
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Contact Us</h3>
            <div className="space-y-4 text-sm">
              <div>
                <div className="flex items-start space-x-2 mb-2">
                  <svg
                    className="w-5 h-5 mt-0.5 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                    style={{ color: 'var(--color-ffc-teal)' }}
                  >
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                  <div>
                    <p className="font-semibold text-white">E-mail</p>
                    <a
                      href="mailto:clarkemoyer@freeforcharity.org"
                      className="break-all text-gray-400 hover:text-white transition-colors"
                    >
                      clarkemoyer@freeforcharity.org
                    </a>
                  </div>
                </div>
              </div>
              <div>
                <div className="flex items-start space-x-2 mb-2">
                  <svg
                    className="w-5 h-5 mt-0.5 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                    style={{ color: 'var(--color-ffc-orange)' }}
                  >
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  <div>
                    <p className="font-semibold text-white">Call Us Today</p>
                    <a
                      href="tel:+18146998028"
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      (814) 699-8028
                    </a>
                    <p className="text-gray-400">State College office, calls only</p>
                    <a
                      href="tel:520-222-8104"
                      className="mt-2 inline-block text-gray-400 hover:text-white transition-colors"
                    >
                      (520) 222-8104
                    </a>
                    <p className="text-gray-400">Clarke Moyer, direct</p>
                  </div>
                </div>
              </div>
              <div>
                <div className="flex items-start space-x-2 mb-2">
                  <svg
                    className="w-5 h-5 mt-0.5 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                    style={{ color: 'var(--color-ffc-teal)' }}
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <div>
                    <p className="font-semibold text-white">Main Address</p>
                    <p className="text-gray-400">4030 Wake Forest Road Suite 349</p>
                    <p className="text-gray-400">Raleigh NC 27609</p>
                  </div>
                </div>
              </div>
              <div>
                <div className="flex items-start space-x-2">
                  <svg
                    className="w-5 h-5 mt-0.5 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                    style={{ color: 'var(--color-ffc-orange)' }}
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <div>
                    <p className="font-semibold text-white">PA Office Address</p>
                    <p className="text-gray-400">301 Science Park Rd Suite 119</p>
                    <p className="text-gray-400">State College PA 16803</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-500">
              All Rights Are Reserved by Free For Charity, a US 501(c)(3) Non Profit
            </p>
            <div className="flex items-center space-x-4">
              <a
                href="https://facebook.com/FreeForCharity"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Visit Free For Charity on Facebook"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="https://youtube.com/@FreeForCharity"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Visit Free For Charity on YouTube"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a
                href="https://x.com/freeforcharity1"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Follow Free For Charity on X (Twitter)"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                </svg>
              </a>
              <a
                href="https://linkedin.com/company/freeforcharity"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Connect with Free For Charity on LinkedIn"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href="https://github.com/FreeForCharity"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="View Free For Charity on GitHub"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="border-t border-gray-800 pt-8 mt-8">
          <div className="text-center text-sm text-gray-400">
            <p>
              © {new Date().getFullYear()} Free For Charity. All rights reserved. |{' '}
              <a
                href="https://freeforcharity.org"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
                style={{ color: 'var(--color-ffc-teal)' }}
              >
                Supported by Free For Charity
              </a>
            </p>
            <p className="mt-2">
              A 501(c)(3) nonprofit organization dedicated to providing free technology solutions
              for charitable causes.
            </p>
            <p className="mt-2">
              <a
                href="https://www.interserver.net/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
                style={{ color: 'var(--color-ffc-teal)' }}
              >
                Powered by InterServer
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
