import Link from 'next/link'

/**
 * GitHubAccess says how a reader gets access before their AI agent can send a
 * change. It is shared by every setup guide so the answer stays the same:
 * everyone joins the FreeForCharity GitHub organization first, because access is
 * given by group and GitHub only lets members into a group.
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
      <p>
        Everyone who works on our sites joins our GitHub organization first, site owners and
        volunteers alike. We give access by group, and GitHub only lets members into a group. It
        costs nothing.
      </p>
      <ol className="list-decimal pl-5 space-y-2">
        <li>
          <strong>Ask us to invite you.</strong> Text your GitHub username to Clarke at{' '}
          <a href="sms:520-222-8104" className={link}>
            (520)&nbsp;222-8104
          </a>
          . Site owners, add your charity&apos;s name. If your username was on your application, you
          can skip this.
        </li>
        <li>
          <strong>Accept the invitation.</strong> GitHub emails it to you, and it lasts 7 days. Sign
          in to GitHub as that username before you open it. If you see a 404 page, you are signed
          out or in another account. The{' '}
          <Link href="/site-owner/accept-invitation#organization" className={link}>
            invitation walkthrough
          </Link>{' '}
          shows every click.
        </li>
        <li>
          <strong>Your own charity&apos;s site:</strong> accept the second invitation too. It is for
          your website&apos;s repository, and your agent can work there once you have. If none
          comes, open your repository&apos;s address. If you see its files and can edit them, you
          already have access.
        </li>
        <li>
          <strong>Any other site, as a volunteer:</strong> joining doesn&apos;t let you change every
          site. Until we add you to a group for a site, your agent works in your own copy of it,
          called a fork, and sends the change back as a pull request. Read{' '}
          <Link href="/bring-your-own-agent" className={link}>
            Bring Your Own Agent
          </Link>{' '}
          first, then follow{' '}
          <a href={FORK_STEPS} target="_blank" rel="noopener noreferrer" className={link}>
            the fork steps
          </a>
          .
        </li>
      </ol>
      <p>
        An agent that runs in the cloud, not on your computer, also needs its company&apos;s GitHub
        app on the repository. On your own fork, you can install it. On your charity&apos;s
        repository only we can, so if your agent can read the site but can&apos;t send a change,
        text Clarke.
      </p>
    </div>
  )
}
