# What Meta Muse Built for Free For Charity in Eight Days — On the Free Tier

_Draft case-study source material for freeforcharity.org and ffcadmin.org. Period: December 24–31, 2026. All figures below are verified from live accounts, scheduled queues, merged pull requests, and platform readbacks unless marked as an estimate. Statistics about Free For Charity itself use Clarke Moyer's approved set (data as of December 24, 2026)._

## The headline

Free For Charity — a volunteer-run nonprofit that provides free domains, websites & email for nonprofits (182 charities supported and 116 active charity domains as of December 24, 2026; 206 nonprofits served so far in 2026; more than 100 live charity websites) — put Meta Muse in charge of its social media and a large slice of its marketing operations on December 24, 2026.

In the eight days that followed, Muse restarted a dormant social presence across three platforms, scheduled seven weeks of content, grew the LinkedIn audience by 31 followers using expiring invite credits that would otherwise have been wasted, built a recurring weekly volunteer event series, implemented consent-gated Meta Pixel tracking through Google Tag Manager on two websites, created five retargeting audiences, audited two GA4 properties and separated real public traffic from template/internal traffic, configured donation tracking and donor email automation in Zeffy, and ran a daily operating rhythm of calendar, Gmail, and Outlook summaries — while Clarke approved each consequential step from his phone.

**Cost so far: $0.** This was done entirely on Meta Muse's completely free tier. Clarke shared his referral code (Z0CT8Z, muse.ai/join) and three referrals ultimately earned multiple billions of extra tokens for free — tokens that, as of this writing, have not yet been needed or spent to accomplish any of the work below. The free tier did the work; the referral tokens are still in reserve for the mission.

The single most consequential capability was **Chrome browser control on Clarke's own computer**: Muse working inside Clarke's signed-in Chrome session, where he could watch tabs open, review tags before publishing, and approve sends — reaching admin surfaces (LinkedIn Page invites, X, Google Tag Manager, Cloudflare DNS, Meta Events Manager and Business Settings, Zeffy campaign settings, GA4 explorations) that have no usable API or connector for a small nonprofit.

The second distinguishing capability is **real GitHub work through the GitHub actor/connector, not just browser clicking**: Muse can open branches, push files, create pull requests, read CI, respond to review state, and merge when Clarke approves, under his own GitHub identity with per-write approval cards. Claude and ChatGPT open pull requests for Free For Charity too. What stands out is the price: Clarke has found Muse to be one of the only free agents with both browser control and a GitHub connector. Browser control reaches the admin UIs; the GitHub actor ships the code. Together they let one free-tier agent carry a change from idea → PR → CI → merge → deploy → live verification in the browser, which is how the tracking build below actually happened. All of it on the free tier.

---

## Case study 1: Restarting a dormant social presence in one day

**Before (December 24 audit):** Free For Charity's Facebook Page had 122 followers and no posts in about 180 days. LinkedIn and X were similarly quiet. Four Facebook Pages Clarke manages were audited for followers, action buttons, bios, locations, and reviews settings.

**What Muse did:**

- Audited all four Pages and 17 Groups, then fixed the Free For Charity Page: Donate as the primary button (direct Facebook donations), evergreen bio with the exact tagline "Reduce Costs, Increase Impact" (no period), "websites" not "hosting," correct primary location, reviews turned off, links ordered main site first.
- Researched Penn State AI clubs, centers, and internship courses (IST/CMPSC/COMM/DIGIT/BA 495), including the January 13, 2027 IST 495 enrollment deadline, so recruiting posts could name real pathways without promising academic credit.
- Drafted, designed (distinct 1200×630 graphic per post), and — after Clarke approved each post one by one in posting order — scheduled a 22-post campaign at an aggressive cadence of 3 posts/week (Sun/Tue/Thu 9pm ET): proof, programs, money-saving tips, people, and the ask, including a "Bring Your Agent" series (Claude, Codex, GitHub Copilot, Microsoft Copilot, Gemini, Meta Muse) mapping each AI tool to a volunteer role.
- Published a December 24–29 catch-up sequence (restart announcement pinned/featured, endowment, Candid Platinum 2025 and 2026, volunteer thank-you citing 37 GitHub volunteers and 1,190 merged PRs, IST 495) on Facebook, X, and LinkedIn.
- Applied Clarke's accuracy rules across the whole queue when he supplied an approved statistics set mid-stream: every scheduled caption and two graphics were corrected and re-verified before the 9pm slot, and superseded figures were retired everywhere, not just in the item he caught.

**Result by December 31:** X and LinkedIn queues scheduled through February 14, 2027; Facebook through January 28 with the remaining posts rolling in weekly as Facebook's 29-day scheduling window opens. Next post January 3, 9pm ET. Engagement is still near zero — Muse reported that plainly rather than inflating it — but the presence is alive, consistent, and no longer dependent on Clarke finding caption-writing time. A Threads queue (all 22 posts, ≤500 characters) is drafted and waiting on Instagram @freeforcharity account recovery.

**Vignette — domain authority as a system:** Clarke set one rule — all post traffic goes to freeforcharity.org, never directly to Idealist (the application backend), with clean pretty URLs visible in post text and tracking riding redirects. Muse applied it to every post, every profile link, and every landing page, so social effort compounds into search authority for the charity instead of leaking to a vendor.

## Case study 2: Spending expiring LinkedIn credits before they vanished

**The mechanism:** On December 25, Muse found the Free For Charity LinkedIn Page had 189 followers and 250/250 follower-invite credits expiring January 1, with the monthly maximum dropping to 50 in 2027. Accepted invites return their credit (within up to 72 hours); sent invites do not expire.

**What Muse did:** Built a ranked invite list from Clarke's connections (Penn State/ARL, nonprofit, tech tiers), and — after Clarke reasoned that sending immediately strictly dominates waiting, because returned credits can be respent before expiry — sent all 250 invites on December 26 in Clarke's signed-in Chrome. Returned credits were respent in waves: 14 on December 27, 9 on December 29, and 5 on December 31 before the January refill. Facebook friend invites were completed the same week: 292 invited, 0 left.

**Result:** 278 invites sent total; followers 189 → 220 by January 1 (+31, estimated accepts by follower gain, with the organic caveat stated). A daily 10am tracking check reports followers, credits, and estimated accepts, and never reports an unverified admin credit count as zero.

**Vignette — gratitude first, ask later:** For 15 newest LinkedIn followers, Muse sent thank-you-only direct messages with no call to action, per Clarke's direction, with the volunteer-link follow-up scheduled as a separate touch on January 3. When only 3 personalized connection invitations remained for 12 verified US followers Clarke was not connected to, he delegated the allocation: notes to the three best chances he did not already know from State College, blank requests to the other nine, and the nine handed back as his personal follow-up list. International followers were not directly connected, per his stated boundary.

## Case study 3: A real recurring event, not just announcement posts

**December 30:** Clarke's weekly volunteer meeting — Office Hours for AI-Enabled Volunteers, Wednesdays 7:30pm ET on Microsoft Teams — had not been posted as an event anywhere. He directed that it become an actual recurring event on all three socials, tied together so RSVPs and engagement can be tracked, and asked for a full breakdown of every Facebook Events feature so he could choose what to turn on.

**What Muse did, in Clarke's Chrome the same afternoon:**

- Delivered the feature breakdown with a recommendation per toggle; Clarke chose public, virtual-only with the public Teams link, no office address.
- Iterated the event banner four times to his corrections (large FFC circle logo near the "Free For Charity" name; title reworded so it reads as office hours _for_ AI-enabled volunteers, not a meeting _for_ AIs) and got his approval on v4.
- Created the Facebook recurring series (52 occurrences through December 22, 2027), the LinkedIn event (no recurring option exists, so single events are created weekly), and the X announcement post — all with agenda (10 min backlog, 40 min questions/access/PR reviews, 10 min decisions), volunteer link, cameras-optional and recording-consent notices.
- Set up the weekly operating flow Clarke approved: Wednesday 6:30pm RSVP snapshot, Thursday log-numbers-and-create-next-LinkedIn-event, Monday 9pm X reminder and Facebook discussion update.
- Prepared the Facebook follower invite list (113 people visible of 124 followers, cross-matched against the 37-volunteer roster) and verified the invite picker (500 invites left) without sending — that decision remains Clarke's.

**Result:** First session ran December 30; new volunteers texted to join that evening. The program now has platform assets and a tracking log instead of relying on email invites alone.

## Case study 4: Conversion tracking that finally tells the truth (Pixel + GTM + GA4)

This is the deepest technical build, and most of it happened inside Clarke's Chrome with him watching.

**Before:** No Meta Pixel events in 423 days, no verified domains, GA4 key events unmarked in the working property, and a headline GA4 number (41.7K users) that turned out not to be freeforcharity.org traffic at all.

**What Muse did:**

- Implemented consent-gated tracking in code first (PR #662, merged December 30): office-hours ViewContent and text-to-join Lead with sanitized UTM attribution (facebook/organic/office-hours), text opens counted as intent, not RSVPs.
- Diagnosed a live test that fired zero events: an unset deploy secret produced an empty pixel ID that silently disabled the pixel in production. Root-caused, not guessed.
- At Clarke's direction, moved the pixel into Google Tag Manager on both sites (freeforcharity.org GTM-NJ4DXH9, ffcadmin.org GTM-WMZH965Q) so tags can be changed without code deploys — pausing mid-build to open a tab and walk him through the tags before publishing. Published with ad-storage consent gating: marketing-declined visitors fire no Meta events; consented visitors fire each event once. Verified in GTM Preview for denied, granted, and re-enabled states.
- Verified both domains in Meta Business Settings via Cloudflare DNS TXT records added in Clarke's logged-in Cloudflare session.
- Removed the code-side pixel (PR #680, merged December 31, 1,058 tests passing) so GTM is the only loader, and added SPA virtual-page-view tracking (GTM Version 4).
- Ran conclusive Events Manager tests: found why Test Events showed zero (the test_event_code was not in the payload), added URL passthrough (Version 5), caught and fixed a duplicate PageView on SPA navigation (Version 6). Final state: PageView, ViewContent, and Lead received once each, no duplicates, no diagnostics errors.
- Built five no-spend Meta retargeting audiences (volunteer landing visitors, office-hours intent, donate abandonment, all visitors 180d, engaged 30d), all populating, no campaigns or ad spend.
- Audited GA4 and found the 44,912-user property was the website _template_ tracking its own consumption (localhost = 89% of sessions) co-mingled with live charity sites — which Clarke confirmed is intentional, because the template should track its own consumption and reporting should separate organizations by hostname. Muse built saved explorations instead of destructive filters: "FFC Template Consumption" (42,012 users) vs "FFC Live Charity Sites" (2,861 users, 17 hostnames), and in the real freeforcharity.org property "FFC Public Traffic" (1,788 users, 2,120 sessions, 161 key events, Dec 3–30) vs internal/admin traffic. Conversion events themselves were clean: service_application_start 188, volunteer_apply 38, donate_open 7, essentially all on the public site. Organic Search and AI Assistant (ChatGPT/Claude referrals) are already the top converting channels.

**Still open, stated plainly:** InitiateCheckout has never fired, and the server container is live but empty (no Conversions API). PR #683 (donate thank-you page pushing a purchase event) merged January 1, 2027, and its notes list the Meta Purchase tag in Tag Manager as a follow-up. Zeffy-side setup below is already done.

## Case study 5: Donation infrastructure in Zeffy — and catching a mixed audience

**December 31, in Clarke's logged-in Zeffy session, before it timed out:**

- Enabled GA4 form-visit tracking (G-541Y8JRDLX) and post-donation redirect to https://freeforcharity.org/donate/thank-you/ on all 12 campaigns (10 ongoing, 2 past), verified by reopening other campaigns. Zeffy's built-in GA sends page views and sources only — no conversions or amounts — which is exactly why the redirect to an owned thank-you page matters.
- Turned on the 3-email first-time-donor welcome series (Day 1 thank-you, Day 4 impact, Day 10 monthly sustainer), triggered by a first donation to any campaign — including service buyers, per Clarke's explicit direction.
- Prepared the end-of-year last-chance tax-deductible-gift email — then Clarke asked the question that mattered: make sure none of it goes to charities. Muse inspected the draft's audience before sending and found that an imported contact list mixed individual supporters with charity organization contacts. The audience was removed from the draft, and a clean list was hand-built instead: 13 unambiguous individuals and for-profit service buyers, previewed name by name, no charities. Clarke approved, and the email sent December 31 at 1:31pm ET, 13 of 13 reached.

**Vignette:** The consequential act was not sending the email; it was _not_ sending it to the wrong list, and being able to prove why.

## Case study 6: The daily operating rhythm

From December 25, three standing morning summaries Clarke asked for, read-only: calendar recap ~7am (household-aware — entries may be a family member's shift, practice, or appointment, and Muse learned to verify whose event it is), Gmail summary ~8am (support tickets, domain/invoice alerts, travel, cheer), Outlook summary ~9am (volunteer/charity intake, expirations, Copilot seat requests, Zeffy notices). Proactive items are folded into summaries rather than stacked, and conflicts are flagged with lead time (for example, two schedule overlaps in the week ahead, flagged days early without assuming whose event each one was).

Intake help included Clarke-approved replies sent from Outlook (EduFirst website inquiry answered in full; a request outside FFC's mission kindly pointed to services that could help), a visual review of the volunteer journey rendered and screenshotted page by page (invisible in-body links, cookie-banner overlap, looping next steps — fix PR proposed), and a passport-photo workflow where Muse refused a digital edit that risked rejection and Clarke retook the photo to spec instead.

## Case study 7: Evaluating the agent fleet itself

Clarke manages multiple AI agents and wants visual fleet management, not just messaging. Muse reviewed Agent Comms (GitHub-issue claim board plus dashboard) against AgentMsgr (messaging/approvals), corrected its own first write-up when Clarke pointed out it had skipped the dashboard, and wrote a pilot plan as shared research in the admin repo (PR #150): two-week trusted-core-team pilot, dashboard as read-only observability, not a control plane. When Clarke decided AgentMsgr would no longer be used, Muse removed its every-minute watcher the same day and did not re-pitch it. A standing permission was documented so Muse can create basic branches and PRs in the multi-agent management repo without asking each step, while merges, deletes, secrets, and writes elsewhere still require approval — with the honest caveat that per-write Allow cards still appear.

## Case study 8: GitHub PRs through the GitHub actor, on the free plan

Claude and ChatGPT do GitHub work for Free For Charity too. Muse **does GitHub on its free plan**: authenticated as Clarke through the GitHub connector/actor, with repository selection and per-write approval, it created issues, branches, commits, and pull requests across FreeForCharity repositories, read CI status, and merged on his "merge when safe" instruction.

Verified examples from this period:

- **PR #662** (freeforcharity.org): consent-gated Meta Pixel/GA4 attribution extended to the office-hours page, updated against current main, 11/11 local tests, all 7 CI checks green, merged December 30 and auto-deployed.
- **PR #670**: the /volunteer-office-hours/ landing page itself, linked from /volunteer/ and the onboarding guide, with Playwright tests — merged and live the same day the event series launched. This is shared work, not Muse's alone: Muse worked with Claude and ChatGPT on a few things.
- **PR #680**: removed the code-side pixel so GTM is the only loader, added SPA virtual-page-view tracking, rewrote the conversion-tracking contract doc; 76 test suites / 1,058 tests passing, merged December 31 and deployed.
- **PR #683**: donate thank-you page pushing a purchase event with sanitized value/currency, noindex, CI green — merged January 1, 2027.
- **ClarkeMoyerAdmin PR #150** (Agent Comms pilot plan as shared research) and **PR #152** (documenting Muse's standing branch/PR permission in the multi-agent management repo) — opened without per-step chat approval under the scope Clarke granted, merges still his call.
- Issue architecture: volunteer-flow issues #609–#628 created, then split into one page/issue per role and per Penn State internship course when Clarke corrected the grouping — long-lived assets instead of joined tickets.
- Superseded PRs closed with explanatory comments (#679, ffcadmin #2225) when the GTM decision replaced the code-pixel approach, so the repo history tells the true story.

**Why it matters for the page:** browser control alone makes an agent a good operator of other people's software. GitHub actor access makes it a contributor to _your_ software — with CI, review, and merge discipline — while approval cards keep Clarke in control of every write. Clarke has found that combination to be rare on a free plan, and that is the headline.

## Why Chrome browser control was the unlock

Connectors handled Gmail, Calendar, Facebook Pages, GitHub, and Canva well. But the work that changed outcomes lived in admin UIs with no API: LinkedIn Page invite credits and follower demographics, X scheduling under Google sign-in with two-factor, GTM tag building and Preview, Cloudflare DNS, Meta Events Manager Test Events and audience builder, GA4 explorations, and Zeffy campaign/email settings. Muse did that work inside Clarke's own signed-in Chrome, on his computer, where he could see the tab, ask for a walkthrough mid-build, and approve before anything published or sent. When access was not available — a rejected saved LinkedIn password, an X bot wall in the cloud browser, an expired Outlook sign-in — Muse reported the blocker and what remained unverified, never reporting an unverified number as zero and never starting a password reset on its own.

## What it cost, and what is still in reserve

- **Meta Muse tier: completely free.** No subscription was purchased for any of this work.
- **Referrals:** Clarke shared his code; three referrals earned multiple billions of extra tokens for free. None of those tokens were needed for the work above — they remain available for the mission.
- **Ad spend: $0.** Audiences are built and populating; no campaign has run. Paid features (Meta Verified, X Premium, LinkedIn Premium) were evaluated and deliberately not purchased.
- **Human time:** Clarke's approvals — one post at a time, one decision at a time, mostly from his phone — plus signing in where only he can.

## Honest limitations (for credibility on the page)

- Social engagement is still near zero; the restart is infrastructure and consistency first, audience second. LinkedIn is the early bright spot (+31 followers).
- Instagram @freeforcharity recovery is still pending, so Threads and Instagram fundraising wait.
- Donation completion tracking (Purchase/CAPI) is not finished. The thank-you page change merged January 1, 2027; the Meta Purchase tag and the Conversions API were still open at that point.
- Some admin checks remain unverified when sign-in blocks them; the system is designed to say so.

## Suggested vignette cuts for the two pages

**freeforcharity.org (public, donor/volunteer-facing):** Case studies 1, 2, 3, and 5; the free-tier/referral headline; "gratitude first, ask later"; the mixed-audience catch. Call to action: volunteer page and the Meta Muse referral code.

**ffcadmin.org (operator-facing):** Case studies 4, 6, and 7; Chrome-control admin work; consent-gated GTM pixel pattern; template-consumption GA4 filtering; approval boundaries (what Muse may do alone, what needs a card, what needs Clarke signed in). Include the honest-limitations box — operators trust a page that states what is not done yet.
