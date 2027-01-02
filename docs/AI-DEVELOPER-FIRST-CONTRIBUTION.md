# AI-assisted developer first contribution

**Wednesday office-hours track:** use your own AI coding assistant and complete a real, tested pull request. [Public developer pathway](https://ffcadmin.org/training/web-developer/), [environment setup](https://ffcadmin.org/developer-environment-setup/), [contributor ladder](https://ffcadmin.org/contributor-ladder/).

## Required and optional

| Milestone                                                                                                                                          | Required before                                                        |
| -------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Account security (own GitHub/AI identity, MFA, password manager, no shared secrets, no confidential data in agent prompts)                         | Training-repository write access                                       |
| AI fundamentals (describe the scope, verify an agent's work, read the diff, ask for help rather than invent results)                               | First issue claim and PR                                               |
| GitHub workflow (claim, branch, test, link issue, request owner/maintainer review); Planner tracks human progress, not duplicate engineering tasks | First PR                                                               |
| Mentor validation of a successful, reviewed contribution                                                                                           | Requesting additional repository access or scheduled-agent eligibility |

Finish role-specific site build, content, publishing, security and trust, and basic DNS/governance modules as relevant to authorized assignments. Microsoft 365 administration, AB-900 and MS-700 certification, advanced analytics, and Office application training are not first-PR prerequisites; follow the public role track for later responsibilities. Secure file sharing and Teams collaboration become required if the volunteer handles those resources. Prior practical proficiency can be demonstrated to a mentor rather than repeating material.

## Starter repository

[Make A Calendar Invite](https://github.com/FreeForCharity/FFC-EX-makeacalendarinvite.org) is a real live-site training project, not permission to make unreviewed production changes. [Open starter issues](https://github.com/FreeForCharity/FFC-EX-makeacalendarinvite.org/issues?q=is%3Aopen+is%3Aissue+label%3A%22good+first+issue%22) are intentionally small, complete tasks. The approved exception to fork-first contribution is scoped same-repository Write on this training repository **only after** a maintainer verifies identity, approves individual access, and confirms the repository's protective controls. This is not organization-wide write access or promotion to a Contributor Ladder role. The exception's access gates have not yet been verified; do not assume access has been granted. Outside the verified exception, use a fork for eligible public-repository tasks where permitted, or work locally with a mentor if the contribution path remains unclear.

For verified volunteers after the repository safeguards pass, the planned access route is a Free For Charity GitHub organization invitation and assignment to a dedicated volunteer training team, scoped to this repository. Existing members can be assigned to the team without a new organization invitation. Where an organization membership is not appropriate, a maintainer can instead approve an individual outside-collaborator invitation to this repository. Outside collaborators cannot join GitHub teams unless they first accept organization membership. Accept the relevant invitation with your own GitHub account; a mentor must verify access before work begins. These are the approved access paths, not a claim that the training team or access controls are already live.

The mentor must confirm required independent approvals from authorized maintainers, existing CI/merge queue, production deployment isolation, and workflow/secret safety before issuing access. A successful admin test does not prove a volunteer's permission boundary; verify with an approved test volunteer identity. If that check has not passed, work locally and review the diff together; do not grant access yet. Avoid privileged workflows, configuration, deployment, DNS, secrets and personal information. No training merges until production deployment readiness is established.

## First 30–60 minutes

1. Open the role page and [contribution guidance](https://freeforcharity.org/contribute/). Sign up at [freeforcharity.org/volunteer](https://freeforcharity.org/volunteer/); the form asks for your GitHub username and AI assistant. Join the office hours with your GitHub username and preferred AI tool.
2. Mentor confirms the security/access checklist. Use a same-repository branch only after the training exception is verified and the volunteer's individual access is approved and confirmed. Otherwise use a permitted fork for an eligible task or work locally with the mentor.
3. Choose one unclaimed issue; confirm no existing assignment, agent claim, or open PR. Record the claim according to the repository's instructions.
4. Read README.md, AGENTS.md and related code. Create a new feature branch from current main using the approved same-repository or permitted fork path. Ask the agent to restate the acceptance criteria and test plan. Keep changes small, with no unrelated edits.
5. Follow the repository's documented Node/pnpm versions and install, lint, test and build steps. Use local previews where relevant. Inspect the diff and check it against the acceptance criteria. If a test fails, report it truthfully. Never fabricate evidence.
6. When access and contribution path permit, open a PR from the branch to main using your own GitHub identity. Link the issue, list the changes, actual tests and outcomes, and risks or known limitations. Request review from a trusted organization/repository owner or maintainer.
7. Respond to review feedback and let the authorized maintainer manage merging. Do not request auto-merge or deployment. Ask for help in the volunteer Getting Started channel rather than exposing private information in public issues.

## Example agent instruction

> Read README.md and AGENTS.md in this repository. Work only on the unclaimed starter issue I provide. Confirm scope and existing PRs first; propose a plan and tests. Create a separate feature branch; implement the smallest complete change, run the appropriate documented checks, and show me the diff and actual results. Never change workflow, secret, production, DNS or access settings. Do not merge or deploy. Prepare a PR linking the issue for owner/maintainer review. If access or acceptance criteria are unclear, stop and ask.

## Mentor completion

- Verify unique volunteer identity and MFA, and confirm the permitted contribution path. Confirm scoped repository access only for the verified training exception (no passwords or tokens collected).
- Check the PR is under their own GitHub identity, meets the scope, has actual checks, and received independent trusted review.
- Log the PR link, learning demonstration and milestone in the volunteer's human training record. No personal details in public issues. Recognize the contribution even if the merge is awaiting review.
- Discuss the next task and review cadence. Separately approve access to additional repositories under the contributor ladder.

## Recurring maintenance lane

The training project already runs weekly Dependabot updates (npm and GitHub Actions), production dependency audits, security.txt expiry checks, Scorecard, and footer drift validation. Volunteers can own a dated maintenance issue from the starter queue and take an existing, unclaimed Dependabot PR through release-note review, testing, conflict resolution, compatible code or lockfile fixes, and evidence-backed handoff. Reuse the existing PR when possible; otherwise link it from a focused corrective PR rather than duplicating an upgrade. They can also correct routine non-sensitive security.txt and public attribution/management/policy-link defects and submit tested PRs. A maintainer independently approves and completes the merge. Volunteers must not change privileged workflows, dismiss alerts, suppress checks, or expose private security findings. Escalate such work privately. Renew the issue after the prior review closes or expires; avoid competing weekly claims.

## Scheduled agents (after first successful review)

Optional opt-in: schedule the volunteer's own agent during the last five hours before their allowance reset, if their provider supports scheduling and included usage. Set a hard time/usage limit, zero paid overage and an immediate stop mechanism. Claim one approved issue at a time, avoid conflicts and stop if none are available, scope changes or a permission block occurs. Open focused PRs with evidence; never share credentials, bypass checks, merge or deploy. The owner/maintainer review queue is the controlling limit; don't create more PRs than the team can review. Verify provider quota/scheduling details rather than assuming reset timing.
