import LicensePriceTable from '@/components/LicensePriceTable'
import Link from 'next/link'
import { TicketOrEmail } from '@/components/SupportOrder'
import Breadcrumbs from '@/components/Breadcrumbs'
import PromptBox from '@/components/PromptBox'
import { getSetupGuide, type SetupGuide } from '@/data/setup-guides'
import { getPathsForPrerequisite } from '@/data/training-modules'
import GuideTechStack from '@/components/GuideTechStack'
import { assetPath } from '@/lib/assetPath'

const OWN_PAGE = /((?:https:\/\/)?ffcadmin\.org\/[a-z0-9/-]*)/

/** Turn full addresses of our own pages into links. */
function linkOwnPages(text: string) {
  return text.split(OWN_PAGE).map((part, i) =>
    i % 2 === 1 ? (
      <Link
        key={i}
        href={part.replace(/^(https:\/\/)?ffcadmin\.org/, '')}
        className="text-blue-600 underline hover:text-blue-800 break-words"
      >
        {part.replace('https://', '')}
      </Link>
    ) : (
      part
    )
  )
}

/** The same text without its marks, for search engines. */
function plain(text: string) {
  return text.replace(/\*\*/g, '').replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1')
}

/** Render inline **bold** segments and [links](/path) without dangerouslySetInnerHTML. */
function emphasize(text: string, keyPrefix: string) {
  return text
    .split(/(\*\*.+?\*\*|\[[^\]]+\]\((?:https:\/\/[a-z0-9.-]+)?\/[^)\s]*\))/)
    .map((part, i) => {
      const key = `${keyPrefix}-${i}`
      const link = /^\[([^\]]+)\]\(((?:https:\/\/[a-z0-9.-]+)?\/[^)\s]*)\)$/.exec(part)
      if (link) {
        return (
          <Link key={key} href={link[2]} className="text-blue-600 underline hover:text-blue-800">
            {link[1]}
          </Link>
        )
      }
      if (part.length > 4 && part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={key} className="font-semibold text-gray-900">
            {part.slice(2, -2)}
          </strong>
        )
      }
      return <span key={key}>{linkOwnPages(part)}</span>
    })
}

export default function SetupGuide({ guide }: { guide: SetupGuide }) {
  const faqJsonLd = guide.faqs?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: guide.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: plain(f.a) },
        })),
      }
    : null

  const related = guide.related
    .map((slug) => getSetupGuide(slug))
    .filter((g): g is SetupGuide => Boolean(g))

  const isOrg = guide.track === 'organizational'
  const counterpart = guide.counterpart ? getSetupGuide(guide.counterpart) : undefined
  const tracks = getPathsForPrerequisite(guide.slug)

  return (
    <div className="min-h-screen bg-gray-50">
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Guides', href: '/guides' },
          { label: guide.shortTitle },
        ]}
      />

      {/* Hero */}
      <div className={`bg-gradient-to-r ${guide.gradient} text-white py-14 px-4 sm:px-6 lg:px-8`}>
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-4 mb-3">
            <span className="text-5xl" aria-hidden="true">
              {guide.icon}
            </span>
            <h1 className="text-3xl md:text-4xl font-bold">{guide.title}</h1>
          </div>
          <p className="text-white/90 text-sm">
            <span className="inline-block rounded-full bg-white/20 px-2 py-0.5 font-semibold uppercase tracking-wide text-xs mr-2">
              {isOrg ? 'Organizational' : 'Personal'} setup
            </span>
            {guide.category} · about {guide.estMinutes} min{guide.plusWaiting && ', plus waiting'} ·{' '}
            {guide.audience}
          </p>
        </div>
      </div>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Counterpart track switcher */}
        {counterpart && (
          <Link
            href={`/guides/${counterpart.slug}`}
            className="group mb-6 flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-4 hover:shadow-md hover:border-gray-300 transition-all"
          >
            <span className="text-2xl" aria-hidden="true">
              {counterpart.icon}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-xs uppercase tracking-wide text-gray-400">
                {isOrg
                  ? 'Looking for the personal version?'
                  : 'Setting this up for your organization?'}
              </span>
              <span className="block text-sm font-semibold text-gray-900 group-hover:text-blue-700">
                {counterpart.title}
              </span>
            </span>
            <span
              className="text-gray-300 group-hover:text-blue-600 transition-colors"
              aria-hidden="true"
            >
              →
            </span>
          </Link>
        )}

        {/* Phase note (organizational dependencies) */}
        {guide.phaseNote && (
          <p className="mb-6 text-sm bg-violet-50 border border-violet-200 text-violet-900 rounded p-3">
            <span aria-hidden="true">🗓️ </span>
            {emphasize(guide.phaseNote, 'phase')}
          </p>
        )}

        {/* Intro */}
        <div className="space-y-3 mb-8">
          {guide.intro.map((p, i) => (
            <p key={i} className="text-gray-700">
              {emphasize(p, `intro-${i}`)}
            </p>
          ))}
        </div>

        {guide.checked?.tried === false && (
          <p className="mb-8 text-sm text-gray-600">
            We haven’t been through these steps ourselves yet. If something looks different, ask us.
          </p>
        )}

        {/* Principle callout */}
        {guide.principle && (
          <div className="bg-blue-50 border-l-4 border-blue-500 rounded p-5 mb-10">
            <h2 className="text-base font-bold text-blue-900 mb-1">{guide.principle.title}</h2>
            <p className="text-sm text-blue-900/90">
              {emphasize(guide.principle.body, 'principle')}
            </p>
          </div>
        )}

        {/* Have this ready */}
        {guide.haveReady && (
          <section className="mb-8">
            <h2 className="text-lg font-bold text-gray-900 mb-2">Have this ready</h2>
            <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700">
              {guide.haveReady.map((item, i) => (
                <li key={i}>{emphasize(item, `ready-${i}`)}</li>
              ))}
            </ul>
          </section>
        )}

        {/* The file the guide is about */}
        {guide.download && (
          <p className="mb-8">
            <a
              href={assetPath(guide.download.href)}
              download
              className="inline-block rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800"
            >
              {guide.download.label}
            </a>
            <span className="mt-2 block text-xs text-gray-600">{guide.download.note}</span>
          </p>
        )}

        {guide.prices && <LicensePriceTable rows={guide.prices} />}

        {/* Let an AI agent fill it in, on the reader's own computer */}
        {guide.browserHelp && (
          <section className="mb-8 rounded-xl border border-blue-200 bg-blue-50 p-5">
            <h2 className="text-lg font-bold text-blue-900 mb-2">
              Let your AI agent do the typing
            </h2>
            <p className="text-sm text-blue-900/90">
              {emphasize(
                '**Do this on your computer, not only your phone.** This website wants your own sign-in, so we recommend that your agent works in your own browser there. Claude and Meta Muse use Chrome, and ChatGPT can also use Edge. [The three ways an agent works](/guides/ai-agent-ways) shows how to turn that on.',
                'browser'
              )}
            </p>
            <PromptBox accent="blue" label="Copy this to your AI agent">
              {`Use the browser on this computer. Open ${guide.browserHelp.site} and help me ${guide.browserHelp.task}. Do only that. The steps are on ffcadmin.org/guides/${guide.slug}. Go one screen at a time, and tell me what you’re about to enter. Ask me before you send, publish, invite, delete, or change anyone’s access. Stop and let me do it myself when a page asks for a password, a code, a payment, bank details, an ID number, a signature or a yes to terms.`}
            </PromptBox>
          </section>
        )}

        {/* Steps */}
        <ol className="space-y-6">
          {guide.steps.map((step, i) => (
            <li key={i} className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 md:p-6">
              <div className="flex items-start gap-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center text-sm font-bold">
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                  <div className="space-y-2">
                    {step.body.map((line, j) => (
                      <p key={j} className="text-sm text-gray-700 leading-relaxed">
                        {emphasize(line, `s${i}-${j}`)}
                      </p>
                    ))}
                  </div>
                  {step.prompt && (
                    <PromptBox
                      accent="blue"
                      label={step.promptLabel ?? 'Copy this to your AI assistant'}
                    >
                      {step.prompt}
                    </PromptBox>
                  )}
                  {step.tip && (
                    <p className="mt-3 text-sm bg-amber-50 border border-amber-200 text-amber-900 rounded p-3">
                      <span aria-hidden="true">💡 </span>
                      {emphasize(step.tip, `tip-${i}`)}
                    </p>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>

        {/* New-phone precautions */}
        {guide.newPhone && guide.newPhone.length > 0 && (
          <section className="mt-10 bg-rose-50 border border-rose-200 rounded-xl p-6">
            <h2 className="text-lg font-bold text-rose-900 mb-3">
              <span aria-hidden="true">📱 </span>Before you get a new phone
            </h2>
            <ul className="space-y-2">
              {guide.newPhone.map((line, i) => (
                <li key={i} className="flex items-start text-sm text-rose-900/90">
                  <span className="mr-2 mt-0.5" aria-hidden="true">
                    •
                  </span>
                  <span>{emphasize(line, `np-${i}`)}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* FAQ */}
        {guide.faqs && guide.faqs.length > 0 && (
          <section className="mt-10 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Common questions</h2>
            <div className="space-y-4">
              {guide.faqs.map((f, i) => (
                <div key={i} className="border-b border-gray-100 pb-3 last:border-0 last:pb-0">
                  <h3 className="text-sm font-bold text-gray-900 mb-1">{f.q}</h3>
                  <p className="text-sm text-gray-700">{emphasize(f.a, `faq-${i}`)}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Longer guide */}
        {guide.longerGuide && (
          <p className="mt-10 text-sm text-gray-700">
            Want more detail?{' '}
            <Link
              href={guide.longerGuide.href}
              className="text-blue-600 underline hover:text-blue-800"
            >
              {guide.longerGuide.label}
            </Link>
          </p>
        )}

        <GuideTechStack slug={guide.slug} />

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-10">
            <h2 className="text-lg font-bold text-gray-900 mb-3">Next setup guides</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {related.map((g) => (
                <Link
                  key={g.slug}
                  href={`/guides/${g.slug}`}
                  className="group flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-3 hover:shadow-md hover:border-gray-300 transition-all"
                >
                  <span className="text-2xl" aria-hidden="true">
                    {g.icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-gray-900 group-hover:text-blue-700">
                      {g.shortTitle}
                    </span>
                    <span className="block text-xs uppercase tracking-wide text-gray-400">
                      {g.category}
                    </span>
                  </span>
                  <span
                    className="text-gray-300 group-hover:text-blue-600 transition-colors"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Where you'll use this — training tracks that require this account */}
        {tracks.length > 0 && (
          <section className="mt-10 bg-indigo-50 border border-indigo-200 rounded-xl p-6">
            <h2 className="text-lg font-bold text-indigo-900 mb-1">Where you’ll use this</h2>
            <p className="text-sm text-indigo-900/80 mb-4">
              This account is a starting point for these volunteer training tracks:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {tracks.map((t) => (
                <Link
                  key={t.id}
                  href={t.href}
                  className="group flex items-center gap-3 rounded-lg border border-indigo-200 bg-white p-3 hover:shadow-md transition-all"
                >
                  <span className="text-2xl" aria-hidden="true">
                    {t.icon}
                  </span>
                  <span className="min-w-0 flex-1 text-sm font-semibold text-gray-900 group-hover:text-indigo-700">
                    {t.title} track
                  </span>
                  <span
                    className="text-indigo-300 group-hover:text-indigo-600 transition-colors"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* When and where it was read */}
        {guide.checked && (
          <p className="mt-10 text-sm text-gray-600">
            We read the prices and steps on {guide.checked.where} on {guide.checked.on}. They
            change, so check before you sign up.
            {guide.checked.note && ` ${guide.checked.note}`}
          </p>
        )}

        {/* Support */}
        <p className="mt-10 text-sm text-gray-600">
          Stuck on any step? If we support your charity, <TicketOrEmail />. If that doesn&apos;t
          solve it, or you volunteer with us, text Clarke Moyer at{' '}
          <a href="sms:520-222-8104" className="text-blue-600 underline hover:text-blue-800">
            (520)&nbsp;222-8104
          </a>
          . Every step is meant to be simple, so if something doesn&apos;t match what you see, ask.
        </p>
      </main>
    </div>
  )
}
