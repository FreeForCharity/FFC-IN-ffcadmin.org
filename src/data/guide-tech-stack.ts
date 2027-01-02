/**
 * Where each guide sits on freeforcharity.org/techstack, and what its tool does
 * there. It feeds the “On our tech stack” box at the end of every guide, which
 * links back to that part of the page and across to the other guides in it. So
 * the page and the guides form one connected set.
 *
 * The section ids match src/data/tech-stack.ts in FFC-IN-freeforcharity.org.
 * List only the guides for our picks and for the tools that come with them.
 */
export const STACK_SECTIONS = {
  ai: 'AI assistants',
  donations: 'Donations and sales',
  grants: 'Grants',
  forms: 'Contact, forms, signing and chat',
  intake: 'Mission intake',
  email: 'Email, files, tasks, meetings and phone',
  social: 'Newsletters, design and social media',
  calendar: 'Calendar and appointments',
  volunteers: 'Volunteers',
  trust: 'Trust and nonprofit discounts',
  legal: 'Legal services and entity management',
  statistics: 'Visitor statistics',
  accounting: 'Accounting',
  security: 'Passwords and account safety',
  website: 'Your website and domain',
} as const

export type StackSectionId = keyof typeof STACK_SECTIONS

/** Guide slug → section → what the tool does there. */
export const GUIDE_STACK: Record<string, Partial<Record<StackSectionId, string>>> = {
  // AI assistants
  claude: {
    ai: 'Changes your website when you ask, and drafts letters, posts, policies and plans.',
    legal: 'Helps you write your mission plan.',
    website: 'Makes the changes you approve.',
  },
  'meta-muse': {
    ai: 'Changes your website when you ask, for free.',
    social: 'Writes your posts.',
  },
  'ai-assistant-organization': { ai: 'Helps you choose, and says what it costs.' },
  'ai-agent-ways': { ai: 'Shows where your agent can work, and what stays yours.' },
  // Money in
  'zeffy-organization': {
    donations: 'Takes gifts, sells tickets, collects dues and emails receipts.',
    volunteers: 'Takes volunteer applications.',
    social: 'Sends your newsletter.',
  },
  'candid-premium': { grants: 'Shows who funds charities like yours.' },
  // Forms and intake
  'email-form': {
    forms: 'Lets people write to you from your website.',
    intake: 'Takes a simple request for help.',
  },
  'google-forms': {
    forms: 'Keeps every answer in one list.',
    intake: 'Keeps requests for help in one list.',
  },
  'microsoft-forms': {
    forms: 'Keeps every answer in one list.',
    intake: 'Keeps requests for help in one list.',
  },
  'sign-documents': { forms: 'Gets your papers signed.' },
  'tawk-to': { forms: 'Lets visitors chat with a person.' },
  'monday-com': { intake: 'Takes applications with documents, and tracks each one.' },
  // Email, files, tasks, meetings and phone
  'microsoft-365-organization': { email: 'Email at your own domain, with Word and Excel.' },
  'google-workspace-organization': { email: 'Email at your own domain, with Docs and Sheets.' },
  'cloud-storage-organization': {
    email: 'Keeps your files with the charity, not one person.',
    legal: 'Keeps your core documents together.',
  },
  'task-list': { email: 'One task list for people and AI assistants.' },
  'microsoft-teams-organization': { email: 'Meetings, if your email is with Microsoft.' },
  'google-meet': { email: 'Meetings, if your email is with Google.' },
  'google-voice': { email: 'A public phone number that rings your own phone.' },
  // News
  'canva-organization': { social: 'Designs your posts and flyers, and schedules them.' },
  'facebook-organization': { social: 'Reaches your community.' },
  'linkedin-organization': { social: 'Reaches skilled volunteers and businesses.' },
  'video-and-maps': { social: 'Shows a video or a map on your website.' },
  // Calendar
  'google-calendar': { calendar: 'Shows your events on your website.' },
  appointments: {
    calendar: 'Lets people book a time.',
    intake: 'Lets people book a time to ask for help.',
  },
  // Volunteers
  'idealist-organization': { volunteers: 'Finds new volunteers.' },
  'volunteer-shifts': { volunteers: 'Fills shifts, meals and supplies.' },
  'sterling-volunteers': { volunteers: 'Runs background checks.' },
  // Trust and discounts
  goodstack: {
    trust: 'Confirms your nonprofit status for AI, Google, Microsoft and more.',
    ai: 'Is how you get Claude at the nonprofit price.',
  },
  'candid-organization': { trust: 'Shows donors and funders who you are.' },
  techsoup: {
    trust: 'Gives you QuickBooks and other software at a discount.',
    accounting: 'Is where you get QuickBooks for $80 a year.',
  },
  'google-for-nonprofits': {
    trust: 'Opens Google’s free email, files and search ads.',
    email: 'Is how you get Google’s free email.',
  },
  'microsoft-for-nonprofits': {
    trust: 'Opens Microsoft’s free email, files and cloud credits.',
    email: 'Is how you get Microsoft’s free email.',
    website: 'Includes $2,000 a year in cloud credits.',
  },
  // Legal and money
  'northwest-registered-agent': {
    legal: 'Forms your nonprofit, and is its legal address for state papers.',
  },
  'bank-account': { legal: 'Holds the charity’s money in the charity’s name.' },
  trustlaw: { legal: 'Finds you free legal help.' },
  'investment-account': { legal: 'Holds savings you won’t need soon.' },
  'bookkeeping-spreadsheet': { accounting: 'Keeps your books free until you have QuickBooks.' },
  'quickbooks-online': { accounting: 'Keeps your books once the IRS approves you.' },
  // Statistics
  'google-tag-manager': { statistics: 'Holds all of your tracking in one place.' },
  'google-analytics': { statistics: 'Counts visitors and what they read.' },
  'google-search-console': { statistics: 'Shows what people search for to find you.' },
  'microsoft-clarity': { statistics: 'Shows where people click and get stuck.' },
  'meta-pixel': { statistics: 'Shows what visitors from Facebook and Instagram do.' },
  // Safety
  'lastpass-organization': { security: 'Saves passwords and shares them safely.' },
  'multi-factor-authentication': { security: 'Adds a sign-in code to every account.' },
  passkeys: { security: 'Signs you in without a password.' },
  // Website
  'github-account': {
    website: 'Opens the door to your website’s files.',
    email: 'Opens the door to your task list.',
  },
  'cloudflare-account': { website: 'Connects your domain to your website.' },
  'cloud-credits': { website: 'Pays for your own software, only when no tool will do.' },
}

/** The other guides in one section, for the links across. */
export function guidesInSection(section: StackSectionId, except: string): string[] {
  return Object.keys(GUIDE_STACK).filter(
    (slug) => slug !== except && GUIDE_STACK[slug][section] !== undefined
  )
}
