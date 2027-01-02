import Link from 'next/link'

/**
 * GitHubAccess says what access a reader needs before their AI agent can send a
 * change. It is shared by every setup guide so the answer stays the same:
 * nobody has to join the FreeForCharity GitHub organization. Site owners are
 * invited to their own charity's repository, and volunteers work from a fork.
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
        You don&apos;t need to join our GitHub organization. What you need depends on whose site you
        are changing:
      </p>
      <ul className="list-disc pl-5 space-y-2">
        <li>
          <strong>Your own charity&apos;s site:</strong> we invite you to your charity&apos;s
          repository, and only that one.{' '}
          <Link href="/site-owner/accept-invitation" className={link}>
            Accept the invitation
          </Link>{' '}
          and your agent can work there.
        </li>
        <li>
          <strong>Any other site, as a volunteer:</strong> you need no invitation. Your agent works
          in your own copy of the repository, called a fork, and sends the change back as a pull
          request. Read{' '}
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
        An agent that runs in the cloud, not on your computer, also needs its company&apos;s GitHub
        app on the repository. On your own fork, you can install it. On your charity&apos;s
        repository only we can, so if your agent can read the site but can&apos;t send a change,
        text Clarke at{' '}
        <a href="tel:+15202228104" className={link}>
          (520)&nbsp;222-8104
        </a>
        .
      </p>
    </div>
  )
}
