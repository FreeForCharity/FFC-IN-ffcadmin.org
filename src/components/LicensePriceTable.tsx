import { priceLines, type LicensePrice } from '@/data/license-prices'

/** What a license costs before and after IRS approval. One row is one license. */
export default function LicensePriceTable({ rows }: { rows: LicensePrice[] }) {
  const notes = rows.flatMap((r) => (r.note ? [r.note] : []))
  return (
    <section className="mb-8">
      <h2 className="text-lg font-bold text-gray-900 mb-2">
        What the same license costs before and after IRS approval
      </h2>
      <table className="w-full border border-gray-200 bg-white text-left text-sm">
        <thead className="bg-gray-100 text-gray-900">
          <tr>
            <th scope="col" className="p-3">
              License
            </th>
            <th scope="col" className="p-3">
              Before approval
            </th>
            <th scope="col" className="p-3">
              As a 501(c)(3)
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.license} className="border-t border-gray-200 align-top">
              <th scope="row" className="p-3 font-semibold text-gray-900">
                {row.license}
                <span className="mt-1 block text-xs font-normal text-gray-600">{row.billing}</span>
              </th>
              {(['before', 'after'] as const).map((side) => {
                const [price, total] = priceLines(row, side)
                return (
                  <td key={side} className="p-3 text-gray-800">
                    {price}
                    {total && <span className="mt-1 block text-xs text-gray-600">{total}</span>}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-2 text-xs text-gray-600">
        {[...notes, 'Prices are in US dollars before tax, read in January 2027.'].join(' ')}
      </p>
    </section>
  )
}
