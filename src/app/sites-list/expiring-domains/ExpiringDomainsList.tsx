import ScrollableTable from '@/components/ScrollableTable'
import {
  acceptsRequests,
  formatDay,
  sortDomains,
  type ExpiringDomain,
} from '@/data/expiring-domains'

function statusOf(d: ExpiringDomain, today: string): { label: string; chip: string } {
  if (d.status === 'claimed')
    return { label: 'Promised to an organization', chip: 'bg-sky-100 text-sky-800' }
  if (acceptsRequests(d, today))
    return { label: 'Open to requests', chip: 'bg-teal-100 text-teal-900' }
  return { label: 'Requests closed', chip: 'bg-gray-100 text-gray-700' }
}

export default function ExpiringDomainsList({
  domains,
  today,
}: {
  domains: ExpiringDomain[]
  /** YYYY-MM-DD; decides which names still take requests. */
  today: string
}) {
  if (domains.length === 0) {
    return (
      <p className="text-gray-700">
        <strong>No domains are on offer right now.</strong> A name is added here once FFC has
        confirmed that the group that used it no longer needs it.
      </p>
    )
  }

  return (
    <ScrollableTable label="Domains on offer">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="text-left text-gray-600 border-b">
            <th scope="col" className="py-2 pr-4">
              Domain
            </th>
            <th scope="col" className="py-2 pr-4">
              What it was used for
            </th>
            <th scope="col" className="py-2 pr-4">
              Status
            </th>
            <th scope="col" className="py-2 pr-4">
              Last day to ask
            </th>
            <th scope="col" className="py-2">
              Expires
            </th>
          </tr>
        </thead>
        <tbody>
          {sortDomains(domains, today).map((d) => {
            const status = statusOf(d, today)
            return (
              <tr key={d.domain} className="border-b last:border-0 align-top">
                <th
                  scope="row"
                  className="py-2 pr-4 text-left font-semibold text-gray-900 whitespace-nowrap"
                >
                  {d.domain}
                </th>
                <td className="py-2 pr-4 text-gray-700">{d.usedFor}</td>
                <td className="py-2 pr-4 whitespace-nowrap">
                  <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${status.chip}`}>
                    {status.label}
                  </span>
                </td>
                <td className="py-2 pr-4 text-gray-700 whitespace-nowrap">{formatDay(d.askBy)}</td>
                <td className="py-2 text-gray-700 whitespace-nowrap">
                  {formatDay(d.registryExpiry)}
                  <div className="text-xs text-gray-500">
                    Registry checked {formatDay(d.registryChecked)}
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </ScrollableTable>
  )
}
