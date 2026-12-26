import { render, screen, within } from '@testing-library/react'
import ExpiringDomainsList from '@/app/sites-list/expiring-domains/ExpiringDomainsList'
import {
  EXPIRING_DOMAINS,
  acceptsRequests,
  domainListProblems,
  formatDay,
  sortDomains,
  todayInStateCollege,
  type ExpiringDomain,
} from '@/data/expiring-domains'

// Made-up names on the reserved .example ending. Never use a real charity's
// domain here: this file is public too.
const domain = (over: Partial<ExpiringDomain> = {}): ExpiringDomain => ({
  domain: 'riverside-readers.example',
  usedFor: 'A reading program’s website',
  status: 'open',
  askBy: '2030-02-01',
  registryExpiry: '2030-04-15',
  registryChecked: '2030-01-05',
  ...over,
})

describe('the committed list', () => {
  it('follows the rules for a public file', () => {
    expect(domainListProblems(EXPIRING_DOMAINS)).toEqual([])
  })
})

describe('domainListProblems', () => {
  it('accepts a complete entry', () => {
    expect(domainListProblems([domain()])).toEqual([])
  })

  it.each([
    ['a URL instead of a name', { domain: 'https://riverside-readers.example/' }],
    ['a missing use', { usedFor: ' ' }],
    ['an email address', { usedFor: 'Ask pat@riverside-readers.example' }],
    ['a phone number', { usedFor: 'Call (555) 010-1234' }],
    ['an impossible date', { registryChecked: '2030-02-30' }],
    ['a last day that falls after the automatic renewal', { askBy: '2030-03-10' }],
  ])('refuses %s', (_, over) => {
    expect(domainListProblems([domain(over)])).toHaveLength(1)
  })

  it('refuses a stage that would name a charity before it has confirmed', () => {
    expect(domainListProblems([{ ...domain(), status: 'confirming' }])[0]).toMatch(/own records/)
  })

  it('refuses a field that could carry private details', () => {
    expect(domainListProblems([{ ...domain(), owner: 'Pat Example' }])[0]).toMatch(/"owner"/)
  })

  it('refuses the same name twice', () => {
    expect(domainListProblems([domain(), domain()])[0]).toMatch(/listed twice/)
  })
})

describe('dates', () => {
  it('takes requests through the last day and not after', () => {
    expect(acceptsRequests(domain(), '2030-02-01')).toBe(true)
    expect(acceptsRequests(domain(), '2030-02-02')).toBe(false)
    expect(acceptsRequests(domain({ status: 'claimed' }), '2030-01-10')).toBe(false)
  })

  it('uses the date in State College, not UTC', () => {
    expect(todayInStateCollege(new Date('2030-02-02T03:00:00Z'))).toBe('2030-02-01')
  })

  it('writes a day without shifting it by time zone', () => {
    expect(formatDay('2030-02-01')).toBe('February 1, 2030')
  })

  it('puts names that can still be asked for first, soonest deadline on top', () => {
    const list = [
      domain({ domain: 'closed.example', askBy: '2030-01-01' }),
      domain({ domain: 'later.example', askBy: '2030-02-20' }),
      domain({ domain: 'sooner.example', askBy: '2030-02-01' }),
    ]
    expect(sortDomains(list, '2030-01-10').map((d) => d.domain)).toEqual([
      'sooner.example',
      'later.example',
      'closed.example',
    ])
  })
})

describe('ExpiringDomainsList', () => {
  it('says plainly when nothing is on offer', () => {
    render(<ExpiringDomainsList domains={[]} today="2030-01-10" />)
    expect(screen.getByText(/No domains are on offer right now/)).toBeInTheDocument()
    expect(screen.queryByRole('table')).not.toBeInTheDocument()
  })

  it('shows each name with its status, last day and where the expiry date came from', () => {
    render(
      <ExpiringDomainsList
        domains={[
          domain(),
          domain({ domain: 'harbor-choir.example', status: 'claimed' }),
          domain({ domain: 'old-mill-garden.example', askBy: '2030-01-01' }),
        ]}
        today="2030-01-10"
      />
    )
    const row = (name: string) => within(screen.getByRole('row', { name: new RegExp(name) }))
    const open = row('riverside-readers')
    expect(open.getByText('Open to requests')).toBeInTheDocument()
    expect(open.getByText('February 1, 2030')).toBeInTheDocument()
    expect(open.getByText('Registry checked January 5, 2030')).toBeInTheDocument()
    expect(row('harbor-choir').getByText('Promised to an organization')).toBeInTheDocument()
    expect(row('old-mill-garden').getByText('Requests closed')).toBeInTheDocument()
  })
})
