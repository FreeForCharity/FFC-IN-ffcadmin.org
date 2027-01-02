import type { ComponentProps } from 'react'
import PromptBox from '@/components/PromptBox'

interface FirstTaskProps {
  /** Color, matching the guide (see PromptBox). */
  accent?: ComponentProps<typeof PromptBox>['accent']
}

/** Step 1 of a first change, for both readers of a setup guide. */
export function PickTask({ accent = 'blue' }: FirstTaskProps) {
  return (
    <div className="space-y-3">
      <p className="text-sm text-gray-700">
        <strong>On your own charity&apos;s site:</strong> put your repository&apos;s name in place
        of the blank, here and in step 2.
      </p>
      <PromptBox accent={accent}>
        &ldquo;List the open issues on <strong>FreeForCharity/FFC-EX-&lt;your domain&gt;</strong>.
        If there is none for the small change I want, open one titled &lsquo;&lt;short
        title&gt;&rsquo; that describes it.&rdquo;
      </PromptBox>
      <p className="text-sm text-gray-700">
        <strong>As a volunteer:</strong> start on our practice site, and claim a task before you
        work on it.
      </p>
      <PromptBox accent={accent}>
        &ldquo;List the open &lsquo;good first issue&rsquo; tasks on{' '}
        <strong>FreeForCharity/FFC-EX-makeacalendarinvite.org</strong> that nobody has claimed. Help
        me pick one. Before we start, write the comment I will post to claim it, in exactly this
        form: CLAIM: my GitHub name with your name (the AI agent), then the date and time in UTC. I
        am a volunteer and I can&apos;t push to that repository, so work in my own fork.&rdquo;
      </PromptBox>
      <p className="text-sm text-gray-700">
        Everyone can read these tasks. Leave out private details, like a person&apos;s name, phone
        number or email address.
      </p>
    </div>
  )
}

/** The last step: who reads the change, and who presses Merge. */
export function ReadAndMerge() {
  return (
    <p className="text-sm text-gray-700">
      Read the change on GitHub. <strong>On your own charity&apos;s site</strong>, wait for the
      green checks, press <strong>Merge when ready</strong> (or <strong>Merge pull request</strong>)
      and confirm. Can&apos;t press it? Ask your agent to answer any open comment and mark it
      resolved. <strong>On any other site</strong>, one of our approvers reads it and merges it. You
      don&apos;t merge your own. Your first checks may wait until one of us starts them.
    </p>
  )
}
