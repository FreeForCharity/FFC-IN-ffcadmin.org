'use client'

import Link from 'next/link'
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { useDialogLightDismiss } from '@/lib/useDialogLightDismiss'
import { createLocalStorageStore } from '@/lib/localStorageStore'

// Environment variables for tracking IDs (replace with actual values)
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-XXXXXXXXXX'

// The fallback above is a placeholder, not a measurement ID. Loading it sent real
// visitors' page views to https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX —
// a request to Google carrying the visitor's IP and referrer, made in the name of
// analytics that cannot be collected because no such property exists. That is the
// privacy cost of tracking with none of the benefit, and it happened only AFTER the
// visitor clicked Accept, so consent was obtained for something that never worked.
//
// A real GA4 ID is 'G-' followed by an alphanumeric string; the placeholder is all
// X's. Match the shape rather than the exact placeholder so a differently-spelled
// stand-in ('G-XXXX', 'G-TODO') is caught too.
const isAnalyticsProvisioned = (id: string): boolean =>
  /^G-[A-Z0-9]{6,}$/.test(id) && !/^G-X+$/.test(id)

type ConsentPreferences = {
  necessary: boolean
  analytics: boolean
  marketing: boolean
}

type DataLayerValue = string | number | boolean | null | undefined

// Define type for GTM dataLayer events
interface DataLayerEvent {
  event: string
  [key: string]: DataLayerValue
}

// What actually lands in window.dataLayer is NOT only DataLayerEvent. The inline
// `function gtag(){dataLayer.push(arguments)}` shim — defined in layout.tsx and again
// in the GA loader below — pushes an `arguments` object, which has no `event` key.
// Typing the array as DataLayerEvent[] told TypeScript every entry has `event: string`,
// so `dataLayer[0].event` would type-check and be undefined at runtime. Google's tags
// depend on that arguments shape, so it cannot be normalised away; the type has to
// admit it instead.
type DataLayerEntry = DataLayerEvent | IArguments

function isConsentPreferences(value: unknown): value is ConsentPreferences {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const preferences = value as Partial<ConsentPreferences>

  return (
    typeof preferences.necessary === 'boolean' &&
    typeof preferences.analytics === 'boolean' &&
    typeof preferences.marketing === 'boolean'
  )
}

// Extend Window interface to include dataLayer
declare global {
  interface Window {
    dataLayer: DataLayerEntry[]
    // Defined by the inline Consent Mode block in layout.tsx
    // (`function gtag(){dataLayer.push(arguments)}` — a function declaration in an
    // inline script becomes a property of window). Optional because that block is
    // parser-executed in the document head: on any page rendered without the app
    // layout, and in jsdom-based tests, it is simply absent.
    gtag?: (...args: unknown[]) => void
    openCookiePreferences?: () => void
  }
}

// Stored consent lives in localStorage under this key, exposed to React through
// a useSyncExternalStore-backed store rather than a mount effect: the effect
// pattern (read localStorage, then setState) trips react-hooks 7.1's
// set-state-in-effect rule, and this store is the React-documented replacement.
// The banner's visibility is DERIVED from the stored value instead of held in
// state: no valid stored consent (after hydration) means the banner shows.
const consentStore = createLocalStorageStore('cookie-consent')

const hydratedSnapshot = () => true
const serverHydratedSnapshot = () => false

/** Parse and validate raw stored consent; null means "no usable choice stored". */
function parseStoredConsent(raw: string | null): ConsentPreferences | null {
  if (!raw) return null
  try {
    const parsed: unknown = JSON.parse(raw)
    return isConsentPreferences(parsed) ? parsed : null
  } catch {
    return null
  }
}

const DEFAULT_PREFERENCES: ConsentPreferences = {
  necessary: true, // Always true, cannot be changed
  analytics: false,
  marketing: false,
}

// The consent side-effect helpers live at module scope: they mutate browser
// globals (document.cookie, window.dataLayer), which the react-hooks 7.1
// immutability rules reject inside a component body — correctly, since nothing
// about them depends on render state. They receive preferences as arguments.

const applyConsent = (prefs: ConsentPreferences, previousPrefs?: ConsentPreferences) => {
  // Set a cookie to indicate consent status with Secure flag (only on HTTPS)
  const cookieValue = JSON.stringify(prefs)
  const secureFlag =
    typeof window !== 'undefined' && window.location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = `cookie-consent=${encodeURIComponent(cookieValue)}; path=/; max-age=31536000; SameSite=Lax${secureFlag}`

  // Check if consent was withdrawn and delete cookies if needed
  if (previousPrefs) {
    if (
      (previousPrefs.analytics && !prefs.analytics) ||
      (previousPrefs.marketing && !prefs.marketing)
    ) {
      deleteAnalyticsCookies()
    }
  }

  // Push consent update to GTM dataLayer
  if (typeof window !== 'undefined') {
    window.dataLayer = window.dataLayer || []

    // Consent Mode update. For EEA/UK/CH visitors this is what lifts the
    // region-scoped denied-by-default state set in layout.tsx; for everyone
    // else the default is already granted, so this mostly matters when a
    // visitor actively DECLINES — storage flips to denied and Google's tags
    // fall back to cookieless pings. The custom consent_update event
    // below is kept because container-side triggers may already depend on it, but
    // it is NOT a substitute: a custom event only does something if a tag in the
    // container listens for it, whereas this is read by Google's tags directly.
    // Relying on the custom event alone meant consent was enforced only as long as
    // container config happened to agree with the banner — invisible from the repo,
    // and silently lost on any container edit.
    //
    // Called through window.gtag rather than pushed as an array: gtag pushes the
    // `arguments` object, and Google's consent handling reads that shape. A literal
    // array is NOT equivalent, and the difference is silent — consent would appear
    // to be sent while the tags stayed denied.
    window.gtag?.('consent', 'update', {
      ad_storage: prefs.marketing ? 'granted' : 'denied',
      ad_user_data: prefs.marketing ? 'granted' : 'denied',
      ad_personalization: prefs.marketing ? 'granted' : 'denied',
      personalization_storage: prefs.marketing ? 'granted' : 'denied',
      analytics_storage: prefs.analytics ? 'granted' : 'denied',
    })

    window.dataLayer.push({
      event: 'consent_update',
      analytics_consent: prefs.analytics ? 'granted' : 'denied',
      marketing_consent: prefs.marketing ? 'granted' : 'denied',
    })
  }

  // Load scripts based on consent independently
  if (prefs.analytics) {
    loadGoogleAnalytics()
    // Microsoft Clarity is now managed via Google Tag Manager
    // No direct Clarity initialization needed
  }
  if (prefs.marketing) {
    loadMetaPixel()
  }
}

// Free For Charity Meta dataset (same ID as freeforcharity.org; domain
// ffcadmin.org verified in Meta Business Settings 2026-12-30). Consent-gated:
// nothing loads before marketing consent. Do not also add a Meta tag in GTM.
const META_PIXEL_ID =
  process.env.NEXT_PUBLIC_META_PIXEL_ID === 'disabled'
    ? ''
    : process.env.NEXT_PUBLIC_META_PIXEL_ID || '917005535805174'

const loadMetaPixel = () => {
  if (!META_PIXEL_ID || typeof window === 'undefined') return
  const w = window as unknown as { fbq?: (...args: unknown[]) => void }
  if (w.fbq) return
  const script = document.createElement('script')
  script.async = true
  script.src = 'https://connect.facebook.net/en_US/fbevents.js'
  document.head.appendChild(script)
  const queue: unknown[][] = []
  w.fbq = (...args: unknown[]) => {
    queue.push(args)
  }
  script.onload = () => {
    // fbevents.js replaces window.fbq with the real implementation.
    const fbq = (window as unknown as { fbq?: (...args: unknown[]) => void }).fbq
    fbq?.('init', META_PIXEL_ID)
    fbq?.('track', 'PageView')
    queue.forEach((args) => fbq?.(...args))
  }
}

const loadGoogleAnalytics = () => {
  if (!isAnalyticsProvisioned(GA_MEASUREMENT_ID)) {
    // Nothing to load. Deliberately silent in production rather than throwing:
    // an unprovisioned site should degrade to no analytics, not to a broken page.
    if (process.env.NODE_ENV !== 'production') {
      console.warn(
        `[CookieConsent] NEXT_PUBLIC_GA_MEASUREMENT_ID is missing or not a real measurement ID (got "${GA_MEASUREMENT_ID}"). Skipping Google Analytics.`
      )
    }
    return
  }

  if (
    typeof window !== 'undefined' &&
    !document.querySelector('script[src*="googletagmanager.com/gtag"]')
  ) {
    const gaScript = document.createElement('script')
    gaScript.async = true
    gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`
    document.head.appendChild(gaScript)

    const gaConfigScript = document.createElement('script')
    const secureFlag =
      typeof window !== 'undefined' && window.location.protocol === 'https:' ? ';Secure' : ''
    gaConfigScript.textContent = `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', '${GA_MEASUREMENT_ID}', {
        'anonymize_ip': true,
        'cookie_flags': 'SameSite=Lax${secureFlag}'
      });
    `
    document.head.appendChild(gaConfigScript)
  }
}

const deleteAnalyticsCookies = () => {
  // List of static cookie names to delete
  const cookiesToDelete = ['_ga', '_gid', '_fbp', 'fr', '_clck', '_clsk']

  // Delete static cookies
  cookiesToDelete.forEach((name) => {
    // Delete for current domain
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`
    // Also try to delete with domain specification
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${window.location.hostname};`
  })

  // Dynamically delete all cookies matching _ga_* (e.g., _ga_G-XXXXXXXXXX)
  if (typeof document !== 'undefined') {
    document.cookie.split(';').forEach((cookie) => {
      const cookieName = cookie.split('=')[0].trim()
      if (cookieName.startsWith('_ga_')) {
        // Delete for current domain
        document.cookie = `${cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`
        // Also try to delete with domain specification
        document.cookie = `${cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${window.location.hostname};`
      }
    })
  }
}

export default function CookieConsent() {
  // Raw stored consent (string | null), live-updated on every write.
  const rawConsent = useSyncExternalStore(
    consentStore.subscribe,
    consentStore.getSnapshot,
    consentStore.getServerSnapshot
  )
  const storedPreferences = useMemo(() => parseStoredConsent(rawConsent), [rawConsent])

  // False during SSR/hydration so the exported HTML (no banner) and the first
  // client render agree; flips true immediately after.
  const hydrated = useSyncExternalStore(
    consentStore.subscribe,
    hydratedSnapshot,
    serverHydratedSnapshot
  )

  // True while the banner/preferences UI was reopened via
  // window.openCookiePreferences despite a stored choice existing.
  const [reopened, setReopened] = useState(false)
  const [showPreferences, setShowPreferences] = useState(false)
  // Phone-only: whether the full notice text is open.
  const [showDetails, setShowDetails] = useState(false)
  // Working copy edited in the preferences dialog; seeded from the stored
  // choice each time it opens, so Cancel is simply "close and discard".
  const [preferences, setPreferences] = useState<ConsentPreferences>(DEFAULT_PREFERENCES)
  const dialogRef = useRef<HTMLDialogElement>(null)
  // Guards the on-mount replay of stored consent from double-applying after a
  // user action (handlers apply their own consent and set this).
  const appliedRef = useRef(false)

  // The banner is DERIVED: no valid stored choice (or an explicit reopen).
  const showBanner = hydrated && (storedPreferences === null || reopened)

  const handleAcceptAll = () => {
    const allAccepted = {
      necessary: true,
      analytics: true,
      marketing: true,
    }
    appliedRef.current = true
    applyConsent(allAccepted, storedPreferences ?? undefined)
    consentStore.write(JSON.stringify(allAccepted))
    setReopened(false)
  }

  const handleDeclineAll = () => {
    const onlyNecessary = {
      necessary: true,
      analytics: false,
      marketing: false,
    }
    appliedRef.current = true

    // Delete third-party cookies when consent is withdrawn
    deleteAnalyticsCookies()

    applyConsent(onlyNecessary, storedPreferences ?? undefined)
    consentStore.write(JSON.stringify(onlyNecessary))
    setReopened(false)
  }

  const handleSavePreferences = () => {
    appliedRef.current = true
    applyConsent(preferences, storedPreferences ?? undefined)
    consentStore.write(JSON.stringify(preferences))
    // Close with a return value so the close handler knows this was a save.
    dialogRef.current?.close('save')
    setReopened(false)
    setShowPreferences(false)
  }

  const handleShowPreferences = () => {
    // Seed the working copy from the stored choice (or the defaults).
    setPreferences(storedPreferences ?? DEFAULT_PREFERENCES)
    setShowPreferences(true)
  }

  const handleCancelPreferences = () => {
    // The working copy is discarded; it is re-seeded next time it opens.
    setShowPreferences(false)
    setReopened(false)
  }

  // Runs whenever the dialog closes: Escape, a backdrop click, Cancel or Save.
  // Anything other than Save is treated as Cancel.
  const handleDialogClose = (event: React.SyntheticEvent<HTMLDialogElement>) => {
    const dialog = event.currentTarget
    const saved = dialog.returnValue === 'save'
    dialog.returnValue = ''
    if (!saved) handleCancelPreferences()
  }

  // Backdrop-click fallback for browsers without closedby="any".
  const lightDismiss = useDialogLightDismiss(dialogRef)

  useEffect(() => {
    // Expose method to window for reopening preferences from other components
    window.openCookiePreferences = () => {
      setPreferences(parseStoredConsent(consentStore.getSnapshot()) ?? DEFAULT_PREFERENCES)
      setReopened(true)
      setShowPreferences(true)
    }

    // Cleanup function to remove the window method
    return () => {
      delete window.openCookiePreferences
    }
  }, [])

  // Replay a previously stored choice into Consent Mode once per page load
  // (the region-scoped denied-by-default state from layout.tsx holds until
  // this runs). Pure side effect — no setState — so the visitor's earlier
  // consent reaches Google's tags without a render cascade.
  useEffect(() => {
    if (!appliedRef.current && storedPreferences) {
      appliedRef.current = true
      applyConsent(storedPreferences)
    }
  }, [storedPreferences])

  // Open the preferences as a native modal dialog (Modern Web Guidance:
  // ui-components/dialog). showModal() makes the page behind inert, moves
  // focus into the dialog, handles Escape and returns focus on close, so no
  // hand-written focus trap or Escape listener is needed.
  useEffect(() => {
    const dialog = dialogRef.current
    if (showPreferences && dialog && !dialog.open) {
      dialog.showModal()
    }
  }, [showPreferences])

  if (!showBanner) {
    return null
  }

  if (showPreferences) {
    return (
      <dialog
        ref={dialogRef}
        aria-labelledby="cookie-preferences-title"
        {...{ closedby: 'any' }}
        onClose={handleDialogClose}
        {...lightDismiss}
        className="m-auto p-0 bg-white rounded-lg shadow-2xl max-w-2xl w-[calc(100%-2rem)] max-h-[90vh] overflow-y-auto"
      >
        <div>
          <div className="p-6">
            <h2 id="cookie-preferences-title" className="text-2xl font-bold text-gray-900 mb-4">
              Cookie Preferences
            </h2>
            <p className="text-gray-600 mb-6">
              We use cookies to enhance your browsing experience and analyze our traffic. You can
              choose which types of cookies you allow.
            </p>

            {/* Necessary Cookies */}
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold text-gray-900">Necessary Cookies</h3>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    checked={preferences.necessary}
                    disabled
                    className="w-5 h-5 text-blue-600 bg-gray-300 rounded cursor-not-allowed"
                  />
                  <span className="ml-2 text-sm text-gray-500">Always Active</span>
                </div>
              </div>
              <p className="text-sm text-gray-600">
                These cookies are essential for the website to function properly. They enable basic
                features like page navigation and access to secure areas. The website cannot
                function properly without these cookies.
              </p>
            </div>

            {/* Analytics Cookies */}
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold text-gray-900">Analytics Cookies</h3>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={preferences.analytics}
                    onChange={(e) =>
                      setPreferences({ ...preferences, analytics: e.target.checked })
                    }
                    className="sr-only peer"
                    aria-label="Enable analytics cookies"
                  />
                  <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
              <p className="text-sm text-gray-600 mb-2">
                These cookies help us understand how visitors interact with our website by
                collecting and reporting information anonymously. We use Google Analytics and
                Microsoft Clarity.
              </p>
              <p className="text-xs text-gray-500">Services: Google Analytics, Microsoft Clarity</p>
            </div>

            {/* Marketing Cookies */}
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold text-gray-900">Marketing Cookies</h3>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={preferences.marketing}
                    onChange={(e) =>
                      setPreferences({ ...preferences, marketing: e.target.checked })
                    }
                    className="sr-only peer"
                    aria-label="Enable marketing cookies"
                  />
                  <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
              <p className="text-sm text-gray-600 mb-2">
                These cookies track visits to measure outreach and display relevant ads. They
                load only if you enable marketing cookies.
              </p>
              <p className="text-xs text-gray-500">Services: Meta Pixel</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-6">
              <button
                onClick={handleSavePreferences}
                className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Save Preferences
              </button>
              <button
                onClick={() => dialogRef.current?.close()}
                className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </dialog>
    )
  }

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t-2 border-gray-200 shadow-2xl"
      role="region"
      aria-label="Cookie consent notice"
    >
      <div className="max-w-7xl mx-auto px-4 py-2.5 md:p-6">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2 md:gap-4">
          <div className="flex-1">
            {/* Below md the notice is a compact bar, so it does not cover the
                page's main button on a phone. The full text opens on tap. */}
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-base md:text-lg font-bold text-gray-900 md:mb-2">
                We Value Your Privacy
              </h3>
              <button
                type="button"
                onClick={() => setShowDetails((open) => !open)}
                aria-expanded={showDetails}
                aria-controls="cookie-notice-details"
                className="md:hidden px-2 py-1 text-sm font-semibold text-blue-600 underline"
              >
                {showDetails ? 'Hide details' : 'Cookie details'}
              </button>
            </div>
            {showDetails ? null : (
              <p className="md:hidden text-sm leading-5 text-gray-600">
                We use cookies for analytics and marketing.
              </p>
            )}
            <div
              id="cookie-notice-details"
              className={`${showDetails ? 'block max-h-[45vh] overflow-y-auto pt-1' : 'hidden'} md:block md:max-h-none md:overflow-visible md:pt-0`}
            >
              <p className="text-sm text-gray-600 mb-3">
                We use cookies to improve your experience on our site, analyze traffic, and enable
                certain features. By clicking "Accept All", you consent to our use of cookies for
                analytics and marketing purposes. You can manage your preferences or decline
                non-essential cookies.
              </p>
              <div className="flex items-center gap-4 text-xs text-gray-500">
                <Link href="/privacy-policy" className="text-blue-600 hover:underline">
                  Privacy Policy
                </Link>
                <Link href="/cookie-policy" className="text-blue-600 hover:underline">
                  Cookie Policy
                </Link>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 md:flex md:flex-row gap-2 w-full md:w-auto">
            <button
              onClick={handleDeclineAll}
              className="px-2 md:px-6 py-2.5 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-colors text-sm whitespace-nowrap"
            >
              Decline All
            </button>
            <button
              onClick={handleShowPreferences}
              className="px-2 md:px-6 py-2.5 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-colors text-sm whitespace-nowrap"
            >
              Customize
            </button>
            <button
              onClick={handleAcceptAll}
              className="px-2 md:px-6 py-2.5 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors text-sm whitespace-nowrap"
            >
              Accept All
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
