/**
 * Bring Your Own Agent page, and the ladder data it shares with /contributor-ladder.
 */

import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import BringYourOwnAgentPage from '@/app/bring-your-own-agent/page'
import ContributorLadderPage from '@/app/contributor-ladder/page'
import {
  CALENDAR_TRAINING_ACCESS,
  INTERNSHIP_COURSES,
  LADDER_STEPS,
} from '@/data/contributor-ladder'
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
  it('states the same conditional calendar training path as BYOA', () => {
    render(<ContributorLadderPage />)
    expect(screen.getByText(CALENDAR_TRAINING_ACCESS)).toBeInTheDocument()
  })

  it('links every internship course and says who decides on credit', () => {
    render(<ContributorLadderPage />)
    for (const { course, href } of INTERNSHIP_COURSES) {
      expect(screen.getByRole('link', { name: course })).toHaveAttribute('href', href)
    }
    expect(screen.getByText(/The college, not Free For Charity, decides/i)).toBeInTheDocument()
  })
})

describe('Bring Your Own Agent page', () => {
  it('invites volunteers to weekly office hours from the hero and first step', () => {
    render(<BringYourOwnAgentPage />)
    const links = screen.getAllByRole('link', {
      name: 'Free For Charity.org AI Volunteer Office Hours',
    })
    expect(links).toHaveLength(2)
    for (const link of links) {
      expect(link).toHaveAttribute('href', 'https://freeforcharity.org/volunteer-office-hours/')
    }
    expect(screen.getByText(/Wednesdays 7:30–8:30 p.m. Eastern/)).toBeInTheDocument()
    expect(screen.getAllByText(/Preparation is optional/)).toHaveLength(2)
  })

  it('links the existing board and gates the calendar-only exception', () => {
    render(<BringYourOwnAgentPage />)
    expect(screen.getByRole('link', { name: 'Agent Work Board' })).toHaveAttribute(
      'href',
      'https://ffcadmin.org/agentic-os/board/'
    )
    expect(screen.getByText(/These access gates are not yet verified/)).toBeInTheDocument()
    expect(
      screen.getByText(/Outside this exception, use forks for eligible public volunteer tasks/)
    ).toBeInTheDocument()
  })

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
})
