import fs from 'fs'
import path from 'path'
import { render, screen, within } from '@testing-library/react'
import TechStack from '@/app/tech-stack/page'
import {
  JOBS,
  LEAVING,
  PLANNED,
  TOOLS,
  toolsWithSeveralJobs,
  type OwnToolId,
} from '@/data/own-tech-stack'
import { SETUP_GUIDES } from '@/data/setup-guides'

const guidePaths = new Set(SETUP_GUIDES.map((g) => `/guides/${g.slug}`))

/** True when this site has a page at the path, as its own folder or as a data-driven guide. */
function pageExists(href: string) {
  return (
    guidePaths.has(href) ||
    fs.existsSync(path.join(process.cwd(), 'src/app', href.slice(1), 'page.tsx'))
  )
}

describe('the tools FFC itself runs', () => {
  it('puts AI agents first, and says what agents do in every other job', () => {
    expect(JOBS[0].id).toBe('ai-agents')
    for (const job of JOBS.slice(1)) expect(job.agents).toBeTruthy()
  })

  it('uses every tool it describes, at most once in a job', () => {
    const used = new Set(JOBS.flatMap((job) => job.uses.map((use) => use.tool)))
    expect([...used].sort()).toEqual((Object.keys(TOOLS) as OwnToolId[]).sort())
    for (const job of JOBS) {
      expect(new Set(job.uses.map((use) => use.tool)).size).toBe(job.uses.length)
    }
  })

  it('links only to pages that exist on this site', () => {
    const internal = [
      ...Object.values(TOOLS).flatMap((tool) => (tool.guide ? [tool.guide] : [])),
      ...JOBS.flatMap((job) => (job.links ?? []).map((link) => link.href)),
    ].filter((href) => href.startsWith('/'))
    expect(internal.filter((href) => !pageExists(href))).toEqual([])
  })

  it('never lists a planned or leaving tool as simply in use', () => {
    for (const { title } of LEAVING) {
      const uses = JOBS.flatMap((job) => job.uses).filter((use) => TOOLS[use.tool].name === title)
      for (const use of uses) expect(use.note).toBeTruthy()
    }
    for (const item of PLANNED) expect(item.href).toMatch(/\/issues\/\d+$/)
  })

  it('lists a tool with every job it does', () => {
    const github = toolsWithSeveralJobs().find((entry) => entry.id === 'github')
    expect(github?.jobs.map((job) => job.id)).toEqual(
      JOBS.filter((job) => job.uses.some((use) => use.tool === 'github')).map((job) => job.id)
    )
  })
})

describe('/tech-stack/', () => {
  it('links the overview to a section for every job', () => {
    const { container } = render(<TechStack />)
    const overview = screen.getByRole('region', { name: 'Everything at a glance' })
    const targets = within(overview)
      .getAllByRole('link')
      .map((link) => link.getAttribute('href'))
    expect(targets).toEqual(JOBS.map((job) => `#${job.id}`))
    for (const job of JOBS) expect(container.querySelector(`#${job.id}`)).not.toBeNull()
  })
})
