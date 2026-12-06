import fs from 'fs'
import path from 'path'
import {
  loadHostShutdown,
  remaining,
  stageCounts,
  type Host,
} from '../src/app/sites-list/hostShutdownData'

const host = (sites: Host['sites']): Host => ({
  id: 'h',
  name: 'H',
  issue: 1,
  status: 'in_progress',
  backup: 'todo',
  summary: '',
  next_step: '',
  sites,
})

describe('host shutdown tracker data', () => {
  it('loads the committed copy with schema 1 and known stages', () => {
    const data = loadHostShutdown()
    expect(data).not.toBeNull()
    const stages = new Set(data!.stages.map((s) => s.id))
    expect([...stages]).toEqual(['todo', 'backup', 'copy', 'parity', 'cutover', 'done'])
    for (const h of data!.hosts) for (const s of h.sites) expect(stages.has(s.stage)).toBe(true)
  })

  it('counts every stage and treats done and kept sites as not remaining', () => {
    const h = host([
      { domain: 'a.org', plan: 'pages', stage: 'done' },
      { domain: 'b.org', plan: 'pages', stage: 'copy' },
      { domain: 'c.org', plan: 'keep', stage: 'todo' },
      { domain: 'd.org', plan: 'retire', stage: 'todo' },
    ])
    expect(remaining(h).map((s) => s.domain)).toEqual(['b.org', 'd.org'])
    expect(stageCounts(h.sites)).toEqual({
      todo: 2,
      backup: 0,
      copy: 1,
      parity: 0,
      cutover: 0,
      done: 1,
    })
  })

  it('returns null rather than throwing when the file is missing or the schema changes', () => {
    const real = fs.readFileSync
    const spy = jest.spyOn(fs, 'readFileSync')
    spy.mockImplementation(((p: fs.PathOrFileDescriptor, ...rest: unknown[]) => {
      if (String(p).endsWith(path.join('docs', 'host_shutdown.json'))) throw new Error('ENOENT')
      return (real as (...a: unknown[]) => unknown)(p, ...rest)
    }) as typeof fs.readFileSync)
    expect(loadHostShutdown()).toBeNull()
    spy.mockImplementation(((p: fs.PathOrFileDescriptor, ...rest: unknown[]) => {
      if (String(p).endsWith(path.join('docs', 'host_shutdown.json')))
        return JSON.stringify({ schema: 2, hosts: [] })
      return (real as (...a: unknown[]) => unknown)(p, ...rest)
    }) as typeof fs.readFileSync)
    expect(loadHostShutdown()).toBeNull()
    spy.mockRestore()
  })
})
