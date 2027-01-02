/**
 * What each Contributor Ladder step lets someone do, who approves changes, and
 * which internship courses feed into the ladder.
 *
 * Shared by /contributor-ladder and /bring-your-own-agent so the two pages can't
 * drift apart. `role` must match the badge tiers in `recognition.ts`, which map
 * 1:1 to GitHub access roles (#336); a unit test checks that.
 */
import type { GitHubRole } from './recognition'

export interface LadderEntry {
  /** Short badge on the step, for people who join the ladder here. */
  label: string
  href: string
}

export interface LadderStep {
  id: number
  title: string
  /** GitHub access that comes with the step, once the board or a maintainer confirms it. */
  role: GitHubRole
  access: string
  entry?: LadderEntry
}

/** Separate first-contribution pilot; never an automatic ladder permission. */
export const CALENDAR_TRAINING_ACCESS =
  'Verified trainees may use a feature branch in the Make A Calendar Invite repository only after an authorized maintainer verifies repository-scoped Write access, protected branches, independent required approvals, workflow and secret isolation, and a non-maintainer permission test. These access gates are not yet verified. Until then, practice locally with a mentor or use a permitted fork for an eligible public task; do not push to the training repository. Training merges also require the access gates and deployment readiness to be verified. Outside this exception, use forks for eligible public volunteer tasks.'

export const LADDER_STEPS: LadderStep[] = [
  {
    id: 1,
    title: 'Contributor',
    role: 'none',
    access:
      'Join our GitHub organization, because volunteers get access by group. Then use a fork for eligible public tasks outside the separately gated calendar training path. A person at Free For Charity decides what goes in.',
    entry: { label: 'Bring your own agent starts here', href: '/bring-your-own-agent' },
  },
  {
    id: 2,
    title: 'Unpaid Intern',
    role: 'triage',
    access: 'Label, assign and close tasks, and ask others to review changes.',
    entry: {
      label: 'Proposed course internship entry',
      href: '/contributor-ladder#internship-courses',
    },
  },
  {
    id: 3,
    title: 'Paid Intern',
    role: 'write',
    access: 'Work inside the repositories you are trusted with, and merge changes once approved.',
  },
  {
    id: 4,
    title: 'Mentor',
    role: 'maintain',
    access: 'Look after whole repositories and guide the people working in them.',
  },
  {
    id: 5,
    title: 'Maintainer',
    role: 'admin',
    access: 'Full administrative access, certified by the board.',
  },
]

export function ladderStep(title: string): LadderStep | undefined {
  return LADDER_STEPS.find((step) => step.title === title)
}

/** Penn State internship pages on freeforcharity.org. The college decides on credit. */
export const INTERNSHIP_COURSES = [
  { course: 'IST 495', href: 'https://freeforcharity.org/internships/penn-state-ist-495/' },
  { course: 'CMPSC 495', href: 'https://freeforcharity.org/internships/penn-state-cmpsc-495/' },
  { course: 'COMM 495', href: 'https://freeforcharity.org/internships/penn-state-comm-495/' },
  { course: 'DIGIT 495', href: 'https://freeforcharity.org/internships/penn-state-digit-495/' },
  { course: 'BA 495A', href: 'https://freeforcharity.org/internships/penn-state-ba-495a/' },
]
