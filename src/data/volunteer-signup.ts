/**
 * The one volunteer sign-up action, shared with freeforcharity.org
 * (src/data/charity-terms.ts there): FFC's volunteer form on Zeffy, in place
 * of texting. A coordinator then follows up.
 */
export const VOLUNTEER_FORM_URL =
  'https://www.zeffy.com/en-US/ticketing/volunteer-with-free-for-charity'

/** Texting FFC is for questions, not for signing up. */
export const FFC_SMS_HREF = 'sms:+15202228104'
export const FFC_SMS_DISPLAY = '(520) 222-8104'

export const VOLUNTEER_NEXT_STEP =
  'Set up GitHub and your AI assistant first, because the form asks for both. Once you sign up, a volunteer coordinator contacts you and sends your first-two-weeks onboarding guide.'

/**
 * A new volunteer's first GitHub group (Clarke, 2027-01-02). The group isn't set
 * up yet (FFC-Cloudflare-Automation issue #2190), so promise no access here.
 */
export const FIRST_GROUP_SENTENCE =
  'We plan to start new volunteers in a group for charity websites that aren’t live yet. Until we tell you that you are in a group, work in your own copy of a site.'

/**
 * The secondary sign-up path: an Idealist application, shown after the volunteer form.
 * Specific postings where they exist, otherwise FFC's general board.
 */
export const IDEALIST_BOARD =
  'https://www.idealist.org/en/nonprofit/356bfc8e2ae64f83beea4a4e677e99d7-free-for-charity-state-college#opportunities'
export const IDEALIST_POSTINGS: Record<string, string> = {
  'web-developer':
    'https://www.idealist.org/en/volunteer-opportunity/c3d5f8b143224d4dbe7074d138a63370-charity-web-developer-state-college-pa-free-for-charity-state-college',
}
export const idealistUrlFor = (roleSlug: string) => IDEALIST_POSTINGS[roleSlug] ?? IDEALIST_BOARD

/** First-steps links that live on freeforcharity.org. */
export const VOLUNTEER_FIRST_STEPS = [
  {
    label: 'Take the volunteer quiz',
    description: 'Find the role that fits your skills and time.',
    href: 'https://freeforcharity.org/volunteer-quiz/',
  },
  {
    label: 'Read the onboarding guide',
    description: 'What your first two weeks look like.',
    href: 'https://freeforcharity.org/volunteer-onboarding-guide/',
  },
  {
    label: 'Report your hours',
    description: 'A short monthly form. Many employers match volunteer hours.',
    href: 'https://forms.office.com/Pages/ResponsePage.aspx?id=8kvGgFv6XEKaWh_PKC0ydFO8HkC0Ry1PnJZ3Shf5W_RURFdEVVpCVzM1RFhKN1hSRFJFVUY3NjAyOC4u',
  },
] as const
