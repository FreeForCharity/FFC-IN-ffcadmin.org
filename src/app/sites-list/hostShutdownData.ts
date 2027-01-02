/**
 * Build-time loader for the host shutdown tracker (FFC-Cloudflare-Automation
 * epic #1852). The source of truth is that repo's
 * sites-list/host_shutdown.json, hand-maintained by the per-host shutdown
 * threads; update-sites-data.yml copies it to docs/host_shutdown.json.
 */
import fs from 'fs'
import path from 'path'

export type StageId = 'todo' | 'backup' | 'copy' | 'parity' | 'cutover' | 'done'

export interface HostSite {
  domain: string
  plan: string
  stage: StageId
  repo?: string
  note?: string
  links?: { label: string; url: string }[]
}

export interface Host {
  id: string
  name: string
  issue: number
  status: string
  backup: string
  backup_note?: string
  summary: string
  next_step: string
  sites: HostSite[]
}

export interface Tool {
  name: string
  kind: string
  ref: string
  status: string
  use: string
  url?: string
}

export interface HostShutdownData {
  schema: number
  updated_at: string
  epic: number
  stages: { id: StageId; label: string; description: string }[]
  plans: { id: string; label: string }[]
  hosts: Host[]
  tooling: Tool[]
}

// One colour per stage, used by the bars, the legend and the table chips.
export const STAGE_STYLE: Record<StageId, { bar: string; chip: string }> = {
  todo: { bar: 'bg-gray-300', chip: 'bg-gray-100 text-gray-700' },
  backup: { bar: 'bg-sky-400', chip: 'bg-sky-100 text-sky-800' },
  copy: { bar: 'bg-indigo-500', chip: 'bg-indigo-100 text-indigo-800' },
  parity: { bar: 'bg-amber-400', chip: 'bg-amber-100 text-amber-900' },
  cutover: { bar: 'bg-orange-500', chip: 'bg-orange-100 text-orange-900' },
  done: { bar: 'bg-teal-600', chip: 'bg-teal-100 text-teal-900' },
}

export function loadHostShutdown(): HostShutdownData | null {
  try {
    const raw = fs.readFileSync(path.join(process.cwd(), 'docs', 'host_shutdown.json'), 'utf8')
    const data = JSON.parse(raw) as HostShutdownData
    return data.schema === 1 && Array.isArray(data.hosts) ? data : null
  } catch {
    return null
  }
}

/** Sites that still need moving: everything not done, except sites the plan keeps. */
export function remaining(host: Host): HostSite[] {
  return host.sites.filter((s) => s.stage !== 'done' && s.plan !== 'keep')
}

export function stageCounts(sites: HostSite[]): Record<StageId, number> {
  const out: Record<StageId, number> = {
    todo: 0,
    backup: 0,
    copy: 0,
    parity: 0,
    cutover: 0,
    done: 0,
  }
  for (const s of sites) if (s.stage in out) out[s.stage] += 1
  return out
}
