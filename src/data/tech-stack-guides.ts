import {
  MONDAY_PRO,
  BOLDSIGN_GROWTH,
  MICROSOFT_BUSINESS_BASIC,
  MICROSOFT_BUSINESS_STANDARD,
} from './license-prices'
import type { SetupGuide } from './setup-guides'
import { FIRST_TIME, PUBLISH } from './website-tool-guides'

/**
 * Guides for the picks on freeforcharity.org/techstack that had none. They are
 * spread into SETUP_GUIDES, so each one gets its /guides/<slug>/ page, its card
 * and its search entry.
 *
 * Each price, limit and step was read on the company’s own website on January 2,
 * 2027, and `checked` says so on the page. When you check one again, change the
 * text and the date together. Lead with our pick: another tool needs a talk with
 * us first, so don’t add steps for one here.
 */
const READ_ON = 'January 2, 2027'

export const TECH_STACK_GUIDES: SetupGuide[] = [
  {
    slug: 'microsoft-for-nonprofits',
    track: 'organizational',
    title: 'Join Microsoft for Nonprofits',
    shortTitle: 'Microsoft for Nonprofits',
    category: 'Tools',
    icon: '🪟',
    gradient: 'from-sky-600 to-blue-800',
    description:
      'One free application opens Microsoft’s offers for charities: email and files, forms, bookings, meetings and $2,000 a year in cloud credits.',
    keywords:
      'Microsoft for Nonprofits application, free Microsoft 365 nonprofit, Azure nonprofit credits, Goodstack verification, Free For Charity Microsoft',
    audience: 'Charities the IRS has recognized as a 501(c)(3)',
    estMinutes: 30,
    plusWaiting: true,
    intro: [
      'Microsoft and Google are equal picks for email, files, forms and meetings. Choose one for the whole charity. This is the Microsoft side, and [Google for Nonprofits](/guides/google-for-nonprofits) is the other.',
      '**What it costs:** joining is free, and so is **Microsoft 365 Business Basic**, for paid staff and unpaid leaders such as your board, up to 300 people. It brings email at your own domain, Teams, Word and Excel on the web, 1 TB of files for each person, Forms, Bookings and Planner. You can also claim **$2,000 a year in Azure credits**.',
      '**What costs extra:** Microsoft 365 Business Standard is $3.50 a person each month, paid yearly. It adds the desktop apps and the Clipchamp video editor. We recommend [two paid seats](/guides/microsoft-365-organization), for your main contact and a backup with the same rights.',
    ],
    prices: [MICROSOFT_BUSINESS_STANDARD, MICROSOFT_BUSINESS_BASIC],
    principle: {
      title: 'Someone at your charity has to apply',
      body: 'Microsoft lets only an employee or a key volunteer of the charity register, so we can’t send it in for you. We can sit with you while you do it.',
    },
    haveReady: [
      'Your legal name, address and **EIN**, exactly as the IRS has them.',
      'Your live website, at your own domain.',
      'An ordinary phone number. Microsoft doesn’t accept internet or call-forwarding numbers, such as Google Voice.',
      'The name and email of the person who applies.',
    ],
    browserHelp: { site: 'nonprofit.microsoft.com', task: 'apply for our charity' },
    steps: [
      {
        title: 'Apply on the Nonprofit Hub',
        body: [
          'Go to [nonprofit.microsoft.com](https://nonprofit.microsoft.com/) and choose **Apply**. Enter your details, then the 6-digit code it emails you.',
          'If you already use Microsoft 365, choose **Sign in to your Nonprofit Hub** instead. Never make a second account for the same charity.',
        ],
        tip: 'The form also creates your charity’s Microsoft administrator sign-in. Save it in your password manager right away.',
      },
      {
        title: 'Watch your email while they check',
        body: [
          'Microsoft’s partner **Goodstack** checks your status. Allow 3 to 7 business days, and longer if it asks for papers.',
        ],
      },
      {
        title: 'Claim each offer',
        body: [
          'Approval turns nothing on. In the Nonprofit Hub, claim **Microsoft 365 Business Basic**. The button says **Buy Now**, even though it is free. Ignore the “Nonprofit Portal” trial you may see. It has no email or apps in it.',
          'Then [add your domain and your people](/guides/microsoft-365-organization). Send us the domain records it shows you, and we’ll add them.',
          'Don’t turn on the Azure credits unless we’ve agreed that you need them. They ask for a card and can charge it later. An offer you don’t use may lapse after 90 days, and most charities lose nothing by that. See [cloud credits](/guides/cloud-credits).',
        ],
      },
      {
        title: 'Put the yearly check on your calendar',
        body: [
          'The free licenses may not renew by themselves. Once a year, open the Nonprofit Hub, choose **Account**, then **Eligibility**, and confirm your charity again.',
          'Remove licenses nobody uses. Microsoft wants at least 85% of the free ones in use.',
        ],
      },
    ],
    phaseNote:
      'Needs IRS 501(c)(3) recognition. Schools, fraternal groups, political groups and trade associations can’t join.',
    faqs: [
      {
        q: 'Who can have a free mailbox?',
        a: 'Paid staff and unpaid leaders, such as your board. Other volunteers can join as guests without a mailbox, or need a paid plan. If many volunteers need mailboxes, choose Google, where they are free.',
      },
      {
        q: 'Do we go through TechSoup for this?',
        a: 'No. Microsoft stopped using TechSoup for this check. You still need TechSoup for QuickBooks.',
      },
    ],
    checked: {
      on: READ_ON,
      where: 'Microsoft’s own website',
      note: 'We use Microsoft’s nonprofit offers ourselves.',
    },
    related: ['microsoft-365-organization', 'goodstack', 'google-for-nonprofits', 'cloud-credits'],
  },
  {
    slug: 'google-meet',
    track: 'organizational',
    title: 'Meet online with Google Meet',
    shortTitle: 'Google Meet',
    category: 'Email & Workspace',
    icon: '🎥',
    gradient: 'from-green-600 to-teal-700',
    description:
      'Hold board meetings and calls with the meeting tool that comes with Google’s free nonprofit plan. Guests need no account.',
    keywords:
      'Google Meet nonprofit, free video meetings charity, board meeting online, Google Workspace for Nonprofits Meet, Free For Charity meetings',
    audience: 'Charities whose email is with Google',
    estMinutes: 10,
    intro: [
      'Use the meeting tool that comes with your email: Google Meet with Google, or [Microsoft Teams](/guides/microsoft-teams-organization) with Microsoft. They are equal picks.',
      '**What it costs:** nothing extra. It is part of **Google Workspace for Nonprofits**, for up to 150 people in a meeting. If the IRS hasn’t approved you yet, a free Google account works too, but a meeting of three or more stops at 60 minutes.',
    ],
    principle: {
      title: 'Take notes, even if you record',
      body: 'The free plan can’t record. The [two paid seats we recommend](/guides/google-workspace-organization) can, when one of those people starts the meeting. Either way, ask one person to write the minutes, and save them in your charity’s Google Drive.',
    },
    haveReady: [
      'Your charity’s Google account.',
      'The email addresses of the people you want to invite.',
    ],
    steps: [
      {
        title: 'Put the meeting on the calendar',
        body: [
          'Open Google Calendar with your charity account, choose **Create**, then **Event**. Add the date and your guests.',
          'Choose **Add Google Meet video conferencing**, then **Save** and **Send**. Everyone gets the link by email.',
        ],
      },
      {
        title: 'Or start one now',
        body: [
          'Go to [meet.google.com](https://meet.google.com/), choose **New Meeting**, then **Start an instant meeting**. Copy the link and send it.',
        ],
      },
      {
        title: 'Let your guests in',
        body: [
          'People with no Google account open the link, type their name and press **Ask to join**. You let each one in, so watch for them in the first few minutes.',
        ],
        tip: 'Before your first board meeting, try it with one person on a phone.',
      },
    ],
    faqs: [
      {
        q: 'Can someone join by ordinary phone?',
        a: 'Google says meetings made with a Workspace account can have a US phone number and PIN. Your administrator may have to turn it on. A free Google account can’t offer it.',
      },
      {
        q: 'We need to record. What then?',
        a: 'Recording comes with Google’s Business Standard plan. We recommend [that plan for your main contact and a backup](/guides/google-workspace-organization), at $4.20 a person each month. Either one can start the meeting and record it. Everyone else stays on the free plan.',
      },
    ],
    checked: { on: READ_ON, where: 'Google’s own help pages', tried: false },
    related: [
      'google-workspace-organization',
      'microsoft-teams-organization',
      'google-calendar',
      'appointments',
    ],
  },
  {
    slug: 'tawk-to',
    track: 'organizational',
    title: 'Add live chat to your website with Tawk.to',
    shortTitle: 'Website chat',
    category: 'Website Tools',
    icon: '💬',
    gradient: 'from-emerald-600 to-green-800',
    description:
      'Let visitors chat with a person at your charity, from your website to your phone. Free, and only worth it if someone will answer.',
    keywords:
      'Tawk.to nonprofit, free live chat charity website, website chat widget, chat hours, Free For Charity chat',
    audience: 'Charities with someone who can answer',
    estMinutes: 30,
    intro: [
      'Visitors type a question on your website, and you answer from your computer or phone. Add it **only if someone will answer**. If not, an [email form](/guides/email-form) and a phone number serve people better.',
      '**What it costs:** nothing, for any number of people and chats, and no card. It shows a small “Powered by tawk.to” line.',
    ],
    principle: {
      title: 'Never look open when nobody is there',
      body: 'A new chat box shows you as online all day and all night, even with nobody signed in. Two settings in step 2 fix that, so don’t skip them.',
    },
    haveReady: [
      'A computer, because these screens are hard to use on a phone.',
      'One or two people who will answer, and the hours they can do it.',
      'An email address at your charity for messages left after hours.',
    ],
    browserHelp: { site: 'tawk.to', task: 'set up chat for our website' },
    steps: [
      {
        title: 'Open the account',
        body: [
          'Go to [tawk.to](https://www.tawk.to/), choose **Get started**, and sign up with your charity’s email address. Confirm it from the email they send. It then asks for a property, which is its word for your website. Give your charity’s name and web address.',
        ],
      },
      {
        title: 'Set your hours and turn off “always online”',
        body: [
          'Open **Administration**, then **Chat Widget**, which is its word for the chat box. Under **Scheduler**, choose **Edit Schedule**, turn on **Enabled**, pick your time zone and hours, and save.',
          'Under **Widget Behavior**, turn on **Widget offline when all Agent(s) offline**. Turn on **Disable file upload** there too, unless you want files from strangers.',
          'People can then leave a message when you’re closed. Under **Administration**, **Settings**, **Mail Notifications**, turn on **Offline Form** and **Missed Chat**, and choose who gets them.',
        ],
      },
      {
        title: 'Invite the people who will answer',
        body: [
          'Under **Administration**, choose **Property Members**, then **Invite Member**. Change the role to **Agent**, because it starts as Admin.',
          'Ask each person to install the free phone app. They show as online until they sign out or go invisible.',
        ],
      },
      {
        title: 'Ask your AI assistant to add it',
        body: [
          'Copy your code from **Administration**, **Chat Widget**, **Widget Code**, and paste it into this.',
          FIRST_TIME,
          PUBLISH,
        ],
        prompt:
          'In FreeForCharity/FFC-EX-OUR WEBSITE ADDRESS on GitHub, add our Tawk.to chat to every page. If the website already has a place for a Tawk.to ID, use that. Load it only after a visitor accepts cookies, and name Tawk.to in our privacy and cookie policies. Here is the code: WIDGET CODE. Put it in a pull request and test it. Show me what changed and how it looks. When I say yes, merge it, then check the live page.',
      },
      {
        title: 'Test it both ways',
        body: [
          'During your chat hours, open your website in a private window and **accept the cookies**, because the chat appears only after that. Chat with yourself. Then sign everyone out and look again. It should take a message, not offer a chat.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Should we turn on its AI helper?',
        a: 'Talk to us first. While it is on, the chat looks open during your hours even when nobody is there. The free plan covers only about 33 AI replies a month.',
      },
      {
        q: 'Can we use it for health or other private details?',
        a: 'No. We found nothing from Tawk.to about the US health privacy law (HIPAA). If someone starts to share private details, move to a phone call.',
      },
      {
        q: 'What if someone is in danger?',
        a: 'Put the number to call, such as 911, 988 or your own line, on the page itself. Don’t rely on a chat for that.',
      },
    ],
    checked: {
      on: READ_ON,
      where: 'Tawk.to’s own help pages',
      note: 'We use Tawk.to on our own website.',
    },
    related: ['email-form', 'google-forms', 'microsoft-forms', 'claude'],
  },
  {
    slug: 'sign-documents',
    track: 'organizational',
    title: 'Get documents signed online',
    shortTitle: 'Signing documents',
    category: 'Tools',
    icon: '✍️',
    gradient: 'from-indigo-600 to-violet-800',
    description:
      'Send agreements, waivers and board papers for signature, with Google’s own signing if your email is with Google, or BoldSign’s free nonprofit plan if it is with Microsoft.',
    keywords:
      'BoldSign nonprofit, free e-signature charity, Google Workspace eSignature nonprofit, sign documents online, Free For Charity signing',
    audience: 'Charities that need other people’s signatures',
    estMinutes: 25,
    intro: [
      'You send the paper by email, people sign it on a phone or computer, and everyone gets a copy. Which tool you use depends on who runs your email.',
      '**Email with Google?** Use Google’s own signing. **What it costs:** it comes with [the two paid seats we recommend](/guides/google-workspace-organization), $4.20 a person each month, and there is nothing more to pay.',
      '**Email with Microsoft?** Use **BoldSign**. **What it costs:** it is free at a verified nonprofit for one person sending up to 50 documents a month. You need a card to turn that plan on, and it is charged only if you add a second sender, at $60 a year. No Microsoft nonprofit plan includes signing, free or paid.',
    ],
    prices: [BOLDSIGN_GROWTH],
    principle: {
      title: 'Some papers still need ink',
      body: 'Courts, banks and some state offices want a pen signature or a notary. Ask whoever will receive the paper before you send it out.',
    },
    haveReady: [
      'A computer, to place the signature boxes.',
      'The document, and each signer’s email address. A PDF works everywhere. Google also takes a Google Doc, and BoldSign takes a Word file.',
      'For Google: a paid Business Standard seat. Your main contact and your backup each have one.',
      'For BoldSign: an email address at your own domain. For its free nonprofit plan, also a card and your IRS letter or other proof that you are a registered nonprofit.',
    ],
    steps: [
      {
        title: 'With Google: ask for signatures',
        body: [
          'Sign in as one of the two people with a paid seat. For a Google Doc, open it and choose **Tools**, then **eSignature**. For a PDF, open it in Google Drive, then choose **eSignature** from the three-dot menu at the top right.',
          'Choose **Manage signers** and add each person. Pick one person, then drag their signature box and date box into place. Do the same for each of the others. Press **Request signature**, enter their email addresses, and press it again. A document can have up to 10 signers.',
        ],
        tip: 'Google doesn’t say how it works for a signer with no Google account. Before you send a real one, send a test to an address that isn’t Gmail.',
      },
      {
        title: 'With BoldSign: open the free account',
        body: [
          'Sign up at [boldsign.com](https://boldsign.com/). The ordinary free plan needs no card, so you can start today. It allows 25 documents a month, or 5 if you sign up with a Gmail address.',
          'Then open [BoldSign’s page for nonprofits](https://boldsign.com/solutions/electronic-signature-for-non-profit-organizations/), choose **Apply for nonprofit pricing**, and attach your proof. When it approves you, follow the email to move to the free nonprofit plan.',
        ],
      },
      {
        title: 'With BoldSign: send a document',
        body: [
          'Choose **Create New**, then **Create New Document**, and add the file. Enter each signer’s name and email, and press **Next**.',
          'Drag a signature box and a date box to each place, choose whose it is, and press **Send**.',
        ],
        tip: 'Using the same paper again, such as a volunteer agreement? Save it once as a template.',
      },
      {
        title: 'Keep every signed copy',
        body: [
          'Google puts the signed PDF in the same Drive folder as the original, or in **My Drive**. Its last page shows who signed and when. Move it to your charity’s shared files if it isn’t there already.',
          'In BoldSign, open **My Documents** and download the signed document and its audit trail, which shows who signed and when. Save both in your charity’s [shared files](/guides/cloud-storage-organization). The free plan doesn’t do this for you.',
        ],
      },
    ],
    phaseNote:
      'Still waiting for the IRS? Use BoldSign’s ordinary free plan, whoever runs your email. The nonprofit plans and prices here start when your letter comes.',
    faqs: [
      {
        q: 'Doesn’t our Microsoft plan include signing?',
        a: 'No. Business Basic, Business Standard and Business Premium all leave it out. Microsoft sells signing separately, at $2 for each request, through a pay-as-you-go Azure account. Talk to us before you turn that on.',
      },
      {
        q: 'We use Google but have no paid seats yet. What then?',
        a: 'Google’s free nonprofit plan doesn’t include signing. Use BoldSign until your two seats are in place.',
      },
      {
        q: 'Can we collect health forms this way?',
        a: 'Talk to us first. BoldSign covers the US health privacy law (HIPAA) only on larger paid plans, not the free one.',
      },
    ],
    checked: {
      on: READ_ON,
      where: 'BoldSign’s, Google’s and Microsoft’s own websites',
      tried: false,
    },
    related: [
      'google-workspace-organization',
      'microsoft-365-organization',
      'cloud-storage-organization',
      'sterling-volunteers',
    ],
  },
  {
    slug: 'monday-com',
    track: 'organizational',
    title: 'Take applications with documents in monday.com',
    shortTitle: 'Applications (monday.com)',
    category: 'Website Tools',
    icon: '📥',
    gradient: 'from-rose-600 to-purple-700',
    description:
      'Collect applications for help with files attached, and follow each one to an answer. The first 10 people are free at an approved charity.',
    keywords:
      'monday.com for nonprofits, application form with documents, charity intake form, WorkForms, grant application tracking, Free For Charity intake',
    audience: 'Charities that review applications and documents',
    estMinutes: 45,
    plusWaiting: true,
    intro: [
      'People fill in a form on your website and attach their papers, with no account. Each application becomes one line on a list that your team can assign, discuss and close.',
      '**What it costs:** the first **10 people are free** on the Pro plan at an approved 501(c)(3). More people cost 70% less than the usual price, five at a time and by the year. You agree to a year at a time and confirm your nonprofit status every year. If you forget, it can charge the full price.',
    ],
    prices: [MONDAY_PRO],
    principle: {
      title: 'Keep applications private',
      body: 'Everyone on your team can read an ordinary board. Make the board for applications **Private**, and add only the people who decide. Ask for no more than you need.',
    },
    haveReady: [
      'A computer, to build the list and the form.',
      'Your legal name, **EIN** and IRS letter.',
      'Your website address and an email address at your own domain.',
      'The questions you ask, the papers you need, and who decides.',
    ],
    browserHelp: {
      site: 'monday.com',
      task: 'apply for the nonprofit plan and build our application form',
    },
    steps: [
      {
        title: 'Open the account and ask for the nonprofit plan',
        body: [
          'Create an account at [monday.com/nonprofits](https://monday.com/nonprofits). Then complete the nonprofit check at **Goodstack**, which the page sends you to. It asks for your website and your monday.com address, which looks like yourcharity.monday.com.',
          'After Goodstack says yes, monday.com says it moves your account within 2 to 3 days. Look under **Administration**, **Billing** to see that it happened.',
        ],
      },
      {
        title: 'Make a private board',
        body: [
          'Choose **Add**, then **New board**, and make it **Private**. Add a column for status, such as New, Checking, Approved and Declined, and one for the person in charge.',
        ],
        tip: 'monday.com connects to Claude. You can ask Claude to set up the board and the form with you.',
      },
      {
        title: 'Make the form',
        body: [
          'On the board press **+**, then **Form**. Add your questions, and an **Upload file** question for the papers. Say at the top who can apply and when you’ll answer.',
          'Never ask for Social Security numbers, bank numbers or health details.',
        ],
      },
      {
        title: 'Ask your AI assistant to add it',
        body: ['Press **Share form**, copy the link, and paste it into this.', FIRST_TIME, PUBLISH],
        prompt:
          'In FreeForCharity/FFC-EX-OUR WEBSITE ADDRESS on GitHub, add an “Apply for help” page. List who qualifies and what to have ready: OUR LIST. Under it, add a button that opens our application form: FORM LINK. Show our phone number for people who can’t use the form. Put it in a pull request and test it. Show me what changed and how it looks. When I say yes, merge it, then check the live page.',
      },
      {
        title: 'Send one in yourself',
        body: [
          'Use a private window and your phone, attach a photo, and check that it reaches the board. Then put the yearly status check on your calendar.',
        ],
      },
    ],
    phaseNote:
      'Needs IRS 501(c)(3) recognition. Schools, hospitals, political groups, fraternal groups and trade associations are turned away.',
    faqs: [
      {
        q: 'We are a church. Can we use it?',
        a: 'Ask monday.com first. One of its pages leaves out all religious organizations, and another doesn’t mention them.',
      },
      {
        q: 'Can we keep medical records in it?',
        a: 'No. Its health privacy (HIPAA) agreement comes only with its largest paid plan.',
      },
      {
        q: 'We need only a short form with no papers.',
        a: 'Then use the form that comes with your email, [Google Forms](/guides/google-forms) or [Microsoft Forms](/guides/microsoft-forms). You have nothing to apply for.',
      },
    ],
    checked: { on: READ_ON, where: 'monday.com’s own help pages', tried: false },
    related: ['google-forms', 'microsoft-forms', 'appointments', 'goodstack'],
  },
  {
    slug: 'sterling-volunteers',
    track: 'organizational',
    title: 'Run background checks with Sterling Volunteers',
    shortTitle: 'Background checks',
    category: 'Tools',
    icon: '🛡️',
    gradient: 'from-slate-700 to-indigo-900',
    description:
      'Check the people who work with children, older adults, money or homes. What it costs, how to ask permission, and what to do with the answer.',
    keywords:
      'volunteer background checks, Sterling Volunteers cost, FCRA volunteers, screening volunteers children, Free For Charity background check',
    audience: 'Charities whose volunteers work with people at risk',
    estMinutes: 30,
    plusWaiting: true,
    intro: [
      'Sterling Volunteers is made for charities. Volunteers can pay for some or all of their own check, and share it with other charities for 12 months. If it shows a criminal record, that drops to 30 days. Nevada doesn’t allow sharing.',
      '**What it costs:** $19 a check, or $39 for the fuller one, plus whatever courts and states charge. There is also a one-time setup fee. The amount isn’t on their website, so get it in writing first.',
    ],
    principle: {
      title: 'Ask first, in writing',
      body: 'US law on background reports has steps to follow before you order a check and before you turn someone down. The Federal Trade Commission’s staff say it may cover volunteers too, so follow them for everyone.',
    },
    haveReady: [
      'A list of the roles that need a check, and why.',
      'Your state’s own rules. Some volunteers need a fingerprint check from the state, and a company’s search doesn’t replace it.',
      'Your decision on who pays: the charity, the volunteer, or both.',
      'One or two people who will see the results, and nobody else.',
    ],
    steps: [
      {
        title: 'Ask for a quote',
        body: [
          'On [sterlingvolunteers.com](https://www.sterlingvolunteers.com/), open the pricing page and press **Get Started**. A person sets up your account, so allow a few days.',
          'Ask for the setup fee, the court fees in your state, and which county courts each package searches.',
        ],
      },
      {
        title: 'Tell each person and get their permission',
        body: [
          'Give them a written notice that says only that you’ll run a check. Then get their written permission. Sterling’s online steps can carry both, so ask to see them.',
          'Check everyone in the same role the same way.',
        ],
      },
      {
        title: 'Invite them',
        body: [
          'Send the invitation from Sterling by email. Each person fills in their own details there, so you don’t have to collect their Social Security number. Sterling says most results come in 24 to 72 hours.',
        ],
      },
      {
        title: 'Decide fairly',
        body: [
          'If something in a report may make you say no, first give the person a copy of the report and the government’s summary of their rights. Sterling can tell you where to get it, and how many days to wait for an answer in your state.',
          'If you still say no, tell them in writing. Give the name, address and phone number of the company that made the report. Say that it didn’t make the decision, and that they can dispute the report and get a free copy within 60 days.',
        ],
      },
      {
        title: 'Keep the reports locked away',
        body: [
          'Keep them off email and out of shared folders. Ask Sterling how long to keep them, then destroy them securely.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is a check enough to keep children safe?',
        a: 'No. Many people who cause harm have no record. Have two adults present, call references, and make it easy to report a worry.',
      },
      {
        q: 'Is this legal advice?',
        a: 'No. For a hard case, ask a lawyer. [TrustLaw](/guides/trustlaw) matches charities with free ones.',
      },
    ],
    checked: {
      on: READ_ON,
      where: 'Sterling Volunteers’ and the Federal Trade Commission’s own websites',
      tried: false,
    },
    related: ['volunteer-shifts', 'idealist-organization', 'trustlaw', 'sign-documents'],
  },
  {
    slug: 'candid-premium',
    track: 'organizational',
    title: 'Find grants with Candid',
    shortTitle: 'Find grants',
    category: 'Tools',
    icon: '🔍',
    gradient: 'from-teal-700 to-blue-900',
    description:
      'Find the foundations that already give to charities like yours. How to get a year free, use it free in person, and search well.',
    keywords:
      'Candid Premium free year, Go for Gold, find foundation grants, grant search nonprofit, Foundation Directory, Free For Charity grants',
    audience: 'Small 501(c)(3) charities looking for foundation money',
    estMinutes: 40,
    intro: [
      'Candid Premium shows who funds charities like yours, what they gave and to whom. It is the new home of GuideStar and the Foundation Directory.',
      '**What it costs:** $1,199 a year, or $219 a month. It renews by itself and can’t be refunded. Look for the free year first. In 2026, Candid gave one to charities under $1 million that earned a **Gold seal**, which we ask of every 501(c)(3) anyway. Check whether it repeats before you count on it.',
    ],
    principle: {
      title: 'Start from charities like yours',
      body: 'A foundation that has funded three charities like yours is a far better bet than a famous one that never has. Look for your peers first, then for who paid them.',
    },
    haveReady: [
      'Your Candid profile with a [Gold seal](/guides/candid-organization).',
      'The names of three to five charities that do what you do.',
      'A one-page description of the program you want paid for, and what it costs.',
    ],
    browserHelp: { site: 'candid.org', task: 'find grants that fit our charity' },
    steps: [
      {
        title: 'Look for your free year',
        body: [
          'Sign in at [candid.org](https://candid.org/) and check whether you already have Premium. A charity that earned Gold in 2026 may have it already.',
          'If not, read Candid’s **Go for Gold** page for this year’s dates and how to claim it. We couldn’t open that page.',
        ],
        tip: 'If you do pay, put a date on your calendar. To stop it, tell Candid in writing at least 30 days before it renews.',
      },
      {
        title: 'Or use it free in person',
        body: [
          'Candid lists more than 2,000 libraries and centers where anyone can search for free. You have to be there, on their network. Look for “Candid near you” on its website.',
        ],
      },
      {
        title: 'Find who funds your peers',
        body: [
          'With Premium, open **Funders of your peers** on your dashboard and add the charities you listed. Sort by how many of them each funder supports. Save the good ones with the bookmark. At a library, search for your peers by name and write down who funded them.',
          'Open each funder and check three things: where it gives, how much it usually gives, and whether it takes requests.',
        ],
      },
      {
        title: 'Have your AI assistant write the first draft',
        body: [
          'Check every fact and number yourself before you send it. Candid also connects to Claude, free of charge, so you can search by asking.',
        ],
        prompt:
          'Help me write a first draft of a grant request. Here are the funder’s questions: QUESTIONS. Here is our program, who it serves and what it costs: OUR PROGRAM. Use only these facts. Ask me for anything that is missing, and mark every sentence I need to check.',
      },
      {
        title: 'Keep a list of dates',
        body: [
          'Put each deadline and report date on your charity’s [task list](/guides/task-list) or calendar, with one person’s name beside it.',
        ],
      },
    ],
    phaseNote:
      'Most foundations give only to charities the IRS has recognized as a 501(c)(3). We can’t support a charity that is primarily funded by federal grants.',
    faqs: [
      {
        q: 'Should we pay a grant writer a share of the grant?',
        a: 'No. The Grant Professionals Association’s code of ethics doesn’t allow it. Pay a set fee or a salary.',
      },
      {
        q: 'We have almost no income. Can we still reach Gold?',
        a: 'Yes. Candid accepts the short IRS form, 990-N, for the money part, and a new charity with nothing in or out yet can report 0.',
      },
    ],
    checked: {
      on: READ_ON,
      where: 'Candid’s own help pages',
      note: 'Its Go for Gold page wouldn’t open for us, so check the dates there.',
      tried: false,
    },
    related: ['candid-organization', 'claude', 'task-list', 'bookkeeping-spreadsheet'],
  },
  {
    slug: 'northwest-registered-agent',
    track: 'organizational',
    title: 'Set up your legal address with Northwest',
    shortTitle: 'Northwest Registered Agent',
    category: 'Legal & Money',
    icon: '🏛️',
    gradient: 'from-blue-800 to-slate-900',
    description:
      'Form your nonprofit, help keep a board member’s home off the public record, and get state mail on time. What the address is for, and what it isn’t.',
    keywords:
      'Northwest Registered Agent nonprofit, charity legal address, form a nonprofit, registered agent cost, annual report, Free For Charity legal',
    audience: 'New charities, and charities using someone’s home address',
    estMinutes: 30,
    plusWaiting: true,
    intro: [
      'Your state wants your nonprofit to have a registered agent: a name and street address where legal papers can be handed over on a workday. Northwest does that for you. It is what we use ourselves.',
      '**What it costs:** $125 a year for each state at Northwest, or $70 a year through us, before and after the IRS approves you. Plan on **$99 a year** more for its office lease with 20 mail scans, so that someone can open your ordinary mail. If Northwest forms your nonprofit, that costs $39 plus your state’s fee, and the first year as your agent is included. Signing up also turns on yearly report filing, $100 plus the state’s fee, charged to your card by itself. You can cancel that part and file it yourself.',
    ],
    principle: {
      title: 'Your legal address, for legal papers only',
      body: 'Northwest sells two addresses. Use the registered agent address on state filings, and for nothing else. The office address, in step 5, is for mail and your website. Don’t ask donors to mail checks to either one, because having paper sent on to you costs extra. Don’t have packages sent there, because Northwest generally refuses them. For the IRS, your bank and ordinary mail, use an address your own people can open, and give the same one every time.',
    },
    haveReady: [
      'The name you want, and a second choice.',
      'One or two sentences on your charity’s purpose.',
      'The names of your first board members.',
      'A card for the yearly fees, and an email address more than one person reads.',
    ],
    browserHelp: { site: 'northwestregisteredagent.com', task: 'set up our registered agent' },
    steps: [
      {
        title: 'Choose how to start',
        body: [
          'We can set you up under our own Northwest account, for $70 a year. Ask us in a ticket in your client area at freeforcharity.org/hub, or email support@freeforcharity.org. Ask who will get the emails about legal papers, too.',
          'To do it yourself, go to [northwestregisteredagent.com](https://www.northwestregisteredagent.com/nonprofit) and open its nonprofit page for your state.',
        ],
      },
      {
        title: 'New charity: form the nonprofit',
        body: [
          'Northwest files your articles of incorporation with the state. Ask that they include the wording the IRS wants for a 501(c)(3), or you’ll have to change them later. Ask which addresses your state makes public.',
          'Skip the $50 tax number add-on. The IRS gives you an EIN free, in minutes, on irs.gov.',
        ],
      },
      {
        title: 'Already formed: change your agent',
        body: [
          'Sign up for the registered agent service. Northwest says it files the change with your state at no extra charge. Then tell your old agent, so they stop billing you.',
        ],
      },
      {
        title: 'Decide who files the yearly report',
        body: [
          'Northwest charges your card for the yearly report about 90 days before it is due. To file it yourself, cancel that part in your account well before then, and put the date on your calendar. If you’re under our account, tell us which you want.',
          'Some states charge nonprofits nothing for the report, so you’d pay only for Northwest’s work.',
        ],
      },
      {
        title: 'Add mail scanning and an office address',
        body: [
          'Choose the plan with **20 scans and an office lease**, $99 a year. It gives your charity its own suite number, and Northwest opens and scans the mail on the day it arrives. Get scanning even if you later choose a local mailbox or office, because someone has to open what your charity is sent.',
          'Northwest [offers it in 25 states](https://www.northwestregisteredagent.com/business-address/virtual-office): AL, AZ, CA, CO, DE, FL, GA, ID, IL, IA, KY, MD, MS, MT, NV, NH, NJ, NM, NY, OR, TX, UT, VA, WA and WY. In any other state, put the $99 toward a local mailbox or office.',
          'Ask for the paper within 50 days if you need it, because Northwest shreds it after that. It may also ask you for post office form 1583, which lets it take in your mail.',
        ],
      },
      {
        title: 'Watch for its emails',
        body: [
          'Northwest scans state and legal mail the day it arrives. Open those emails at once, because legal papers have deadlines. Without the plan in step 5, it scans only a few ordinary letters a year, and then charges for more.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Where should donors send checks?',
        a: 'To an address your own people can open, such as a box at the post office. Better still, ask them to give online, where Zeffy takes no fee and can email the receipt.',
      },
      {
        q: 'What address goes on our website?',
        a: 'The office address from step 5, if your state has it. Otherwise your city and state are enough. Never show a volunteer’s home, and don’t put the office on Google Maps unless your own people work there.',
      },
      {
        q: 'Will it file our IRS application?',
        a: 'Its website doesn’t offer that. You file Form 1023 or 1023-EZ yourself, and we can explain the steps. Registering with your state to ask for donations is a separate step too.',
      },
    ],
    longerGuide: {
      label: 'Your state’s filings, and the IRS yearly postcard',
      href: 'https://freeforcharity.org/irs-990n-filing-guide/',
    },
    checked: {
      on: READ_ON,
      where: 'Northwest’s own website',
      note: 'We use Northwest for our own filings.',
    },
    related: ['bank-account', 'trustlaw', 'cloud-storage-organization', 'zeffy-organization'],
  },
  {
    slug: 'bank-account',
    track: 'organizational',
    title: 'Open your charity’s bank account',
    shortTitle: 'Bank account',
    category: 'Legal & Money',
    icon: '🏦',
    gradient: 'from-red-700 to-amber-700',
    description:
      'Open an account in the charity’s name at Wells Fargo. What to bring, who has to come, and how to avoid the monthly fee.',
    keywords:
      'nonprofit bank account, Wells Fargo nonprofit checking, open charity bank account documents, Initiate Business Checking, Free For Charity bank',
    audience: 'New charities with an EIN',
    estMinutes: 30,
    plusWaiting: true,
    intro: [
      'Open it before your first gift arrives. Zeffy pays your donations into it, and it keeps the charity’s money apart from yours.',
      '**What it costs:** Wells Fargo’s **Initiate Business Checking** opens with $25. It is $15 a month, or nothing in a month when it never drops below $2,000.',
    ],
    principle: {
      title: 'The charity’s name, never a person’s',
      body: 'The account, the debit card and every payment app belong to the charity. Have at least two leaders who can see the account, so one person never handles the money alone.',
    },
    haveReady: [
      'Your articles of incorporation, stamped by the state.',
      'Your **EIN** letter from the IRS.',
      'Proof that you are a nonprofit, such as your IRS or state letter.',
      'For each person on the account: a driver’s license or passport, a second ID such as a bank card, and their Social Security number, which they tell only the banker.',
      'Board minutes that name who may use the account. The bank may not ask for them, but keep them.',
    ],
    steps: [
      {
        title: 'Book a visit',
        body: [
          'Use **Make an appointment** on wellsfargo.com, and write “nonprofit account” in the comments. Wells Fargo prefers that everyone on the account comes together. Anyone who can’t come has to send back notarized forms before the account opens.',
        ],
      },
      {
        title: 'Ask about the fee before you sign',
        body: [
          'Can you keep $2,000 in it all month? If not, the $15 will hurt, so talk to us before you open it.',
          'After 100 payments in a month, each one costs $0.50. Paying in more than $5,000 in cash costs extra, and an overdraft is $35.',
        ],
      },
      {
        title: 'Turn on safe access',
        body: [
          'Give each person their own sign-in, with [sign-in codes](/guides/multi-factor-authentication) turned on. Turn on alerts for every payment.',
        ],
        tip: 'Never share one online banking password, and never send it by text.',
      },
      {
        title: 'Connect what needs it',
        body: [
          'Add the account to [Zeffy](/guides/zeffy-organization) so donations can be paid out. Then start your books in a [spreadsheet](/guides/bookkeeping-spreadsheet) or [QuickBooks](/guides/quickbooks-online), from the first deposit.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can our AI agent do this for us?',
        a: 'It can explain the papers and write your list. Don’t let it into the bank’s website, and never give it your online banking. See [the three ways an agent works](/guides/ai-agent-ways).',
      },
      {
        q: 'Do we need our 501(c)(3) letter first?',
        a: 'Wells Fargo asks for proof that you are a nonprofit, and doesn’t say that it must be the IRS letter. Ask when you book.',
      },
      {
        q: 'Can we use a personal account until then?',
        a: 'No. Mixed money is hard to untangle, and it can put your charity’s status and your own money at risk.',
      },
    ],
    checked: { on: READ_ON, where: 'Wells Fargo’s own website', tried: false },
    related: [
      'zeffy-organization',
      'bookkeeping-spreadsheet',
      'quickbooks-online',
      'northwest-registered-agent',
      'investment-account',
    ],
  },
  {
    slug: 'investment-account',
    track: 'organizational',
    title: 'Open an investment account with Edward Jones',
    shortTitle: 'Investment account',
    category: 'Legal & Money',
    icon: '🌳',
    gradient: 'from-yellow-700 to-green-800',
    description:
      'Hold savings you won’t need soon, and accept gifts of stock. What your board decides first, what it costs, and what to ask.',
    keywords:
      'nonprofit investment account, Edward Jones nonprofit, accept stock donations, charity reserves, investment policy, Free For Charity investing',
    audience: 'Charities with savings beyond a year’s costs, or a donor who wants to give stock',
    estMinutes: 45,
    plusWaiting: true,
    intro: [
      'Most small charities don’t need this yet. It helps in two cases: you have money you won’t need for years, or a donor wants to give you stock.',
      '**What it costs:** there is no minimum for Edward Jones’ **Select** account. Buying or selling stock can cost up to 2.5% of the amount, and many funds charge up to 5.75% when you buy. So selling $4,000 of donated stock could cost about $100. Ask about yearly and closing fees too.',
    ],
    principle: {
      title: 'The board decides, in writing, before any money moves',
      body: 'Investments can lose money. Keep what you need for the next year or so in the bank. We can’t give investment advice.',
    },
    haveReady: [
      'The date of your next board meeting, because the board has to vote first.',
      'The names of the two people who could act for the charity.',
      'Your articles of incorporation, EIN letter and IRS letter.',
    ],
    steps: [
      {
        title: 'Write a one-page policy',
        body: [
          'Say what the money is for, how soon you might need it, how much risk you accept, and who checks it each quarter. Your AI assistant can draft it for the board to change.',
        ],
        prompt:
          'Draft a one-page investment policy for a small charity. Ask me first what the money is for, when we may need it, how much we could stand to lose and who will review it. Use plain words, and leave every decision for our board to fill in.',
      },
      {
        title: 'Have the board vote, and write it down',
        body: [
          'In your minutes, write down the vote, the policy and the names of the two people who may act for the charity.',
        ],
      },
      {
        title: 'Meet an advisor',
        body: [
          'Edward Jones works through local offices, so choose an advisor on [edwardjones.com](https://www.edwardjones.com/) and call. Its website doesn’t say how it opens accounts for nonprofits or what to bring, so ask both before you go. Take the policy and the minutes with you.',
          'Ask for every fee in writing, including yearly fees and what it costs to sell a small gift of stock.',
        ],
      },
      {
        title: 'Get ready to accept stock',
        body: [
          'Ask the advisor for the instructions a donor’s broker needs. Share them with a donor only when one asks. Thank the donor in writing with the name and number of shares and the date, and let them work out the value.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Should we keep the stock or sell it?',
        a: 'Your policy should say. Many charities sell gifts of stock soon after they arrive, so the value doesn’t change.',
      },
      {
        q: 'Is the Edward Jones Charitable Gift Fund the same thing?',
        a: 'No. That is for donors. It can send grants to your charity, but you don’t open an account there.',
      },
    ],
    checked: { on: READ_ON, where: 'Edward Jones’ own website', tried: false },
    related: ['bank-account', 'bookkeeping-spreadsheet', 'trustlaw', 'cloud-storage-organization'],
  },
  {
    slug: 'trustlaw',
    track: 'organizational',
    title: 'Ask for free legal help from TrustLaw',
    shortTitle: 'Free legal help',
    category: 'Legal & Money',
    icon: '⚖️',
    gradient: 'from-stone-600 to-stone-800',
    description:
      'TrustLaw matches charities with law firms that work for free. Get your question and papers ready, so a lawyer can say yes.',
    keywords:
      'TrustLaw nonprofit, free legal help charity, pro bono lawyer nonprofit, Thomson Reuters Foundation, Free For Charity legal help',
    audience: 'Charities with a legal question and no lawyer',
    estMinutes: 30,
    plusWaiting: true,
    intro: [
      'TrustLaw is run by the Thomson Reuters Foundation. It takes your question to law firms, and one that wants to help works with you for free.',
      '**What it costs:** nothing. Ask it whether your charity fits before you count on it, because it may want you to have been running for a while.',
    ],
    principle: {
      title: 'A clear question finds a lawyer sooner',
      body: 'Lawyers who work for free choose what they can finish. “Please review this two-page lease by March 1” is easy to say yes to. “We need legal help” isn’t.',
    },
    haveReady: [
      'One question, in two or three sentences.',
      'The date you need an answer by.',
      'The paper it is about, such as a contract, a lease or your bylaws.',
      'Your articles of incorporation and IRS letter.',
    ],
    browserHelp: { site: 'trust.org', task: 'apply for free legal help' },
    steps: [
      {
        title: 'Ask to join',
        body: [
          'Find TrustLaw on the Thomson Reuters Foundation’s website, [trust.org](https://www.trust.org/), and ask to join as a nonprofit. Ask whether your charity fits, how long you must have been running, and how long a match usually takes. Its website wouldn’t open for us, so its own steps may differ.',
        ],
      },
      {
        title: 'Write the question with your AI assistant',
        body: [
          'Leave out the names of the people you serve. An assistant can help you ask the question, but it can’t give you legal advice.',
        ],
        prompt:
          'Help me write a request for free legal help. Ask me one question at a time about what happened, what we need a lawyer to do, which paper it is about and when we need it. Then write it in under 150 words. Don’t give legal advice, and don’t include names of people we serve.',
      },
      {
        title: 'Agree on the work before it starts',
        body: [
          'When a firm says yes, ask for a letter that says what it will do, by when, and that it is free. Have one person at your charity answer the lawyer’s questions.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What if it is urgent?',
        a: 'If you have been sued or have a deadline within days, don’t wait for a match. Call your local bar association and ask for a lawyer who helps charities.',
      },
      {
        q: 'Can Free For Charity answer a legal question?',
        a: 'No. We can explain the usual steps for a filing, but we can’t give legal advice.',
      },
    ],
    checked: {
      on: READ_ON,
      where: 'Candid’s list of free legal help',
      note: 'TrustLaw’s own website wouldn’t open for us, so we couldn’t read its steps or its rules on who can join.',

      tried: false,
    },
    related: [
      'northwest-registered-agent',
      'sterling-volunteers',
      'cloud-storage-organization',
      'claude',
    ],
  },
  {
    slug: 'bookkeeping-spreadsheet',
    track: 'organizational',
    title: 'Keep your books in a spreadsheet until QuickBooks',
    shortTitle: 'Bookkeeping spreadsheet',
    category: 'Legal & Money',
    icon: '🧮',
    gradient: 'from-lime-700 to-emerald-800',
    description:
      'A free bookkeeping template for Google Sheets or Excel, laid out so you can move it into QuickBooks Online later.',
    keywords:
      'nonprofit bookkeeping template, free charity accounting spreadsheet, Google Sheets bookkeeping, Excel nonprofit, import QuickBooks Online journal entries, Free For Charity accounting',
    audience: 'Charities that don’t have QuickBooks yet',
    estMinutes: 30,
    intro: [
      'Start here on the day your bank account opens. QuickBooks is our pick once the IRS approves you, because that is when you can get its nonprofit price. Until then, this template keeps the same records for free.',
      '**What it costs:** nothing. It works in Google Sheets with a free Google account, and in Excel on the web, which comes with Microsoft 365.',
    ],
    principle: {
      title: 'One line for every payment, in or out',
      body: 'The IRS doesn’t ask for a special kind of record. It asks that yours show where money came from and what it was spent on, with papers to prove it.',
    },
    haveReady: [
      'A computer, because the sheet is wide.',
      'Your bank statements since the account opened.',
      'Your receipts, and a folder for them in your charity’s shared files.',
      'One person to enter it and another to check it each month.',
    ],
    download: {
      label: 'Download the bookkeeping template',
      href: '/templates/charity-bookkeeping-template.xlsx',
      note: 'An Excel file that Google Sheets can open too',
    },
    steps: [
      {
        title: 'Save your own copy',
        body: [
          'Download the template above. **With Google:** put it in your charity’s Google Drive, open it, and choose **File**, then **Save as Google Sheets**. **With Microsoft:** put it in your charity’s OneDrive and open it there.',
          'The gray lines in the Money tab are examples. To clear them, select only columns A to H on those lines and press **Delete**. Never delete a whole row.',
        ],
      },
      {
        title: 'Check the list of accounts',
        body: [
          'The **Accounts** tab has a short list that suits most small charities. Leave the first three lines as they are, unless this file is for a second bank account. You can rename the others, but keep income names on Income lines and cost names on Expenses lines. Add a new one on the first empty line at the bottom, with the type Income or Expenses. Every line you enter uses a name from this list.',
        ],
      },
      {
        title: 'Enter every payment',
        body: [
          'In the **Money** tab, use one line for each payment: the date, what it was, the account, and the amount in or out. Add the donor or shop, and the program if the money is for just one. The **Check** column says what to fix.',
          'Missed one? Add it on the next empty line, because the order doesn’t matter. Don’t insert, delete, or cut and paste rows.',
          'Starting partway through? Make your first line “Opening balance”, with what was in the bank that day as money in, and the account **Opening Balance Equity**. Two bank accounts? Keep a file for each. In the second one, type that account’s own name, such as Savings, on the Start here tab and on the first line of the Accounts tab. When you move money between them, use the account **Transfers between our accounts** in both files.',
          'Save a photo of each receipt in your shared files. [Scanning guide](/guides/cloud-storage-scanning).',
        ],
      },
      {
        title: 'Check it against the bank every month',
        body: [
          '**Balance now** on the Start here tab should match your bank, except for checks and deposits the bank hasn’t processed yet. If it still differs, a line is missing or typed wrong.',
          'Then look at the **Summary** tab with your board. Type the year at the top first.',
          'It also adds up what you took in from January to December. The short IRS form, 990-N, is for charities that normally take in $50,000 or less. Almost every charity has to file something each year, even with no income, and three missed years in a row end your tax-exempt status.',
        ],
      },
      {
        title: 'Move to QuickBooks when you’re approved',
        body: [
          'Get [QuickBooks through TechSoup](/guides/quickbooks-online) for $80 a year, but don’t set up accounts or connect your bank there yet.',
          'First fix every line that needs it, so that Start here says 0. Download the **Accounts** tab on its own, and import it in QuickBooks under **Settings**, **Import data**, **Chart of accounts**.',
          'The **QuickBooks** tab has already turned your lines into journal entries, the two-sided lines that QuickBooks reads. Download that tab on its own as a CSV, which is a plain file of rows, and delete the empty rows.',
          'In QuickBooks’ settings, turn off account numbers and the warning about duplicate journal numbers. Then import the file under **Settings**, **Import data**, **Journal entries**. Did you fill all 450 lines and start another file? Import the older one first, and leave the two “Opening balance” rows out of the newer one.',
          'Connect your bank to QuickBooks only from the day after your last line. Otherwise everything is counted twice.',
        ],
        tip: 'QuickBooks connects to Claude, which can check the import with you. Or ask your bookkeeper to look before you throw anything away.',
      },
    ],
    faqs: [
      {
        q: 'How long do we keep receipts?',
        a: 'The IRS says generally three years after your return is due or filed, whichever is later. Keep your IRS letter, your application, your articles and your board minutes for good.',
      },
      {
        q: 'Our donations come through Zeffy. Do we enter each one?',
        a: 'Enter each payout from Zeffy to your bank as one line. Save Zeffy’s own list of donors every month for the detail.',
      },
      {
        q: 'Do we need an accountant?',
        a: 'Not to start. Ask one before you pay staff, get a grant with reporting rules, or take in more than $50,000 a year.',
      },
    ],
    checked: {
      on: READ_ON,
      where: 'Intuit’s, Google’s and the IRS’s own websites',
      note: 'We made the template to match QuickBooks’ import layout, but we haven’t imported it into a live account yet.',
    },
    related: [
      'quickbooks-online',
      'bank-account',
      'techsoup',
      'cloud-storage-organization',
      'zeffy-organization',
    ],
  },
  {
    slug: 'meta-pixel',
    track: 'organizational',
    title: 'Add the Meta Pixel to your website',
    shortTitle: 'Meta Pixel',
    category: 'Tools',
    icon: '🎯',
    gradient: 'from-blue-600 to-indigo-800',
    description:
      'See what people from Facebook and Instagram do on your website. It adds to Google Analytics, and it has privacy rules to follow.',
    keywords:
      'Meta Pixel nonprofit, Facebook Pixel charity website, Google Tag Manager Meta Pixel, Facebook ads donations, Free For Charity pixel',
    audience: 'Charities that post or advertise on Facebook or Instagram',
    estMinutes: 30,
    intro: [
      'Google Analytics counts your visitors, wherever they come from. The Meta Pixel is a small piece of code that adds Meta’s side: how many visitors from Facebook and Instagram pressed Donate, signed up to volunteer or wrote to you. Meta can use that to aim your ads.',
      'Set up [Tag Manager](/guides/google-tag-manager), [Analytics](/guides/google-analytics), [Search Console](/guides/google-search-console) and [Clarity](/guides/microsoft-clarity) first. This one goes on top of them.',
      '**What it costs:** we know of no charge for the pixel itself. Ads are separate, and you choose what to spend.',
    ],
    principle: {
      title: 'It tells Meta who visited, so choose the pages with care',
      body: 'Meta’s rules say not to send it sensitive facts about people. Even the address of a page can say something about a visitor’s health, money or safety. If your website is for children, or about health, abuse, addiction or debt, talk to us before you add it.',
    },
    haveReady: [
      'A computer.',
      'Your charity’s [Facebook Page](/guides/facebook-organization), run from your own Facebook account.',
      'Your website’s Google Tag Manager, with permission to publish in it.',
      'A cookie banner that asks first. The websites we build have one.',
    ],
    steps: [
      {
        title: 'Say so in your policies',
        body: [
          'Your privacy and cookie policies have to name Meta. The ones we write already do, so check yours.',
          FIRST_TIME,
          PUBLISH,
        ],
        prompt:
          'In FreeForCharity/FFC-EX-OUR WEBSITE ADDRESS on GitHub, check that our privacy and cookie policies name the Meta Pixel, say what it is for, and say that it loads only after the visitor agrees. If not, add it. Put it in a pull request and test it. Show me what changed and how it looks. When I say yes, merge it, then check the live page.',
      },
      {
        title: 'Create the pixel',
        body: [
          'Go to [business.facebook.com](https://business.facebook.com/), sign in, and find **Events Manager** in the menu of all tools. Connect a new data source for your website. Meta also calls the pixel a **dataset**. Give it your charity’s name, and copy its ID, which is a long number.',
          'Meta moves these buttons often. If yours look different, ask your AI assistant to walk you through the screen you see.',
        ],
      },
      {
        title: 'Add it in Tag Manager',
        body: [
          'Put the pixel in your Google Tag Manager, never straight into the website, so it is loaded only once. The tag has to wait for the visitor’s yes to marketing cookies.',
          '[Meta Muse](/guides/meta-muse) can use a web browser and walk through this with you. When its list of changes looks right, tell it to publish.',
        ],
        promptLabel: 'Copy this to an AI assistant that can use your browser',
        prompt:
          'Use the browser on this computer, where I’m signed in. Add our Meta Pixel in Google Tag Manager, one screen at a time. Our pixel ID is PIXEL ID. Load it only after the visitor agrees to marketing cookies, which is the ad_storage setting in consent mode. Never load it on our pages about getting help, applying for help, health, children or safety, and list the pages you left out. Then add a Lead event for people who press our volunteer sign-up button, a Contact event for people who press our email button, and a custom event called DonateClick for people who press our donate button. Keep Automatic Advanced Matching off. Don’t send names, email addresses or anything typed into a form. Stop before you publish, and show me what will change.',
      },
      {
        title: 'Test it',
        body: [
          'Open your website in a private window. In Events Manager, **Test Events** should stay empty until you accept cookies, and then show one page view. If it shows two, the pixel is loaded twice. Meta’s free browser extension, Meta Ads Data Advisor, checks the same thing.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does it show who gave through Zeffy?',
        a: 'Not by itself. It sees the press on your donate button. The gift happens on Zeffy’s page.',
      },
      {
        q: 'We don’t buy ads. Is it worth it?',
        a: 'Yes, if Facebook or Instagram sends you visitors. You’ll see whether they do anything once they arrive.',
      },
    ],
    checked: {
      on: READ_ON,
      where: 'Meta’s own pages for developers',
      note: 'We use the pixel on our own website. Meta’s help pages for it wouldn’t open for us, so button names may differ.',
    },
    related: [
      'google-tag-manager',
      'google-analytics',
      'facebook-organization',
      'microsoft-clarity',
    ],
  },
  {
    slug: 'cloud-credits',
    track: 'organizational',
    title: 'Use nonprofit cloud credits, only if you must',
    shortTitle: 'Cloud credits',
    category: 'Tools',
    icon: '☁️',
    gradient: 'from-gray-600 to-sky-800',
    description:
      'Microsoft Azure and Amazon Web Services give approved charities credits to run software. When to say no, and how to avoid a surprise bill.',
    keywords:
      'Azure nonprofit credit, AWS nonprofit credit, cloud hosting charity, $2,000 Azure grant, budget alert, Free For Charity cloud',
    audience: 'Charities that truly need to run their own software',
    estMinutes: 45,
    intro: [
      '**You probably don’t need this.** Your website’s hosting is already free. An app of your own is high risk, because your charity has to protect whatever people type into it. A ready-made tool on our [tech stack page](https://freeforcharity.org/techstack/) almost always does the job. Talk to us before you start.',
      '**What it costs:** credits are money you can spend only with that company. **Azure** gives an approved charity $2,000 in credits each year, free. **Amazon** gives a charity with a budget under $10 million $1,000 in credits, good for 12 months, for a $95 fee through TechSoup.',
    ],
    principle: {
      title: 'Credits run out, and then your card pays',
      body: 'Both companies ask for a card. When the credits or the year end, they don’t stop. They charge the card. A budget alert only sends an email, so someone has to read it and act.',
    },
    haveReady: [
      'A yes from us that no ready-made tool will do.',
      'The name of the person who will fix it, update it and watch the cost.',
      'For Azure: [Microsoft for Nonprofits](/guides/microsoft-for-nonprofits) approval. For Amazon: a [TechSoup](/guides/techsoup) account.',
      'A card in the charity’s name.',
    ],
    steps: [
      {
        title: 'Ask for a ready-made tool first',
        body: ['If your AI assistant offered to build an app, ask it this. Then ask us.'],
        prompt:
          'We don’t want to build or run an app. This is what we need to get done: OUR NEED. Which ready-made tools do it, starting with the ones on freeforcharity.org/techstack? For each one, say what a 501(c)(3) pays and what it can’t do.',
      },
      {
        title: 'Claim the credits',
        body: [
          '**Azure:** sign in to [nonprofit.microsoft.com](https://nonprofit.microsoft.com/), find the **Azure $2,000** offer and press **Activate**. Do it within 90 days of the offer. Only the main contact on your application can.',
          '**Amazon:** open an account at [aws.amazon.com](https://aws.amazon.com/) in the charity’s name, ask for the credits at **TechSoup**, and type in the code it emails you under **Billing**, **Credits**.',
        ],
      },
      {
        title: 'Set an alert on the first day',
        body: [
          '**Azure:** open **Subscriptions**, yours, then **Budgets**, and **Add** one for each month. About $160 a month lasts the year.',
          '**Amazon:** open **Billing and Cost Management**, **Budgets**, then **Create budget**, and pick the **Monthly cost budget** template. Then open its settings and check that credits are left out of the count, or the budget reads $0 until they are gone.',
        ],
        tip: 'Send the alerts to two people.',
      },
      {
        title: 'Put the end date on your calendar',
        body: [
          'Azure’s credits can be renewed from 30 days before they end, and you have to do it yourself every year. Amazon’s need a new request and a new fee. If you don’t renew, close what you built before that day.',
        ],
      },
    ],
    phaseNote: 'Both need IRS 501(c)(3) recognition.',
    faqs: [
      {
        q: 'Which one should we choose?',
        a: 'Azure, if you’re already approved by Microsoft for email. It gives twice the credits and has no fee.',
      },
      {
        q: 'Do the credits pay for an AI model?',
        a: 'Often not. Models sold by another company through Azure are charged to your card, not your credits. Check before you switch one on.',
      },
      {
        q: 'If our app loses or leaks people’s details, can we just start again?',
        a: 'Not if it was about people. Every state has a law on telling people when their details leak, and there are more rules for children, health and payment cards. That is the main reason we advise against apps.',
      },
    ],
    checked: {
      on: READ_ON,
      where: 'Microsoft’s, Amazon’s and TechSoup’s own websites',
      tried: false,
    },
    related: ['microsoft-for-nonprofits', 'techsoup', 'claude', 'task-list'],
  },
]
