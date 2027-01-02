import Link from 'next/link'
import { STAGE_STYLE, type HostShutdownData, type StageId } from './hostShutdownData'
import { closureProgress, dataGaps, SPOTLIGHT_HOSTS, type SiteRow } from './shutdownCheck'

const REPO = 'https://github.com/FreeForCharity/FFC-Cloudflare-Automation'

// Bar order: furthest along on the left, so the teal "off the server" share
// grows from the left as sites move.
const BAR_ORDER: StageId[] = ['done', 'cutover', 'parity', 'copy', 'backup', 'todo']

/**
 * Closing Hostinger and HostPapa, tracked to completion at the top of the
 * Sites Master List. Counts come from the host shutdown tracker; the "data
 * check" list compares that tracker with the sites list so a site on either
 * server cannot quietly fall out of the count.
 */
export default function ShutdownSpotlight({
  data,
  sites,
}: {
  data: HostShutdownData | null
  sites: SiteRow[]
}) {
  if (!data) return null
  const stageLabel = Object.fromEntries(data.stages.map((s) => [s.id, s.label]))
  const planLabel = Object.fromEntries(data.plans.map((p) => [p.id, p.label]))
  const cards = SPOTLIGHT_HOSTS.flatMap(({ id, label }) => {
    const host = data.hosts.find((h) => h.id === id)
    return host
      ? [{ host, label, p: closureProgress(host), gaps: dataGaps(host, label, sites, data.hosts) }]
      : []
  })
  if (!cards.length) return null

  return (
    <section
      id="server-closure"
      aria-labelledby="server-closure-heading"
      className="mb-8 rounded-lg border-2 border-ffc-teal-dark bg-white p-6 shadow-md"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
        <h2 id="server-closure-heading" className="text-2xl font-bold text-ffc-teal-dark">
          🏁 Closing Hostinger and HostPapa
        </h2>
        <p className="text-xs text-gray-500">Tracker updated {data.updated_at}</p>
      </div>
      <p className="text-sm text-gray-600 mb-5">
        Each server can be shut down once every site on it is off: live on GitHub Pages, redirected,
        or retired. Full detail is on the{' '}
        <Link href="/sites-list/host-shutdown/" className="text-blue-600 underline">
          Host shutdown
        </Link>{' '}
        tab.
      </p>

      <div className="grid gap-6 lg:grid-cols-2">
        {cards.map(({ host, label, p, gaps }) => (
          <article
            key={host.id}
            className="rounded-lg border border-gray-200 p-4"
            data-testid={`closure-${host.id}`}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-bold text-gray-900">{label}</h3>
              <a href={`${REPO}/issues/${host.issue}`} className="text-sm text-blue-600 underline">
                #{host.issue}
              </a>
            </div>
            <p className="text-3xl font-bold text-ffc-teal-dark mt-1">
              {p.done} of {p.total}{' '}
              <span className="text-base font-semibold text-gray-600">sites off the server</span>
            </p>

            <div
              className="mt-2 flex h-3 w-full overflow-hidden rounded-full bg-gray-100"
              role="img"
              aria-label={`${p.pct}% of ${label} sites are off the server`}
            >
              {BAR_ORDER.map((stage) => {
                const n =
                  stage === 'done' ? p.done : p.remaining.filter((s) => s.stage === stage).length
                return n ? (
                  <div
                    key={stage}
                    className={STAGE_STYLE[stage].bar}
                    style={{ width: `${(n / p.total) * 100}%` }}
                  />
                ) : null
              })}
            </div>

            <dl className="mt-3 grid grid-cols-3 gap-2 text-center text-sm">
              {[
                [p.cutover, 'Ready for DNS cutover'],
                [p.preparing, 'Being prepared'],
                [p.notStarted, 'Not started'],
              ].map(([n, text]) => (
                <div key={text} className="rounded bg-gray-50 px-2 py-2">
                  <dt className="text-xs text-gray-500">{text}</dt>
                  <dd className="text-xl font-bold text-gray-900">{n}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-3 text-sm text-gray-800">
              <strong>Next:</strong> {host.next_step}
            </p>

            {p.remaining.length > 0 ? (
              <details open className="mt-3">
                <summary className="cursor-pointer text-sm font-semibold text-ffc-teal-dark">
                  {p.remaining.length} site{p.remaining.length === 1 ? '' : 's'} left on {label}
                </summary>
                <ul className="mt-2 divide-y divide-gray-100 text-sm">
                  {p.remaining.map((s) => (
                    <li key={s.domain} className="flex flex-wrap items-center gap-2 py-1.5">
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                          STAGE_STYLE[s.stage]?.chip || 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {stageLabel[s.stage] || s.stage}
                      </span>
                      <span className="font-mono text-xs break-all">
                        {s.repo ? (
                          <a
                            href={`https://github.com/FreeForCharity/${s.repo}`}
                            className="text-blue-600 underline"
                          >
                            {s.domain}
                          </a>
                        ) : (
                          s.domain
                        )}
                      </span>
                      <span className="text-xs text-gray-500">{planLabel[s.plan] || s.plan}</span>
                    </li>
                  ))}
                </ul>
              </details>
            ) : (
              <p className="mt-3 text-sm font-semibold text-teal-700">
                Every site is off {label}. The server is ready to close.
              </p>
            )}

            {gaps.length > 0 ? (
              <details className="mt-3 rounded border border-amber-300 bg-amber-50 px-3 py-2">
                <summary className="cursor-pointer text-sm font-semibold text-amber-900">
                  ⚠️ {gaps.length} site{gaps.length === 1 ? '' : 's'} where the sites list and the
                  tracker disagree
                </summary>
                <ul className="mt-2 space-y-1 text-xs text-amber-900">
                  {gaps.map((g) => (
                    <li key={g.domain}>
                      <span className="font-mono">{g.domain}</span>: {g.issue}
                    </li>
                  ))}
                </ul>
              </details>
            ) : (
              <p className="mt-3 text-xs text-gray-500">
                ✓ The sites list and the tracker agree on every {label} site.
              </p>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
