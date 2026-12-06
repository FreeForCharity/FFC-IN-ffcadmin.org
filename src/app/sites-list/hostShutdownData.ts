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
