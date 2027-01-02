import Link from 'next/link'
import { TicketOrEmail } from '@/components/SupportOrder'

/**
 * GitHubAccess says how a reader gets access before their AI agent can send a
 * change. Every setup guide serves two kinds of reader, so it shows both paths:
 * someone who only manages their own charity's site is added to that repository
 * by name, and a volunteer joins the FreeForCharity GitHub organization, because
 * volunteers get access by group and GitHub only lets members into a group.
 */
const ACCENTS = {
  emerald: 'text-emerald-700 hover:text-emerald-900',
  blue: 'text-blue-700 hover:text-blue-900',
  amber: 'text-amber-700 hover:text-amber-900',
  slate: 'text-slate-700 hover:text-slate-900',
} as const

const FORK_STEPS =
  'https://github.com/FreeForCharity/FFC-IN-Bring-Your-Own-Agent/blob/main/WORKING-WITHOUT-ACCESS.md'

interface GitHubAccessProps {
  /** Link color, matching the guide (see PromptBox). */
  accent?: keyof typeof ACCENTS
}

export default function GitHubAccess({ accent = 'blue' }: GitHubAccessProps) {
  const link = `underline ${ACCENTS[accent]}`
  return (
    <div className="text-sm text-gray-700 space-y-3">
      <p>There are two paths. Follow the one that fits you.</p>
      <ul className="list-disc pl-5 space-y-3">
        <li>
          <strong>You manage only your own charity&apos;s site.</strong> You don&apos;t need to join
          anything. We add you to your website&apos;s repository, and GitHub emails you one
          invitation to{' '}
          <Link href="/site-owner/accept-invitation#repository" className={link}>
            accept
          </Link>
          . After that, your agent can work there.
        </li>
        <li>
          <strong>You volunteer with us, even if you also manage a site.</strong> Every volunteer
          joins our GitHub organization, even if you never edit a website, because our shared task
          list is there. We also give volunteers access by group, and GitHub only lets members into
          a group. GitHub emails you an{' '}
          <Link href="/site-owner/accept-invitation#organization" className={link}>
            invitation to join
          </Link>
          . Joining doesn&apos;t let you change every site. Until we add you to a group for a site,
          your agent works in your own copy of it, called a fork, and sends the change back as a
          pull request. Make that copy once, before you connect your agent: open{' '}
          <a
            href="https://github.com/FreeForCharity/FFC-EX-makeacalendarinvite.org"
            target="_blank"
            rel="noopener noreferrer"
            className={link}
          >
            our practice site on GitHub
          </a>
          , press <strong>Fork</strong>, then <strong>Create fork</strong>. Read{' '}
          <Link href="/bring-your-own-agent" className={link}>
            Bring Your Own Agent
          </Link>{' '}
          first, then follow{' '}
          <a href={FORK_STEPS} target="_blank" rel="noopener noreferrer" className={link}>
            the fork steps
          </a>
          .
        </li>
      </ul>
      <p>
        <strong>No invitation yet?</strong> Text your GitHub username to Clarke at{' '}
        <a href="sms:520-222-8104" className={link}>
          (520)&nbsp;222-8104
        </a>
        , and say which path is yours. An invitation lasts 7 days. Sign in to GitHub as that
        username before you open it. If you see a 404 page, you are signed out or in another
        account.
      </p>
      <p>
        An agent that runs in the cloud, not on your computer, also needs its company&apos;s GitHub
        app on the repository. On your own fork, you can install it. On your charity&apos;s
        repository only we can, so if your agent can read the site but can&apos;t send a change,{' '}
        <TicketOrEmail />.
      </p>
    </div>
  )
}
