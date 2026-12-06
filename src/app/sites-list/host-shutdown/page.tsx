import { Metadata } from 'next'
import { ViewNav } from '../PersonaView'
import {
  loadHostShutdown,
  remaining,
  stageCounts,
  type Host,
  type StageId,
} from '../hostShutdownData'

export const metadata: Metadata = {
  alternates: { canonical: 'https://ffcadmin.org/sites-list/host-shutdown/' },
  title: 'Host Shutdown Progress — Sites',
  description:
    'Progress retiring FFC’s legacy hosting: what is on each host, what has moved to GitHub Pages, what is left, and the workflows and skills used to move sites faithfully.',
}

const REPO = 'https://github.com/FreeForCharity/FFC-Cloudflare-Automation'
const SOURCE = `${REPO}/blob/main/sites-list/host_shutdown.json`

// One colour per stage, used by the bars, the legend and the table chips.
const STAGE_STYLE: Record<StageId, { bar: string; chip: string }> = {
  todo: { bar: 'bg-gray-300', chip: 'bg-gray-100 text-gray-700' },
  backup: { bar: 'bg-sky-400', chip: 'bg-sky-100 text-sky-800' },
  copy: { bar: 'bg-indigo-500', chip: 'bg-indigo-100 text-indigo-800' },
  parity: { bar: 'bg-amber-400', chip: 'bg-amber-100 text-amber-900' },
  cutover: { bar: 'bg-orange-500', chip: 'bg-orange-100 text-orange-900' },
  done: { bar: 'bg-teal-600', chip: 'bg-teal-100 text-teal-900' },
}

const STATUS_LABEL: Record<string, string> = {
  not_started: 'Not started',
  in_progress: 'In progress',
  ready_to_cancel: 'Ready to cancel',
  cancelled: 'Cancelled',
  keep: 'Kept',
}

const BACKUP_LABEL: Record<string, string> = {
  todo: 'Backups not started',
  in_progress: 'Backups in progress',
  done: 'Backups done',
  'n/a': 'No backup needed',
}

function StageBar({ host, order }: { host: Host; order: StageId[] }) {
  const counts = stageCounts(host.sites.filter((s) => s.plan !== 'keep'))
  const total = order.reduce((n, id) => n + counts[id], 0)
  if (!total) return null
  return (
    <div
      className="flex h-3 w-full overflow-hidden rounded-full bg-gray-100"
      role="img"
      aria-label={order.map((id) => `${counts[id]} ${id}`).join(', ')}
    >
      {order.map((id) =>
        counts[id] ? (
          <div
            key={id}
            className={STAGE_STYLE[id].bar}
            style={{ width: `${(counts[id] / total) * 100}%` }}
          />
        ) : null
      )}
    </div>
  )
}

export default function HostShutdownPage() {
  const data = loadHostShutdown()

  if (!data) {
    return (
      <div className="container mx-auto px-4 py-8">
        <ViewNav current="/sites-list/host-shutdown" />
        <p className="text-gray-700">
          The host shutdown tracker data is not available in this build. Its source is{' '}
          <a href={SOURCE} className="text-blue-600 underline">
            host_shutdown.json
          </a>
          .
        </p>
      </div>
    )
  }

  const order = data.stages.map((s) => s.id)
  const stageLabel = Object.fromEntries(data.stages.map((s) => [s.id, s.label]))
  const planLabel = Object.fromEntries(data.plans.map((p) => [p.id, p.label]))
  const retiring = data.hosts.filter((h) => h.status !== 'keep')
  const allSites = retiring.flatMap((h) => h.sites.filter((s) => s.plan !== 'keep'))
  const moved = allSites.filter((s) => s.stage === 'done').length
  const inFlight = allSites.filter((s) => !['todo', 'done'].includes(s.stage)).length
  const pct = allSites.length ? Math.round((moved / allSites.length) * 100) : 0

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-teal-700 to-slate-800 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">Host Shutdown Progress</h1>
          <p className="text-teal-100 text-lg max-w-3xl">
            FFC is retiring its legacy hosting one host at a time. Every site is backed up, copied
            faithfully to GitHub Pages, checked side by side with the old site, and only then cut
            over.
          </p>
          <p className="text-teal-200 text-xs mt-2">
            Tracker updated {data.updated_at} · epic{' '}
            <a href={`${REPO}/issues/${data.epic}`} className="underline">
              #{data.epic}
            </a>
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <ViewNav current="/sites-list/host-shutdown" />

        {/* Headline figures */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {[
            [`${moved} of ${allSites.length}`, 'sites off the old hosts'],
            [String(inFlight), 'sites mid-move'],
            [String(allSites.length - moved - inFlight), 'sites not started'],
            [String(retiring.length), 'hosts being retired'],
          ].map(([value, label]) => (
            <div key={label} className="bg-white rounded-lg shadow-md border p-4 text-center">
              <p className="text-3xl font-bold text-ffc-teal-dark">{value}</p>
              <p className="text-sm text-gray-500 mt-1">{label}</p>
            </div>
          ))}
        </div>
        <div className="mb-8">
          <div className="h-4 w-full overflow-hidden rounded-full bg-gray-200">
            <div className="h-full bg-teal-600" style={{ width: `${pct}%` }} />
          </div>
          <p className="mt-1 text-sm text-gray-600">
            {pct}% of tracked sites no longer depend on a host being retired.
          </p>
        </div>

        {/* Stage legend = the pipeline every site goes through */}
        <section className="bg-white p-6 rounded-lg shadow-md mb-8 border border-gray-200">
          <h2 className="text-xl font-bold text-ffc-teal-dark mb-3">How a site moves</h2>
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {data.stages.map((s, i) => (
              <li key={s.id} className="flex gap-3">
                <span
                  className={`mt-1 inline-block h-3 w-3 flex-none rounded-full ${STAGE_STYLE[s.id].bar}`}
                  aria-hidden="true"
                />
                <span className="text-sm text-gray-700">
                  <strong>
                    {i + 1}. {s.label}.
                  </strong>{' '}
                  {s.description}
                </span>
              </li>
            ))}
          </ol>
        </section>

        {/* One card per host */}
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Hosts</h2>
        <div className="space-y-6 mb-10">
          {data.hosts.map((h) => {
            const left = remaining(h)
            const tracked = h.sites.filter((s) => s.plan !== 'keep')
            return (
              <section
                key={h.id}
                id={h.id}
                className="bg-white rounded-lg shadow-md border border-gray-200 p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                  <h3 className="text-lg font-bold text-gray-900">{h.name}</h3>
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold">{STATUS_LABEL[h.status] || h.status}</span> ·{' '}
                    {BACKUP_LABEL[h.backup] || h.backup} ·{' '}
                    <a href={`${REPO}/issues/${h.issue}`} className="text-blue-600 underline">
                      #{h.issue}
                    </a>
                  </p>
                </div>
                <p className="text-gray-700 text-sm mb-3">{h.summary}</p>
                {tracked.length > 0 && (
                  <>
                    <StageBar host={h} order={order} />
                    <p className="mt-1 mb-3 text-xs text-gray-500">
                      {tracked.length - left.length} of {tracked.length} off this host ·{' '}
                      {left.length} left
                    </p>
                  </>
                )}
                {h.backup_note && <p className="text-sm text-gray-600 mb-2">{h.backup_note}</p>}
                <p className="text-sm text-gray-800 mb-3">
                  <strong>Next:</strong> {h.next_step}
                </p>
                <details>
                  <summary className="cursor-pointer text-sm font-semibold text-ffc-teal-dark">
                    Sites on this host ({h.sites.length})
                  </summary>
                  <div className="mt-3 overflow-x-auto">
                    <table className="min-w-full text-sm">
                      <thead>
                        <tr className="text-left text-gray-500 border-b">
                          <th className="py-2 pr-4">Domain</th>
                          <th className="py-2 pr-4">Stage</th>
                          <th className="py-2 pr-4">Plan</th>
                          <th className="py-2">Notes</th>
                        </tr>
                      </thead>
                      <tbody>
                        {h.sites.map((s) => (
                          <tr key={s.domain} className="border-b last:border-0 align-top">
                            <td className="py-2 pr-4 font-mono text-xs whitespace-nowrap">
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
                            </td>
                            <td className="py-2 pr-4 whitespace-nowrap">
                              <span
                                className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                                  STAGE_STYLE[s.stage]?.chip || 'bg-gray-100 text-gray-700'
                                }`}
                              >
                                {stageLabel[s.stage] || s.stage}
                              </span>
                            </td>
                            <td className="py-2 pr-4 whitespace-nowrap text-gray-700">
                              {planLabel[s.plan] || s.plan}
                            </td>
                            <td className="py-2 text-gray-700">
                              {s.note}
                              {s.links?.map((l) => (
                                <a
                                  key={l.url}
                                  href={l.url}
                                  className="ml-2 text-blue-600 underline"
                                >
                                  {l.label}
                                </a>
                              ))}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </details>
              </section>
            )
          })}
        </div>

        {/* Tooling */}
        <section className="bg-white p-6 rounded-lg shadow-md mb-8 border border-gray-200">
          <h2 className="text-xl font-bold text-ffc-teal-dark mb-1">Workflows and skills used</h2>
          <p className="text-sm text-gray-600 mb-4">
            What agents and volunteers use to move a site without losing its design or content.
          </p>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b">
                  <th className="py-2 pr-4">Tool</th>
                  <th className="py-2 pr-4">Status</th>
                  <th className="py-2">What it is for</th>
                </tr>
              </thead>
              <tbody>
                {data.tooling.map((t) => (
                  <tr key={t.name} className="border-b last:border-0 align-top">
                    <td className="py-2 pr-4">
                      {t.url ? (
                        <a href={t.url} className="text-blue-600 underline font-semibold">
                          {t.name}
                        </a>
                      ) : (
                        <span className="font-semibold">{t.name}</span>
                      )}
                      <div className="font-mono text-xs text-gray-500">{t.ref}</div>
                    </td>
                    <td className="py-2 pr-4 whitespace-nowrap text-gray-700">{t.status}</td>
                    <td className="py-2 text-gray-700">{t.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <p className="text-xs text-gray-500">
          Source:{' '}
          <a href={SOURCE} className="text-blue-600 underline">
            sites-list/host_shutdown.json
          </a>{' '}
          in FFC-Cloudflare-Automation, kept current by the per-host shutdown work and copied here
          by the Sync Sites List Data workflow.
        </p>
      </div>
    </div>
  )
}
