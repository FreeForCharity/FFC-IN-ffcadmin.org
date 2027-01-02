/**
 * The one volunteer sign-up action, shared with freeforcharity.org
 * (src/data/charity-terms.ts there): text FFC, then a coordinator follows up.
 */
export const FFC_SMS_HREF = 'sms:+15202228104'
export const FFC_SMS_DISPLAY = '(520) 222-8104'

export const VOLUNTEER_NEXT_STEP =
  'Text your name and the role you want. A volunteer coordinator texts back, usually within 3 days, and sends your first-two-weeks onboarding guide.'

/**
 * The secondary sign-up path: an Idealist application, shown after Text FFC.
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
