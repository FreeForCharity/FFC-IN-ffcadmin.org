/**
 * Bring Your Own Agent page, and the ladder data it shares with /contributor-ladder.
 */

import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import { axe } from 'jest-axe'
import BringYourOwnAgentPage from '@/app/bring-your-own-agent/page'
import ContributorLadderPage from '@/app/contributor-ladder/page'
import { INTERNSHIP_COURSES, LADDER_STEPS } from '@/data/contributor-ladder'
import { RECOGNITION_TIERS } from '@/data/recognition'

describe('Contributor ladder data', () => {
  it('gives each step the same GitHub role as its recognition badge', () => {
    for (const step of LADDER_STEPS) {
      const tier = RECOGNITION_TIERS.find((t) => t.ladderAlignment === step.title)
      expect(tier?.role).toBe(step.role)
    }
  })

  it('starts volunteers with their own agent at the first step and course interns at the second', () => {
    expect(LADDER_STEPS[0].entry?.href).toBe('/bring-your-own-agent')
    expect(LADDER_STEPS[1].entry?.href).toBe('/contributor-ladder#internship-courses')
  })
})

describe('Contributor Ladder page', () => {
  it('links every internship course and says who decides on credit', () => {
    render(<ContributorLadderPage />)
    for (const { course, href } of INTERNSHIP_COURSES) {
      expect(screen.getByRole('link', { name: course })).toHaveAttribute('href', href)
    }
    expect(screen.getByText(/The college, not Free For Charity, decides/i)).toBeInTheDocument()
  })
})

describe('Bring Your Own Agent page', () => {
  it('says that the program is new and has no results yet', () => {
    render(<BringYourOwnAgentPage />)
    expect(screen.getByText(/there are no results to show yet/i)).toBeInTheDocument()
  })

  it('shows what charities, Free For Charity and volunteers gain', () => {
    render(<BringYourOwnAgentPage />)
    for (const name of ['What charities gain', 'What Free For Charity gains', 'What you gain']) {
      expect(screen.getByRole('heading', { level: 3, name })).toBeInTheDocument()
    }
  })

  it('shows every ladder step and links to the ladder', () => {
    render(<BringYourOwnAgentPage />)
    for (const step of LADDER_STEPS) {
      expect(screen.getByRole('heading', { level: 3, name: step.title })).toBeInTheDocument()
    }
    expect(screen.getByRole('link', { name: 'contributor ladder' })).toHaveAttribute(
      'href',
      '/contributor-ladder'
    )
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<BringYourOwnAgentPage />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
