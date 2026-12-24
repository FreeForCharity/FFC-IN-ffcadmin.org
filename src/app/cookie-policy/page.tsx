import Link from 'next/link'
import type { Metadata } from 'next'
import PolicyCrossLinks from '@/components/PolicyCrossLinks'
import PolicyTOC from '@/components/PolicyTOC'

export const metadata: Metadata = {
  alternates: { canonical: 'https://ffcadmin.org/cookie-policy/' },
  title: 'Cookie Policy',
  description:
    'Cookie Policy for ffcadmin.org. Details on necessary, analytics, and marketing cookies and how to manage your preferences.',
}

// Update this date when the policy changes
const LAST_UPDATED = 'August 30, 2026'

// Table of contents — keep in sync with the section ids below.
const TOC = [
  { n: 1, label: 'What Are Cookies?' },
  { n: 2, label: 'How We Use Cookies' },
  { n: 3, label: 'Types of Cookies We Use' },
  { n: 4, label: 'How to Manage Cookies' },
  { n: 5, label: 'Do Not Track and Global Privacy Control' },
  { n: 6, label: 'Updates to This Cookie Policy' },
  { n: 7, label: 'Contact Us' },
  { n: 8, label: 'More Information' },
]

export default function CookiePolicy() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center mb-4">
            <svg
              className="w-8 h-8 mr-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <h1 className="text-3xl sm:text-4xl font-bold">Cookie Policy</h1>
          </div>
          <p className="text-blue-100 text-sm">Last Updated: {LAST_UPDATED}</p>
        </div>
      </div>

      <div className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
          <div className="space-y-8 text-gray-700">
            <PolicyTOC items={TOC} />

            <section id="section-1" className="scroll-mt-20">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">1. What Are Cookies?</h2>
              <p className="mb-4">
                Cookies are small text files that are placed on your device when you visit a
                website. They are widely used to make websites work more efficiently and provide
                information to website owners. Cookies can be "persistent" or "session" cookies.
                Persistent cookies remain on your device after you close your browser, while session
                cookies are deleted when you close your browser.
              </p>
            </section>

            <section id="section-2" className="scroll-mt-20">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">2. How We Use Cookies</h2>
              <p className="mb-4">When you visit our website, we use cookies to:</p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li>Remember your cookie consent preferences</li>
                <li>Understand how you use our website (subject to your cookie choices)</li>
                <li>Analyze website traffic and user behavior (subject to your cookie choices)</li>
                <li>Improve our website and user experience</li>
              </ul>
            </section>

            <section id="section-3" className="scroll-mt-20">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Types of Cookies We Use</h2>

              <div className="space-y-6">
                <div className="border-l-4 border-blue-600 pl-4">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    3.1 Necessary Cookies (Always Active)
                  </h3>
                  <p className="mb-4">
                    These cookies (and equivalent browser storage) are essential for the website to
                    function properly. They enable basic features like storing your cookie consent
                    preferences and remembering interface choices. They do not store any personally
                    identifiable information and are always active (they are not controlled by the
                    consent banner). You can still block cookies and site storage in your browser
                    settings, but doing so may break core functionality.
                  </p>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-2 pr-4">Name</th>
                            <th className="text-left py-2 pr-4">Type</th>
                            <th className="text-left py-2 pr-4">Purpose</th>
                            <th className="text-left py-2">Duration</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b">
                            <td className="py-2 pr-4 font-mono">cookie-consent</td>
                            <td className="py-2 pr-4">Cookie</td>
                            <td className="py-2 pr-4">Stores your cookie preferences</td>
                            <td className="py-2">12 months</td>
                          </tr>
                          <tr className="border-b">
                            <td className="py-2 pr-4 font-mono">
                              ffc-sister-site-banner-dismissed-v1
                            </td>
                            <td className="py-2 pr-4">Local storage</td>
                            <td className="py-2 pr-4">
                              Remembers that you dismissed the &ldquo;looking for a free site or to
                              donate?&rdquo; banner so it stays hidden. No personal data; never
                              leaves your device.
                            </td>
                            <td className="py-2">Until cleared</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                <div className="border-l-4 border-green-600 pl-4">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    3.2 Analytics Cookies (Consent-Governed)
                  </h3>
                  <p className="mb-4">
                    These cookies help us understand how visitors interact with our website by
                    collecting and reporting information anonymously. We use this information to
                    improve our website and user experience.
                  </p>
                  <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-4">
                    <p className="text-sm mb-2">
                      <strong>When we ask permission first</strong>
                    </p>
                    <p className="text-sm text-gray-600 mb-2">
                      We use Google Consent Mode. Which default applies is determined by Google from
                      your IP address at the time of your visit (IP geolocation is approximate). If
                      you are in the European Economic Area, the United Kingdom, or Switzerland, our
                      analytics sets <strong>no cookies and no cookie-based identifiers</strong>{' '}
                      until you accept. It still counts your visit in an aggregate, cookie-free way
                      so we know how many people used the site — that measurement cannot be tied
                      back to you or to your next visit.
                    </p>
                    <p className="text-sm text-gray-600 mb-2">
                      Everywhere else, including the United States, analytics cookies are set from
                      your first visit. You can turn them off at any time using the Manage Cookie
                      Preferences link in our footer, and we will delete the cookies listed below
                      when you do.
                    </p>
                    <p className="text-sm text-gray-600">
                      Google Analytics loads via our Google Tag Manager container (and, where
                      configured, a direct Google Analytics tag); Microsoft Clarity is delivered
                      through the same container, which receives the analytics consent state you
                      choose. Declining — or withdrawing later via the footer link — turns
                      cookie-based Google measurement off and deletes the cookies these services set
                      on this site.
                    </p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg mb-4">
                    <h4 className="font-semibold mb-2">Google Analytics</h4>
                    <p className="text-sm mb-2">
                      Google Analytics is a web analytics service offered by Google that tracks and
                      reports website traffic. We use Google Analytics to understand how users
                      interact with our website.
                    </p>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-2 pr-4">Cookie Name</th>
                            <th className="text-left py-2 pr-4">Purpose</th>
                            <th className="text-left py-2">Duration</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b">
                            <td className="py-2 pr-4 font-mono">_ga</td>
                            <td className="py-2 pr-4">Distinguishes unique users</td>
                            <td className="py-2">2 years</td>
                          </tr>
                          <tr className="border-b">
                            <td className="py-2 pr-4 font-mono">_ga_*</td>
                            <td className="py-2 pr-4">Maintains session state</td>
                            <td className="py-2">2 years</td>
                          </tr>
                          <tr>
                            <td className="py-2 pr-4 font-mono">_gid</td>
                            <td className="py-2 pr-4">Distinguishes users</td>
                            <td className="py-2">24 hours</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <p className="text-xs mt-2 text-gray-600">
                      Privacy Policy:{' '}
                      <a
                        href="https://policies.google.com/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline"
                      >
                        https://policies.google.com/privacy
                      </a>
                    </p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold mb-2">Microsoft Clarity</h4>
                    <p className="text-sm mb-2">
                      Microsoft Clarity is a user behavior analytics tool that helps us understand
                      how users interact with our website through session recordings and heatmaps.
                    </p>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-2 pr-4">Cookie Name</th>
                            <th className="text-left py-2 pr-4">Purpose</th>
                            <th className="text-left py-2">Duration</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b">
                            <td className="py-2 pr-4 font-mono">_clck</td>
                            <td className="py-2 pr-4">Persists Clarity User ID</td>
                            <td className="py-2">1 year</td>
                          </tr>
                          <tr>
                            <td className="py-2 pr-4 font-mono">_clsk</td>
                            <td className="py-2 pr-4">Session cookie</td>
                            <td className="py-2">1 day</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <p className="text-xs mt-2 text-gray-600">
                      Privacy Policy:{' '}
                      <a
                        href="https://privacy.microsoft.com/en-us/privacystatement"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline"
                      >
                        https://privacy.microsoft.com/privacystatement
                      </a>
                    </p>
                  </div>
                </div>

                <div className="border-l-4 border-purple-600 pl-4">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    3.3 Marketing Cookies (Requires Consent)
                  </h3>
                  <p className="mb-4">
                    These cookies are used to track visitors across websites. The intention is to
                    display ads that are relevant and engaging for users and thereby more valuable
                    for publishers and advertisers.
                  </p>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm">
                      <strong>
                        We do not currently use any marketing or advertising trackers.
                      </strong>{' '}
                      The marketing preference is reserved in case we add one in the future; if we
                      do, we will list it here and it will load only with your consent.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section id="section-4" className="scroll-mt-20">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">4. How to Manage Cookies</h2>
              <p className="mb-4">You have several options for managing cookies:</p>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                4.1 Cookie Consent Banner
              </h3>
              <p className="mb-4">
                When you first visit our website, you'll see a cookie consent banner. You can:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li>
                  <strong>Accept All:</strong> Allow all cookies including analytics and marketing
                </li>
                <li>
                  <strong>Decline All:</strong> Only essential cookies will be used
                </li>
                <li>
                  <strong>Customize:</strong> Choose which types of cookies you want to allow
                </li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">4.2 Browser Settings</h3>
              <p className="mb-4">
                Most web browsers allow you to control cookies through their settings. You can
                typically:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li>View what cookies are stored and delete them individually</li>
                <li>Block third-party cookies</li>
                <li>Block all cookies from specific websites</li>
                <li>Block all cookies from being set</li>
                <li>Delete all cookies when you close your browser</li>
              </ul>
              <p className="mb-4">
                Please note that if you block all cookies, you may not be able to use all features
                of our website.
              </p>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">4.3 Opt-Out Links</h3>
              <p className="mb-4">
                Declining analytics in the consent banner — or withdrawing consent later via the
                Manage Cookie Preferences link in the footer — deletes the analytics cookies this
                site set (including Microsoft Clarity's) and returns Google Analytics to aggregate,
                cookie-free measurement; Microsoft Clarity's tag is managed in our Google Tag
                Manager container, which receives your declined consent state. For Google Analytics,
                you can also opt out browser-wide:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li>
                  <strong>Google Analytics:</strong>{' '}
                  <a
                    href="https://tools.google.com/dlpage/gaoptout"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    Google Analytics Opt-out Browser Add-on
                  </a>
                </li>
              </ul>
              <p className="mb-4 text-sm text-gray-600">
                Microsoft Clarity does not offer a separate opt-out add-on; declining analytics in
                the consent banner is how you opt out of it. We do not use advertising or
                social-media trackers, so there are no marketing opt-out links to provide.
              </p>
            </section>

            <section id="section-5" className="scroll-mt-20">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                5. Do Not Track and Global Privacy Control
              </h2>
              <p>
                We do not sell or share personal information as those terms are defined by the
                CCPA/CPRA, so there is nothing for a Global Privacy Control or Do Not Track signal
                to opt out of, and this site does not read those browser signals. Note that
                analytics cookies are set automatically for visitors outside the European Economic
                Area, the United Kingdom, and Switzerland (see Section 3.2); any visitor, anywhere,
                can turn them off at any time via the Manage Cookie Preferences link in the footer,
                and we delete the cookies when you do.
              </p>
            </section>

            <section id="section-6" className="scroll-mt-20">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                6. Updates to This Cookie Policy
              </h2>
              <p>
                We may update this Cookie Policy from time to time to reflect changes in our
                practices or for other operational, legal, or regulatory reasons. Please review this
                policy periodically for changes.
              </p>
            </section>

            <section id="section-7" className="scroll-mt-20">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Contact Us</h2>
              <p className="mb-4">
                If you have questions about our use of cookies, please contact us:
              </p>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="mb-2">
                  <strong>Free For Charity</strong>
                </p>
                <p className="mb-2">
                  Email:{' '}
                  <a
                    href="mailto:privacy@freeforcharity.org"
                    className="text-blue-600 hover:underline"
                  >
                    privacy@freeforcharity.org
                  </a>
                </p>
                <p className="mb-2">Emergency Contact: Clarke Moyer</p>
                <p>
                  Phone:{' '}
                  <a href="tel:520-222-8104" className="text-blue-600 hover:underline">
                    520-222-8104
                  </a>
                </p>
              </div>
            </section>

            <section id="section-8" className="scroll-mt-20">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">8. More Information</h2>
              <p className="mb-4">
                For more information about how we handle your personal data, please see our{' '}
                <Link href="/privacy-policy" className="text-blue-600 hover:underline">
                  Privacy Policy
                </Link>
                .
              </p>
            </section>

            <PolicyCrossLinks current="/cookie-policy" />
          </div>
        </div>
      </div>
    </div>
  )
}
