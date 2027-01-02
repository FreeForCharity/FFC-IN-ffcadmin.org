/**
 * What Free For Charity itself runs, for /tech-stack/. What we recommend to
 * charities is a different list: freeforcharity.org/techstack.
 *
 * How to keep it right:
 * - List only what has been seen working. Anything we only intend to use goes in
 *   PLANNED, and anything we are moving away from goes in LEAVING.
 * - Each tool is described once, in TOOLS. A job refers to it by id and says what
 *   it does there, so the "one tool, several jobs" list builds itself.
 * - Change LAST_CHECKED, and add a line to PAGE_HISTORY, whenever you check it again.
 * - This page is public. Leave out keys, account names, internal addresses,
 *   versions of server software, which protections are missing, and anything
 *   private about a charity or a person.
 */

import catalog from '@/data/workflow-catalog.json'

export const LAST_CHECKED = 'January 2, 2027'

export interface OwnTool {
  name: string
  /** A page on this site (starts with "/") that shows how to set up or use the tool. */
  guide?: string
}

const toolList = {
  claude: { name: 'Claude', guide: '/guides/claude' },
  chatgpt: { name: 'ChatGPT and Codex', guide: '/guides/codex' },
  muse: { name: 'Meta Muse', guide: '/guides/meta-muse' },
  copilot: { name: 'GitHub Copilot', guide: '/guides/github-copilot' },
  gemini: { name: 'Google Gemini and Antigravity', guide: '/guides/google-antigravity' },
  grok: { name: 'Grok' },
  github: { name: 'GitHub', guide: '/guides/github-account' },
  nextjs: {
    name: 'Next.js, React and Tailwind CSS',
    guide: '/guides/build-charity-site-from-template',
  },
  interserver: { name: 'InterServer' },
  cloudflare: { name: 'Cloudflare', guide: '/guides/cloudflare-account' },
  enom: { name: 'Enom' },
  whmcs: { name: 'WHMCS' },
  azure: { name: 'Microsoft Azure' },
  tawk: { name: 'Tawk.to' },
  zeffy: { name: 'Zeffy', guide: '/guides/zeffy-organization' },
  idealist: { name: 'Idealist', guide: '/guides/idealist-organization' },
  candid: { name: 'Candid', guide: '/guides/candid-organization' },
  microsoft365: { name: 'Microsoft 365', guide: '/guides/microsoft-365-organization' },
  googleWorkspace: { name: 'Google Workspace', guide: '/guides/google-workspace-organization' },
  googleVoice: { name: 'Google Voice', guide: '/guides/google-voice' },
  analytics: { name: 'Google Analytics', guide: '/guides/google-analytics' },
  tagManager: { name: 'Google Tag Manager', guide: '/guides/google-tag-manager' },
  searchConsole: { name: 'Google Search Console', guide: '/guides/google-search-console' },
  clarity: { name: 'Microsoft Clarity', guide: '/guides/microsoft-clarity' },
  metaPixel: { name: 'Meta Pixel', guide: '/guides/meta-pixel' },
  sentry: { name: 'Sentry' },
  socialPages: { name: 'Facebook, LinkedIn and X' },
  quickbooks: { name: 'QuickBooks Online', guide: '/guides/quickbooks-online' },
  lastpass: { name: 'LastPass', guide: '/guides/lastpass-organization' },
} satisfies Record<string, OwnTool>

export type OwnToolId = keyof typeof toolList
export const TOOLS: Record<OwnToolId, OwnTool> = toolList

export interface ToolUse {
  tool: OwnToolId
  /** What the tool does in this job. */
  does: string
  /** Shown as a small label when the tool isn't simply in use. */
  note?: string
}

export interface PageLink {
  label: string
  /** A page on this site, or a full address. */
  href: string
}

export interface Job {
  id: string
  title: string
  /** The same job, short enough for a small label. */
  short: string
  summary: string
  uses: ToolUse[]
  /** What AI agents do in this job. The AI section itself has none. */
  agents?: string
  links?: PageLink[]
}

/** AI agents come first, because they help with every other job. */
export const JOBS: Job[] = [
  {
    id: 'ai-agents',
    title: 'AI agents',
    short: 'AI agents',
    summary:
      'Agents help with every other job on this page, so they come first. Their work on our websites and automations goes through GitHub, where each change is recorded and can be undone.',
    uses: [
      {
        tool: 'claude',
        does: 'Our main agent. It builds and updates websites, writes and runs our automations, reviews changes, and drafts replies and documents.',
      },
      {
        tool: 'chatgpt',
        does: 'Plans work, writes up tasks and makes website changes. Some charities use Codex to edit their own sites.',
      },
      {
        tool: 'muse',
        does: 'Runs our social media and helps with volunteer pages. Its free plan can use a browser and GitHub.',
      },
      {
        tool: 'copilot',
        does: 'Gives a second review on some changes, mostly automatic software updates.',
      },
      {
        tool: 'gemini',
        does: 'Runs our free helper for charities that prefer Gemini. Antigravity is a free way to edit a website.',
      },
      {
        tool: 'grok',
        does: 'Welcome in our volunteer pilot, like the others.',
        note: 'Pilot',
      },
    ],
    links: [
      { label: 'Watch the agents’ work board', href: '/agentic-os/board' },
      { label: 'Bring your own agent', href: '/bring-your-own-agent' },
      {
        label: 'Our public Claude plugins',
        href: 'https://github.com/FreeForCharity/FFC-IN-Claude-Plugins',
      },
    ],
  },
  {
    id: 'websites',
    title: 'Websites',
    short: 'Websites',
    summary:
      'Most charity websites we run are plain files, with no server to keep updated, and hosting them is free.',
    uses: [
      {
        tool: 'github',
        does: 'Holds our websites’ files and full history, and hosts most of the sites on GitHub Pages.',
      },
      {
        tool: 'nextjs',
        does: 'The building blocks of our sites. New ones start from one of our two templates.',
      },
      {
        tool: 'interserver',
        does: 'Hosts freeforcharity.org, because our client portal shares its address.',
      },
    ],
    agents:
      'Build new sites, move old ones, and make the changes a charity asks for in plain English.',
    links: [
      { label: 'Every site we look after', href: '/sites-list' },
      {
        label: 'Our website templates',
        href: '/guides/website-templates-and-footer-standard',
      },
    ],
  },
  {
    id: 'domains',
    title: 'Domain names',
    short: 'Domain names',
    summary:
      'We register .org names for charities and look after the records that point each one to its website and email.',
    uses: [
      {
        tool: 'cloudflare',
        does: 'Holds the domain records and forwards, and registers new names at cost.',
      },
      {
        tool: 'enom',
        does: 'Still holds many of our older registrations.',
        note: 'Moving to Cloudflare',
      },
      { tool: 'whmcs', does: 'Keeps the record of which charity has which name.' },
    ],
    agents:
      'Read the live records, prepare each change and check it afterwards. A person approves it first, except new names with no website yet, which can follow rules approved in advance.',
  },
  {
    id: 'automation',
    title: 'Automations and approvals',
    short: 'Automations',
    summary:
      'Repeat work runs as numbered workflows that anyone can read. Most of those that change a live system can be previewed first.',
    uses: [
      {
        tool: 'github',
        does: 'Runs the workflows with GitHub Actions, and holds a live change until it’s approved.',
      },
      {
        tool: 'azure',
        does: 'Keeps the keys. A workflow fetches the one it needs for that run only.',
      },
    ],
    agents:
      'Write the workflows, start them and read the results. A few routine steps follow rules a person approved in advance, and the rest wait for a person.',
    links: [{ label: `See all ${catalog.workflows.length} workflows`, href: '/automation' }],
  },
  {
    id: 'support',
    title: 'Applications and support',
    short: 'Applications and support',
    summary: 'Every charity applies and gets help in one place.',
    uses: [
      {
        tool: 'whmcs',
        does: 'Our client portal: applications, charity records and support tickets.',
      },
      {
        tool: 'tawk',
        does: 'The chat on freeforcharity.org. On weekdays from 9 AM to 6 PM Eastern an AI assistant answers from our help articles. At other times it takes a message.',
      },
      {
        tool: 'googleVoice',
        does: 'Brings in calls and texts from charities and volunteers.',
      },
      { tool: 'candid', does: 'Where we look up charities and keep our own public profile.' },
    ],
    agents: 'Check that an application is complete, and draft replies to tickets.',
  },
  {
    id: 'donations',
    title: 'Donations',
    short: 'Donations',
    summary: 'Zeffy charges us no fees, so the whole gift reaches us.',
    uses: [
      {
        tool: 'zeffy',
        does: 'Takes donations and sends the receipts. We also wrote a free add-on that connects it to WHMCS.',
      },
    ],
    agents: 'Find donate links that have stopped working, and fix them.',
    links: [
      {
        label: 'The Zeffy add-on for WHMCS',
        href: 'https://github.com/FreeForCharity/FFC-IN-WHMCS-Zeffy-Gateway',
      },
    ],
  },
  {
    id: 'volunteers',
    title: 'Volunteers',
    short: 'Volunteers',
    summary:
      'Volunteers sign up on one form and are invited to our GitHub organization. They get access to a site when a task needs it.',
    uses: [
      { tool: 'zeffy', does: 'Hosts the volunteer sign-up form.' },
      { tool: 'idealist', does: 'Carries our volunteer openings.' },
      {
        tool: 'github',
        does: 'Gives each volunteer access, and keeps the record of what they contributed.',
      },
      { tool: 'microsoft365', does: 'Teams hosts the weekly office hours and training calls.' },
    ],
    agents:
      'Volunteers can point their own agent at our open tasks. The pilot runs January 6 to February 3, 2027.',
    links: [
      { label: 'Volunteer with us', href: '/volunteer' },
      { label: 'Volunteer roster', href: '/volunteer-roster' },
    ],
  },
  {
    id: 'social-media',
    title: 'Social media',
    short: 'Social media',
    summary:
      'Our posts share what charities and volunteers have done, and point people back to freeforcharity.org.',
    uses: [
      {
        tool: 'muse',
        does: 'Writes, designs and schedules the posts, and keeps the count of followers.',
      },
      {
        tool: 'socialPages',
        does: 'Carry our posts and the weekly office hours for volunteers.',
      },
    ],
    agents: 'Do the work from first draft to schedule. A person approves each post.',
    links: [
      { label: 'Set up a Facebook Page', href: '/guides/facebook-organization' },
      { label: 'Set up a LinkedIn Page', href: '/guides/linkedin-organization' },
    ],
  },
  {
    id: 'email-and-files',
    title: 'Email, files and meetings',
    short: 'Email, files and meetings',
    summary: 'Our own email and files are in Microsoft 365.',
    uses: [
      {
        tool: 'microsoft365',
        does: 'Outlook for email, Teams for meetings, and OneDrive and SharePoint for files.',
      },
      {
        tool: 'googleWorkspace',
        does: 'The nonprofit plan, beside Microsoft 365, for our Google tools.',
      },
    ],
    agents:
      'Find what was agreed in old messages, and draft replies and documents. A person sends them.',
  },
  {
    id: 'tasks',
    title: 'Task tracking',
    short: 'Task tracking',
    summary:
      'People and agents share one task list, so anyone can see who has what and what is waiting.',
    uses: [
      {
        tool: 'github',
        does: 'Tasks are issues, and the changes that finish them are pull requests.',
      },
      { tool: 'microsoft365', does: 'Planner is for tasks that hold private details.' },
    ],
    agents: 'Write up tasks, claim them, and report progress on them where everyone can read it.',
    links: [
      { label: 'Agent work board', href: '/agentic-os/board' },
      { label: 'Public roadmap', href: '/roadmap' },
      { label: 'How to set up a shared task list', href: '/guides/task-list' },
    ],
  },
  {
    id: 'statistics',
    title: 'Visitor statistics and privacy',
    short: 'Visitor statistics',
    summary:
      'We measure what helps people find a charity. In Europe, the UK and Switzerland, Google’s tools set no cookies until a visitor agrees.',
    uses: [
      { tool: 'analytics', does: 'Counts visits, on our sites and on charity sites we set up.' },
      { tool: 'tagManager', does: 'Loads the measuring tools from one place on each site.' },
      { tool: 'searchConsole', does: 'Shows what people search for before they find us.' },
      {
        tool: 'clarity',
        does: 'Shows where visitors get stuck. On freeforcharity.org it runs only after a visitor agrees.',
      },
      {
        tool: 'metaPixel',
        does: 'Adds to Google Analytics by showing what people from Facebook and Instagram do next. It runs only after a visitor agrees.',
      },
    ],
    agents: 'Set up the accounts for a new site and turn the numbers into a short report.',
    links: [
      { label: 'Cookie policy', href: '/cookie-policy' },
      { label: 'Privacy policy', href: '/privacy-policy' },
    ],
  },
  {
    id: 'testing',
    title: 'Testing and monitoring',
    short: 'Testing and monitoring',
    summary:
      'Changes are tested before they go live, and live sites are tested again on a schedule.',
    uses: [
      {
        tool: 'github',
        does: 'Tests each change for errors, accessibility and broken links, and checks code and software packages for known security problems.',
      },
      {
        tool: 'sentry',
        does: 'Reports errors that visitors run into on freeforcharity.org.',
        note: 'Trial on one site',
      },
    ],
    agents: 'Read the failures, find the cause and propose the fix.',
    links: [
      { label: 'Live test results for each site', href: '/fleet-status' },
      { label: 'How we test', href: '/testing' },
    ],
  },
  {
    id: 'backups',
    title: 'Backups',
    short: 'Backups',
    summary:
      'We keep a copy of our websites and domain records outside GitHub and Cloudflare, in case we lose either account.',
    uses: [
      {
        tool: 'github',
        does: 'Copies the client portal every day. From January 3, 2027 it also copies every repository and domain record each week. The first copy, made January 2, held 231 repositories and 194 domains.',
      },
      {
        tool: 'microsoft365',
        does: 'OneDrive keeps the copies.',
      },
    ],
    agents:
      'Built the weekly copy and the alert for a failed one. On January 2, 2027 they restored one website and one domain from it as a test, which repeats four times a year.',
  },
  {
    id: 'bookkeeping',
    title: 'Bookkeeping',
    short: 'Bookkeeping',
    summary: 'We keep our books in the same tool we help charities get at the nonprofit price.',
    uses: [{ tool: 'quickbooks', does: 'Holds our accounts and makes our financial reports.' }],
    agents: 'Sort statements and point out missing records. A person keeps the books.',
  },
  {
    id: 'passwords',
    title: 'Passwords and sign-in',
    short: 'Passwords',
    summary:
      'We ask each person to sign in as themselves, with a second step, and we give only the access a job needs.',
    uses: [{ tool: 'lastpass', does: 'Holds shared passwords, so they don’t travel in messages.' }],
    agents: 'Follow one rule: no password or key goes into a request.',
    links: [
      { label: 'Set up the second step', href: '/guides/multi-factor-authentication' },
      { label: 'Report a security problem', href: '/vulnerability-disclosure-policy' },
    ],
  },
]

/** How agents help, in the four words we use for it. */
export const AGENT_HELP = [
  { title: 'Build', text: 'New websites, pages, workflows and guides.' },
  { title: 'Maintain', text: 'Software updates, broken links and failed tests.' },
  { title: 'Improve', text: 'Accessibility, speed, wording and search results.' },
  { title: 'Track', text: 'Tasks, test results and what still waits on a person.' },
]

export const AGENT_RULES = [
  'Buying a domain name or moving a live website always waits for a person.',
  'Every change to a live website goes through a pull request and its tests.',
  'No passwords or keys go into a request, and private details stay out of public tasks.',
  'A person approves emails and posts, except set messages sent under rules approved in advance.',
]

export const PLANNED: { title: string; text: string; href: string }[] = [
  {
    title: 'Scheduling social posts in Canva',
    text: 'We will test scheduling the posts Muse writes from one place.',
    href: 'https://github.com/FreeForCharity/FFC-Cloudflare-Automation/issues/2205',
  },
  {
    title: 'Electronic signatures with BoldSign',
    text: 'For board resolutions and agreements. We haven’t signed up yet.',
    href: 'https://github.com/FreeForCharity/FFC-Cloudflare-Automation/issues/2208',
  },
  {
    title: 'Background checks with Sterling Volunteers',
    text: 'We will test it beside two others before we use one.',
    href: 'https://github.com/FreeForCharity/FFC-Cloudflare-Automation/issues/2206',
  },
  {
    title: 'The website chat on this site',
    text: 'We plan to add the chat from freeforcharity.org here.',
    href: 'https://github.com/FreeForCharity/FFC-IN-ffcadmin.org/issues/2238',
  },
]

export const LEAVING: { title: string; text: string }[] = [
  {
    title: 'WordPress hosting',
    text: 'New sites are plain files on GitHub Pages. We are moving older sites off their old hosts, and off the WPMU DEV tools that look after them.',
  },
  {
    title: 'Enom',
    text: 'We plan to move the names registered there to Cloudflare in stages.',
  },
  {
    title: 'SocialPilot',
    text: 'Meta Muse now does our social posts. The SocialPilot account closes in August 2027.',
  },
]

export const PAGE_HISTORY = [
  {
    date: '2027-01-02',
    text: 'Rewritten to match what we run now. AI agents come first, each tool shows every job it does, and old policies, code samples and prices are gone.',
  },
  { date: '2025-11-14', text: 'First published.' },
]

/** Tools that do more than one job, with the jobs, in the order of JOBS. */
export function toolsWithSeveralJobs(): { id: OwnToolId; tool: OwnTool; jobs: Job[] }[] {
  return (Object.keys(TOOLS) as OwnToolId[])
    .map((id) => ({
      id,
      tool: TOOLS[id],
      jobs: JOBS.filter((job) => job.uses.some((use) => use.tool === id)),
    }))
    .filter((entry) => entry.jobs.length > 1)
    .sort((a, b) => b.jobs.length - a.jobs.length)
}
