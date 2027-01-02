import { CLAUDE_TEAM, GOOGLE_BUSINESS_STANDARD, GOOGLE_NONPROFITS } from './license-prices'
import type { SetupGuide } from './setup-guides'

/** The website step assumes a connected assistant, so it says how to get one. */
export const FIRST_TIME =
  'First time? Connect an assistant to your website once. [Meta Muse](/guides/meta-muse) is free, and you can set it up on your phone. [Claude](/guides/claude) is our pick if you can pay, and its first setup is easiest on a computer. In the request, change the words in capitals and keep **FFC-EX-**, so it reads like FreeForCharity/FFC-EX-yourcharity.org.'

export const PUBLISH =
  'Your assistant tests the change and shows it to you before anything goes live. Read it, and if it’s right, say **yes**. Your assistant then **merges** it, which means it puts the change on your website, and checks the live page. You don’t press anything on GitHub. If it says it can’t, see [what to say next](/site-owner#merge-help).'

/** In every AI assistant guide (Clarke, 2027-01-02). */
export const APP_FAQ = {
  q: 'My assistant offers to build an app. Should I let it?',
  a: 'Almost never. An app is high risk, and it is usually a shortcut that turns out badly. In 99 cases out of 100, a ready-made tool meets the need better, so ask which one does the same job, and look at freeforcharity.org/techstack. If you truly need an app, that page also says how to run one on nonprofit credits.',
}

/** In every AI assistant guide (Clarke, 2027-01-02). */
export const TWO_PEOPLE_FAQ = {
  q: 'How many people at our charity need this?',
  a: 'At least two: your main contact and a backup, on the same plan and with the same access to your website on GitHub. If only one person can get in and that person is locked out, nobody can change your website.',
}

/**
 * Simple guides for the tools a charity adds to its website, and for the AI
 * assistants that make the change. They are spread into SETUP_GUIDES, so each
 * one gets its /guides/<slug>/ page, its card and its search entry.
 *
 * Free For Charity is AI agent first: nobody edits website files by hand. So
 * the step that changes the website is always a request to copy (`prompt`).
 *
 * Steps and limits were read on each company's own help pages on January 1,
 * 2027. Button names change, so correct them here when they do.
 */
export const WEBSITE_TOOL_GUIDES: SetupGuide[] = [
  {
    slug: 'email-form',
    track: 'organizational',
    title: 'Add an email form to your website',
    shortTitle: 'Email form',
    category: 'Website Tools',
    icon: '✉️',
    gradient: 'from-teal-600 to-cyan-700',
    description:
      'Add a contact form that opens the visitor’s own email app with the message filled in. No account, no cost, and nothing stored on your website.',
    keywords:
      'charity contact form, email form, mailto form, contact us page, no form service, Free For Charity website form',
    audience: 'Charities that want visitors to be able to write to them',
    estMinutes: 10,
    intro: [
      'This is the contact form we recommend. The visitor picks a reason, writes a message and presses a button. Their own email app opens with everything filled in, and they press send there.',
      'The message goes straight from their email to yours. There is no form company in between, and no list of messages for anyone to look after.',
    ],
    principle: {
      title: 'Every form needs a purpose',
      body: 'A bare “send us a message” box doesn’t tell people what you can help with. Decide the three or four reasons people write to you, and let them choose one. Each reason becomes the subject of the email, so you can sort your inbox by it.',
    },
    steps: [
      {
        title: 'Choose the address',
        body: [
          'Use an address at your own domain that more than one person reads, such as info@yourcharity.org. It will be shown on the page for anyone to see.',
        ],
      },
      {
        title: 'List the reasons people write',
        body: [
          'Three or four is enough, in your visitors’ words: “Ask about adopting a dog”, “Offer to volunteer”, “Ask about a donation”, “Something else”.',
        ],
        tip: 'If you need to keep the answers, such as an application, use a Google Form or a Microsoft Form for that, whichever comes with your email. If someone asks you for help with something private, give them a phone number too.',
      },
      {
        title: 'Ask your AI assistant to add it',
        body: ['Copy this, and read the change before you approve it.', FIRST_TIME, PUBLISH],
        prompt:
          'In FreeForCharity/FFC-EX-OUR WEBSITE ADDRESS on GitHub, add a contact form to our contact page that opens the visitor’s own email app. Send it to OUR ADDRESS. Let the visitor choose one of these reasons, and use it as the subject: OUR REASONS. Show our address as text beside the form, and add a second button that copies the message, for people with no email app. If this website already has Free For Charity’s email form, use that one. Put it in a pull request and test it. Show me what changed and how it looks. When I say yes, merge it, then check the live page.',
      },
      {
        title: 'Test it on your phone, and on a computer if you can',
        body: [
          'Send yourself one message from each device you have. Then press the copy button and check that it works, because some computers have no email app set up.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What if the visitor has no email app?',
        a: 'The form also has a button that copies the message, and your address is always shown as text. They can paste the message into Gmail or any other email website.',
      },
      {
        q: 'Will it bring us spam?',
        a: 'Your address is visible on the page, so some junk may find it. Your email’s spam filter handles that. No form company gets a copy of anything.',
      },
      {
        q: 'Can people attach a file?',
        a: 'Yes, in their own email app before they press send.',
      },
    ],
    related: ['microsoft-forms', 'google-forms', 'claude', 'tawk-to'],
  },
  {
    slug: 'microsoft-forms',
    track: 'organizational',
    title: 'Put a Microsoft Form on your website',
    shortTitle: 'Microsoft Forms',
    category: 'Website Tools',
    icon: '📋',
    gradient: 'from-teal-700 to-emerald-800',
    description:
      'Make a form that keeps every answer in one list, open it to the public, and add it to your website. Comes with the free nonprofit Microsoft 365 plan.',
    keywords:
      'Microsoft Forms nonprofit, grant application form, request form, embed Microsoft Form, charity application form, Free For Charity forms',
    audience: 'Charities whose email is with Microsoft 365',
    estMinutes: 20,
    intro: [
      'Use this when you need to **keep and sort the answers**, such as a grant application, a request for help or a permission form.',
      'Google Forms and Microsoft Forms are both our pick. Use the one that comes with your charity’s email. This one comes with **Microsoft 365 Business Basic**, the free plan for eligible nonprofits.',
    ],
    principle: {
      title: 'The charity owns the form, not one person',
      body: 'Make it in your charity’s Microsoft account, never a personal one. If it has to outlive the person who made it, make it a group form, so the group keeps the answers when someone leaves.',
    },
    steps: [
      {
        title: 'Make the form',
        body: [
          'Go to **forms.office.com**, sign in with your charity account and choose **New Form**. Give it a title that says what it is for.',
          'Use **Add new** for each question. Ask only for what you need, and never for Social Security or bank account numbers.',
        ],
      },
      {
        title: 'Open it to the public',
        body: [
          'Choose **Collect responses**, then **Anyone can respond**. People then need no account.',
          'People outside your charity **can’t attach files**. If you need documents, use [monday.com](/guides/monday-com), our pick for that.',
        ],
      },
      {
        title: 'Get told when someone answers',
        body: [
          'In the form’s settings, turn on the email notification for each response. Microsoft says the first one can take until the next day.',
          'To see the answers, open **View responses**. You can open them in Excel from there.',
        ],
        tip: 'Copy the link from **Collect responses**, never the “summary link”. That one shows everyone’s answers.',
      },
      {
        title: 'Ask your AI assistant to add it',
        body: [
          'In the form choose **Collect responses**, copy the link, and paste it into this.',
          FIRST_TIME,
          PUBLISH,
        ],
        prompt:
          'In FreeForCharity/FFC-EX-OUR WEBSITE ADDRESS on GitHub, add a button to our PAGE NAME page that opens this form, with one line above it saying what it is for and how soon we answer. Here is the link: FORM LINK. Put it in a pull request and test it. Show me what changed and how it looks. When I say yes, merge it, then check the live page.',
      },
      {
        title: 'Test it as a stranger',
        body: [
          'Open your website in a private window and send one answer. If it asks you to sign in, go back to step 2.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Should the form sit inside the page?',
        a: 'A button is simpler and works better on a phone. If you want it inside the page, copy the form’s embed code and ask your assistant to add that, with the button under it as a backup.',
      },
      {
        q: 'How do we close it after a deadline?',
        a: 'In the form’s settings, set an end date or turn off Accept responses.',
      },
      {
        q: 'What happens if we delete a question?',
        a: 'The answers already given to it go too. Save a copy in Excel first.',
      },
    ],
    related: ['email-form', 'google-forms', 'microsoft-365-organization', 'monday-com'],
  },
  {
    slug: 'google-forms',
    track: 'organizational',
    title: 'Put a Google Form on your website',
    shortTitle: 'Google Forms',
    category: 'Website Tools',
    icon: '📝',
    gradient: 'from-purple-600 to-indigo-700',
    description:
      'Make a form that keeps every answer in one list, open it to the public, and add it to your website. Comes with a Google account.',
    keywords:
      'Google Forms nonprofit, charity application form, request form, embed Google Form, Free For Charity forms',
    audience: 'Charities whose email is with Google, or that the IRS hasn’t approved yet',
    estMinutes: 20,
    intro: [
      'Use this when you need to **keep and sort the answers**, such as a grant application, a request for help or a permission form.',
      'Google Forms and Microsoft Forms are both our pick. Use the one that comes with your charity’s email. If the IRS hasn’t approved you yet, use this one, with a free Google account made for the charity.',
    ],
    principle: {
      title: 'The charity owns the form, not one person',
      body: 'Make it in an account the charity owns: its Google Workspace account, or a free Google account made for the charity. Never use one person’s own account. Then the answers stay with the charity when someone leaves.',
    },
    steps: [
      {
        title: 'Make the form',
        body: [
          'On a computer go to **forms.google.com** and start a blank form. Give it a title that says what it is for, and add your questions.',
          'Ask only for what you need, and never for Social Security or bank account numbers.',
        ],
      },
      {
        title: 'Check the settings that force a sign-in',
        body: [
          'Three settings make people sign in to Google first: **Limit to 1 response**, a **File upload** question, and email collection set to **Verified**. For a public form, leave all three off.',
          'To collect email addresses without a sign-in, choose **Responder input**.',
        ],
      },
      {
        title: 'Publish it',
        body: [
          'Choose **Publish**. Under **General access**, pick anyone with the link.',
          'In **Responses**, turn on email notifications, and link a Google Sheet if you want the answers in one.',
        ],
        tip: 'To keep the form when someone leaves, move it to a **shared drive** and add two people. Anyone who can edit the form may also see the Sheet, so check both.',
      },
      {
        title: 'Ask your AI assistant to add it',
        body: ['Copy the link that responders use, and paste it into this.', FIRST_TIME, PUBLISH],
        prompt:
          'In FreeForCharity/FFC-EX-OUR WEBSITE ADDRESS on GitHub, add a button to our PAGE NAME page that opens this form, with one line above it saying what it is for and how soon we answer. Here is the link: FORM LINK. Put it in a pull request and test it. Show me what changed and how it looks. When I say yes, merge it, then check the live page.',
      },
      {
        title: 'Test it as a stranger',
        body: [
          'Open your website in a private window and send one answer. If it asks you to sign in, go back to steps 2 and 3.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Should the form sit inside the page?',
        a: 'A button is simpler and works better on a phone. If you want it inside the page, copy the form’s embed code and ask your assistant to add that, with the button under it as a backup.',
      },
      {
        q: 'Can people send us files?',
        a: 'Only after they sign in to Google. For applications with documents, use [monday.com](/guides/monday-com), our pick for that.',
      },
    ],
    related: ['email-form', 'microsoft-forms', 'google-workspace-organization', 'monday-com'],
  },
  {
    slug: 'google-calendar',
    track: 'organizational',
    title: 'Show your events calendar on your website',
    shortTitle: 'Events calendar',
    category: 'Website Tools',
    icon: '📅',
    gradient: 'from-blue-600 to-sky-700',
    description:
      'Make a separate public Google Calendar for your events and show it on your website. You change the calendar, and the website follows.',
    keywords:
      'public Google Calendar, charity events calendar, embed calendar website, nonprofit events page, Free For Charity calendar',
    audience: 'Charities with regular events',
    estMinutes: 15,
    intro: [
      'You keep one calendar, and your website always shows the latest version. There is nothing to update twice.',
    ],
    principle: {
      title: 'A public calendar is public',
      body: 'Anyone can read the names, times, places and notes on it, and it can appear in search results. So make a new calendar just for public events. Never open up your own calendar or the staff one.',
    },
    steps: [
      {
        title: 'Make a new calendar',
        body: [
          'On a computer, open Google Calendar with your charity account. Beside **Other calendars** choose **+**, then **Create new calendar**. Call it “Public events”.',
        ],
      },
      {
        title: 'Make it public',
        body: [
          'Open the new calendar’s settings. Under **Access permissions for events**, tick **Make available to public**, and leave it on event details.',
          'If the box can’t be ticked, your Google Workspace administrator has to allow it first.',
        ],
      },
      {
        title: 'Add your events',
        body: [
          'For each event, choose “Public events” as the calendar. Put the place and what to bring in the notes.',
        ],
        tip: 'Leave out home addresses, private phone numbers, children’s names and private meeting links.',
      },
      {
        title: 'Ask your AI assistant to show it',
        body: [
          'In the same settings, open **Integrate calendar**, copy the embed code, and paste it into this.',
          FIRST_TIME,
          PUBLISH,
        ],
        prompt:
          'In FreeForCharity/FFC-EX-OUR WEBSITE ADDRESS on GitHub, show our public events calendar on our events page, sized so it fits a phone. Add a link under it that opens the calendar. Here is the embed code: EMBED CODE. Put it in a pull request and test it. Show me what changed and how it looks. When I say yes, merge it, then check the live page.',
      },
    ],
    faqs: [
      {
        q: 'Our email is with Microsoft. Can we still use this?',
        a: 'Yes. You need a Google account for the calendar only. Make one for the charity, not for one person.',
      },
      {
        q: 'Our events are already on Facebook. Do we have to enter them twice?',
        a: 'Ask us. There are tools that show a Facebook Page’s events on a website, with limits on the free plan.',
      },
      {
        q: 'How do we take an event down quickly?',
        a: 'Delete the event itself. Making the whole calendar private again can take up to four hours.',
      },
    ],
    related: ['appointments', 'claude', 'google-workspace-organization'],
  },
  {
    slug: 'appointments',
    track: 'organizational',
    title: 'Let people book a time with you',
    shortTitle: 'Appointments',
    category: 'Website Tools',
    icon: '🗓️',
    gradient: 'from-sky-700 to-indigo-800',
    description:
      'Set up a booking page with Microsoft Bookings or Google Calendar, and add a button for it to your website. Both come with the free nonprofit plans.',
    keywords:
      'Microsoft Bookings nonprofit, Google appointment schedule, book a visit, charity appointments, booking page website, Free For Charity bookings',
    audience: 'Charities that meet people by appointment',
    estMinutes: 25,
    intro: [
      'People choose a free time themselves, and it lands in your calendar. Use the tool that comes with your email: **Microsoft Bookings** with Microsoft 365, or **appointment schedules** in Google Calendar. A free Google account can make one booking page.',
    ],
    principle: {
      title: 'Use a charity account',
      body: 'A Google booking page shows the name and photo on the account that made it. Make yours with the charity’s account, and ask for no more than a name, a way to reach the person and what the visit is about.',
    },
    steps: [
      {
        title: 'With Microsoft 365: make the booking page',
        body: [
          'Open **Bookings** from your Microsoft 365 apps. Choose **Create booking page**, then **Create from scratch**. Enter your charity’s name and hours, answer the other questions and finish with **Create**. If you leave before that, your work is lost.',
          'Then open **Services** and choose your service. Set how long a visit is and how much time you need between visits. Turn on the online meeting if you meet by Teams, and press **Save changes**.',
          'On the **Booking page**, leave “Require a Microsoft 365 account from my organization to book” unticked. Then **Save and publish**, and copy the link.',
        ],
      },
      {
        title: 'With Google Workspace: make the schedule',
        body: [
          'On a computer, open Google Calendar and choose **Create**, then **Appointment schedule**.',
          'Set the length, the hours and how far ahead people can book. Choose where you meet: in person, by phone or on Google Meet.',
          'Save it, then copy the link from **Booking pages**.',
        ],
      },
      {
        title: 'Ask your AI assistant to add a button',
        body: [
          'A button works better on a phone than a booking page squeezed into your own page.',
          FIRST_TIME,
          PUBLISH,
        ],
        prompt:
          'In FreeForCharity/FFC-EX-OUR WEBSITE ADDRESS on GitHub, add a button called “Book a visit” to our contact page that opens this booking page: BOOKING LINK. Under it, show our phone number for people who would rather call. Put it in a pull request and test it. Show me what changed and how it looks. When I say yes, merge it, then check the live page.',
      },
      {
        title: 'Book one yourself',
        body: [
          'Use a private window and a different email address. Check that the time is right, that you got the confirmation, and that you can cancel it.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can we charge for appointments?',
        a: 'Microsoft Bookings can’t take payments. Google’s can, if you connect a Stripe account. If you charge for most visits, ask us first.',
      },
      {
        q: 'Can volunteers without a mailbox take bookings?',
        a: 'In Microsoft Bookings you can add them by email address, but their own calendar won’t block the times when they are busy.',
      },
    ],
    related: ['google-calendar', 'microsoft-365-organization', 'google-workspace-organization'],
  },
  {
    slug: 'video-and-maps',
    track: 'organizational',
    title: 'Show a video or a map on your website',
    shortTitle: 'Video and maps',
    category: 'Website Tools',
    icon: '🎬',
    gradient: 'from-red-600 to-orange-700',
    description:
      'Put a YouTube video or a Google Map on a page, with captions and a plain link for everyone.',
    keywords:
      'embed YouTube video charity website, Google Map contact page, video captions, nonprofit website video, Free For Charity',
    audience: 'Charities adding a video or their location to a page',
    estMinutes: 10,
    intro: [
      'The video stays on YouTube and the map stays on Google. Your page only shows them, so your website stays fast.',
      '**To make the video,** charities on Google can use **Google Vids**, which is in the free nonprofit plan. On Microsoft, the tool is **Clipchamp**, which comes with [the two paid seats we recommend](/guides/microsoft-365-organization). Either way, put the finished video on YouTube to show it on your website. Microsoft’s own player asks visitors to sign in.',
      '**What it costs:** YouTube and a simple map are free. Clipchamp for work isn’t in Microsoft’s free nonprofit plan. It comes with Microsoft 365 Business Standard, $3.50 a person each month, paid yearly.',
    ],
    principle: {
      title: 'Think about who is in it, and where it points',
      body: 'Get permission from the people in the video before it goes up, and from a parent for any child. Never map a home address or a shelter whose location has to stay private.',
    },
    steps: [
      {
        title: 'For a video: get the link and check the captions',
        body: [
          'Save your finished video as a file, and upload it to your charity’s own YouTube channel. Open it, choose **Share** and copy the link.',
          'In YouTube Studio, open **Subtitles** and correct the automatic ones. People who are deaf, and people with the sound off, rely on them.',
        ],
      },
      {
        title: 'For a map: get the code',
        body: [
          'On a computer, find your place in Google Maps. Open the menu, choose **Share or embed map**, then **Embed a map**, and copy the code.',
        ],
      },
      {
        title: 'Ask your AI assistant to add it',
        body: ['Use the part you need.', FIRST_TIME, PUBLISH],
        prompt:
          'In FreeForCharity/FFC-EX-OUR WEBSITE ADDRESS on GitHub, show this video on our PAGE NAME page in YouTube’s privacy-enhanced mode, with captions on and a clear title: VIDEO LINK. Show this map on our contact page, with our address as text and a link for directions: MAP CODE. Put it in a pull request and test it. Show me what changed and how it looks. When I say yes, merge it, then check the live page.',
      },
      {
        title: 'Look at it on a phone',
        body: [
          'Play the video and open the map. If the video shows an error, tell your assistant the error number.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can we put the video file on the website itself?',
        a: 'Please don’t. Video files are large and make the page slow. Keep them on YouTube.',
      },
      {
        q: 'Do we need a Google account to show a map?',
        a: 'Google’s steps for a simple map don’t ask for an account or a payment card.',
      },
    ],
    checked: {
      on: 'January 2, 2027',
      where: 'Google’s and Microsoft’s own websites',
    },
    related: ['google-calendar', 'claude', 'canva-organization'],
  },
  {
    slug: 'google-for-nonprofits',
    track: 'organizational',
    title: 'Join Google for Nonprofits',
    shortTitle: 'Google for Nonprofits',
    category: 'Tools',
    icon: '🌱',
    gradient: 'from-green-600 to-lime-700',
    description:
      'Apply for Google’s free nonprofit program, then turn on email, search ads and the other offers one at a time.',
    keywords:
      'Google for Nonprofits application, Google Ad Grants, free Google Workspace nonprofit, Goodstack verification, Free For Charity Google',
    audience: 'Charities the IRS has recognized as a 501(c)(3)',
    estMinutes: 30,
    intro: [
      'One free application opens Google’s offers for charities: email and files with **Google Workspace**, up to **$10,000 a month in search ads**, and extras for YouTube and Maps.',
      '**What it costs:** joining is free, and so is Google Workspace for Nonprofits. We recommend [two Business Standard seats](/guides/google-workspace-organization), at $4.20 a person each month, for your main contact and a backup with the same rights.',
    ],
    prices: [GOOGLE_BUSINESS_STANDARD, GOOGLE_NONPROFITS],
    principle: {
      title: 'Approval turns nothing on',
      body: 'Getting approved only opens the door. Each offer has its own activation step afterwards. If you get the approval email and nothing happens, that is why.',
    },
    browserHelp: { site: 'google.com/nonprofits', task: 'apply for our charity' },
    steps: [
      {
        title: 'Get your details ready',
        body: [
          'You need your charity’s exact legal name, address and **EIN**, as the IRS has them. Have your IRS letter ready as a PDF.',
          'Hospitals, schools and government bodies can’t join. A group under a fiscal sponsor needs its own 501(c)(3) status.',
        ],
      },
      {
        title: 'Apply',
        body: [
          'Go to **google.com/nonprofits**, choose **Get started**, and sign in with a charity account. A personal address may lead to a request for a signed letter.',
          'Google’s partner **Goodstack** checks your status. Watch your inbox and spam folder for its emails, and send what it asks for.',
        ],
        tip: 'Google says most answers take 2 to 14 business days. Allow longer if Goodstack asks for more proof.',
      },
      {
        title: 'Turn on what you need',
        body: [
          'Back in Google for Nonprofits, activate each offer on its own. Start with **Google Workspace** if you need email.',
          'For the ads, wait for the **Ad Grants** invitation. Use the account that invitation sets up. An ordinary Google Ads account charges you.',
        ],
      },
      {
        title: 'Tell us before you change your email',
        body: [
          'Workspace asks for records on your domain. We look after those, so send us what Google shows you and we’ll add them.',
        ],
      },
    ],
    phaseNote: 'Needs IRS 501(c)(3) recognition. Until then, use ordinary free accounts.',
    faqs: [
      {
        q: 'We already use Microsoft 365. Should we still join?',
        a: 'Yes, if you want the search ads. Don’t move your email as well: running both splits your mail and files between two places.',
      },
      {
        q: 'Are the ads really free?',
        a: 'Yes, as a monthly credit for text ads on Google Search. Someone has to look after them every month to keep the grant.',
      },
    ],
    longerGuide: {
      label: 'Full Google for Nonprofits guide',
      href: 'https://freeforcharity.org/google-for-nonprofits-guide/',
    },
    related: [
      'goodstack',
      'google-workspace-organization',
      'google-calendar',
      'microsoft-for-nonprofits',
      'google-meet',
    ],
  },
  {
    slug: 'volunteer-shifts',
    track: 'organizational',
    title: 'Fill volunteer shifts',
    shortTitle: 'Volunteer shifts',
    category: 'Website Tools',
    icon: '🙋',
    gradient: 'from-amber-600 to-orange-700',
    description:
      'Let volunteers choose their own shift from a shared list, and add the list to your website.',
    keywords:
      'volunteer shift sign up, SignUpGenius charity, Zeffy volunteer form, event volunteers, Free For Charity volunteers',
    audience: 'Charities that need people at set times',
    estMinutes: 20,
    intro: [
      'Two free tools do this. **SignUpGenius** is our pick, and it covers meals and supplies as well. **Zeffy** has shifts too, for a specific event, and may suit you if you already use it.',
    ],
    principle: {
      title: 'Ask for shifts people can say yes to',
      body: 'Short shifts with a clear job fill first. Say what the person will do, where to go, who meets them and what to wear.',
    },
    steps: [
      {
        title: 'With SignUpGenius: make the list',
        body: [
          'Create a free account with your charity’s email address, and start a new sign-up. Add each date, time and job, and how many people you need.',
          'The free plan shows advertisements to your volunteers, sends email reminders, and has no text reminders.',
        ],
      },
      {
        title: 'Or with Zeffy: make a volunteer form',
        body: [
          'In Zeffy choose **New campaign**, then **Volunteer form**, and pick a **specific event**. Shifts appear only for an event.',
          'Add each role, then its shifts and the number of places. Finish the form, and copy its link from **Share**.',
        ],
      },
      {
        title: 'Ask your AI assistant to add a button',
        body: ['Paste the link from either tool.', FIRST_TIME, PUBLISH],
        prompt:
          'In FreeForCharity/FFC-EX-OUR WEBSITE ADDRESS on GitHub, add a button called “Choose a shift” to our volunteer page that opens this sign-up: LINK. Above it, list the dates and what volunteers will do. Put it in a pull request and test it. Show me what changed and how it looks. When I say yes, merge it, then check the live page.',
      },
      {
        title: 'Try it, then remind people yourself',
        body: [
          'Sign up for one shift from a private window and cancel it. The day before the event, message your volunteers yourself as well.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do volunteers need an account?',
        a: 'Not on SignUpGenius. Only the person who makes the list does.',
      },
      {
        q: 'We need to track hours and screen people. Will this do?',
        a: 'These only fill shifts. For background checks, see [Sterling Volunteers](/guides/sterling-volunteers). To track hours, ask us.',
      },
    ],
    related: ['zeffy-organization', 'idealist-organization', 'email-form', 'sterling-volunteers'],
  },
  {
    slug: 'task-list',
    title: 'Share a task list with people and AI',
    shortTitle: 'Task list',
    category: 'Website Tools',
    icon: '✅',
    gradient: 'from-slate-700 to-blue-800',
    description:
      'Keep your charity’s tasks on GitHub, where your helpers and your AI assistant work from the same list. Free, and every website we build already has one.',
    keywords:
      'shared task list for nonprofits, GitHub Issues, AI task list, volunteer tasks, to-do list, Free For Charity tasks',
    audience: 'Charities and volunteers who share work',
    estMinutes: 15,
    intro: [
      'We keep our own tasks on GitHub, and every website we build comes with a list. GitHub calls each task an **issue**. People and AI assistants work from the same list, so nothing has to be copied between them.',
      'You don’t have to learn GitHub’s screens. Ask your assistant to add and sort tasks for you, and to close them or tell you which to close.',
    ],
    principle: {
      title: 'Anyone can read it',
      body: 'Most of our charities’ lists are public. Never put a name, phone number, address, or a health or money detail about the people you help in a task, or in a picture you add to one. Write “a family needs a ride on Friday” and keep the rest in your own private records.',
    },
    steps: [
      {
        title: 'Get your access and choose an assistant',
        body: [
          '**If you manage only your own charity’s site**, accept our invitation to its repository. You can then add, sort, assign and close every task there. **If you volunteer**, join our GitHub organization. The [invitation walkthrough](/site-owner/accept-invitation) shows both.',
          'Claude, Codex and Meta Muse have all added tasks to our lists. GitHub Copilot can too, at github.com/copilot, and so can Google Antigravity, with more setup. [Claude](/guides/claude) needs a paid plan for this. Google’s Gemini app can’t do it.',
        ],
      },
      {
        title: 'Ask what is on the list',
        body: [
          'Put your website’s address in place of OUR WEBSITE ADDRESS, and keep **FFC-EX-** in front of it.',
        ],
        prompt:
          'Look at the open issues in FreeForCharity/FFC-EX-OUR WEBSITE ADDRESS on GitHub. Don’t change anything. Tell me in plain words what is waiting, what looks finished, and what to do first.',
      },
      {
        title: 'Ask it to add a task',
        body: [
          'Say what you want and how you will know it is done. One task for each job works best. Stay in the same chat, so your assistant knows which website you mean.',
        ],
        prompt:
          'Add an issue to that repository. The task: WHAT WE NEED. It is done when: HOW WE WILL KNOW. Check first that it isn’t there already. Leave out anything private about a person, in the title too, and show me the words before you post it.',
      },
      {
        title: 'Ask it to sort and close tasks',
        body: [
          'This step is for whoever manages the charity’s site. Do it once a week. If your assistant can’t close a task, it can write the note, and you press **Close issue** on the task’s page.',
        ],
        prompt:
          'Go through our open issues. List the ones that look finished, with your reason. After I say yes, close those with a short note. Then put the rest in order of what helps our visitors most.',
      },
      {
        title: 'Ask it to do one',
        body: [
          'For a website change, give your assistant the task itself, then read the change.',
          '**On your own charity’s site**, say yes when it’s right, and your assistant merges it. **On any other site**, tell it not to merge. It stops at the pull request, and one of our approvers reads and merges it.',
        ],
        prompt:
          'Read issue NUMBER in that repository and do what it asks. Open a pull request that says it closes that issue, and test it. Show me what changed and how it looks. When I say yes, merge it, then check the live page. If this isn’t my own charity’s site, stop at the pull request and don’t merge.',
      },
      {
        title: 'Look at the list yourself',
        body: [
          'Open your repository on GitHub and choose **Issues**. To hear when something changes, choose **Watch**, then **Custom**, then **Issues**. For email, turn it on in your GitHub notification settings.',
        ],
      },
    ],
    faqs: [
      {
        q: 'I put something private in a task. How do I remove it?',
        a: 'Edit it out first. The old words stay in the history, so choose “edited” at the top of the task, open the old version, then Options, then “Delete revision from history”. Then text Clarke at (520) 222-8104, because people who watch the list may have had it by email.',
      },
      {
        q: 'What can a volunteer do on another charity’s list?',
        a: 'Read it, add a task, and comment. To take one labeled agent-welcome, first finish one task on our practice site and ask us to clear you. Then post a claim comment before you start. ffcadmin.org/bring-your-own-agent explains both. Labels, and closing other people’s tasks, need more access.',
      },
      {
        q: 'We don’t have a website with you. Can we still use this?',
        a: 'Yes. Ask your assistant to help you make a free private repository on GitHub, and invite your helpers to it. Everyone you invite can also change the files kept there.',
      },
      {
        q: 'Our tasks are full of private details.',
        a: 'Keep those in Microsoft Planner or a shared Google Sheet, where you choose who can see them.',
      },
      {
        q: 'Where can I see tasks across Free For Charity?',
        a: 'ffcadmin.org/agentic-os/board shows the open work across our public repositories, updated every hour.',
      },
    ],
    related: ['github-account', 'claude', 'volunteer-shifts', 'candid-premium'],
  },
  {
    slug: 'ai-agent-ways',
    title: 'Three ways your AI agent can work for you',
    shortTitle: 'Three ways an AI agent works',
    category: 'AI Assistants',
    icon: '🖥️',
    gradient: 'from-indigo-600 to-blue-800',
    description:
      'An AI agent can use its own computer, your web browser, or your whole computer. What each way is good for, what it can’t do, and which assistants offer it.',
    keywords:
      'AI agent browser control, Claude in Chrome, ChatGPT browser extension, Meta Muse browser, computer use, AI desktop app, Free For Charity AI agent',
    audience: 'Anyone who wants an AI agent to do more than answer questions',
    estMinutes: 10,
    intro: [
      'An AI agent doesn’t only write. It can open a website, fill in a form and work through a list. Where it does that decides what it can reach.',
      '**The short answer:** for your website, let it use **its own computer**. To set up an account or fill in a form, let it use **your browser**. For files and programs on your computer, use **the desktop app**.',
    ],
    principle: {
      title: 'These steps stay yours, whichever way you choose',
      body: 'Type passwords and sign-in codes yourself. Press Pay yourself. Agree to terms, sign papers and prove who you are yourself. Read anything that goes to another person before it is sent. And keep every agent away from your bank, your password manager, health records and anything about the people you serve.',
    },
    steps: [
      {
        title: 'On its own computer',
        body: [
          'The agent works on a computer in the cloud that belongs to the company that makes it. You can ask from your phone and close your own computer.',
          '**Good for:** changing your website on GitHub, looking things up, and simple public websites.',
          '**What it can’t do:** reach many websites with high security, such as banks, government sites and some sign-in pages. They often block a computer they don’t know. It can’t see the files on your computer either.',
          '**Who offers it:** **Meta Muse**, on its free plan. **Claude** changes websites this way on every paid plan, and it is adding a cloud browser for other websites on Pro, but not yet on the Team plan. **ChatGPT** has one on most paid plans.',
          '**Your part:** when a page asks you to sign in, press **Take control**, type it yourself, and hand it back.',
        ],
      },
      {
        title: 'In your own browser',
        body: [
          'You add the agent to **Chrome** or **Edge** on your computer. It works in your browser, on sites where you are already signed in, while you watch.',
          '**Good for:** setting up accounts, filling in applications, and settings pages, such as Google, Microsoft, Goodstack or Facebook. Many sites that block a cloud computer let it in, because it is your own browser.',
          '**What it can’t do:** work when your computer is off, or from a phone alone.',
          '**Who offers it:** **Claude in Chrome**, on every paid plan. **ChatGPT** has an extension for Chrome and Edge that works with its desktop app. **Meta Muse** has one for Chrome. For Claude, use Chrome, because its own pages disagree about Edge.',
          '**Your part:** make a **separate browser profile** for your charity first. In Chrome or Edge, click your picture at the top right and add a profile. Sign in there with your charity’s accounts only, never your bank or your personal email. Then add the agent to that profile.',
        ],
        prompt:
          'Use the browser on this computer. Open WEBSITE and help me WHAT YOU NEED. Go one screen at a time, and tell me what you’re about to enter. Ask me before you send, publish, invite, delete, or change anyone’s access. Stop and let me do it myself when a page asks for a password, a code, a payment, bank details, an ID number, a signature or a yes to terms.',
        tip: 'Websites can hide instructions meant to trick an agent. If yours starts doing something you didn’t ask for, stop it and close the page.',
      },
      {
        title: 'On your whole computer, with the desktop app',
        body: [
          'You install the company’s app on your Mac or Windows computer. The agent can then open files and other programs, not only websites. The phone app and the website can’t do that by themselves.',
          '**Good for:** sorting scanned papers, working through a spreadsheet, and programs that aren’t websites.',
          '**What it can’t do:** work when your computer is off or asleep. Some apps, such as trading and crypto apps, are closed to it.',
          '**Who offers it:** **Claude**’s desktop app on Mac and Windows. It has its own browser built in, and using your whole screen is still being tested on the Team plan. **ChatGPT**’s desktop app on both. **Meta Muse** on a Mac.',
          '**Your part:** it can see what is on your screen, so close anything private first. Give it one folder to work in, not the whole computer, and keep a copy of anything you can’t lose.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Which one should we start with?',
        a: 'The first, because your website is the first job and it needs no setup beyond GitHub. Add the second when you start setting up accounts. Most charities can wait with the third.',
      },
      {
        q: 'The agent says a website blocked it. What now?',
        a: 'It was probably on its own computer. Ask it to use the browser on your computer instead. If the site still says no, do that step yourself and let the agent tell you what to enter.',
      },
      {
        q: 'Is it safe to let an agent use my browser?',
        a: 'Safer with a separate profile, and never free of risk. The companies that make these agents say so themselves. Watch it work, and don’t leave it alone on a page where it could send, buy or delete something.',
      },
      TWO_PEOPLE_FAQ,
    ],
    checked: {
      on: 'January 2, 2027',
      where: 'Anthropic’s, OpenAI’s and Meta’s own help pages',
      note: 'These features change often, and some are still being tested.',
    },
    related: ['claude', 'codex', 'ai-assistant-organization', 'chrome'],
  },
  {
    slug: 'claude',
    title: 'Change your website with Claude',
    shortTitle: 'Claude',
    category: 'AI Assistants',
    icon: '🟠',
    gradient: 'from-amber-500 to-orange-600',
    description:
      'Set up Claude once, then ask for website changes in plain words from your computer or phone. Needs a paid plan.',
    keywords:
      'Claude for nonprofits, edit website with AI, Claude Code web, charity website changes, Free For Charity Claude',
    audience: 'Site owners and volunteers who make website changes',
    estMinutes: 20,
    intro: [
      'You describe the change, Claude makes it, and you read it before it goes live. Our website guides are written for Claude, so start here if you don’t pay for another assistant.',
      '**What it costs:** a **Claude Team standard seat** is $8 a person each month for a verified 501(c)(3), so $192 a year for the two people we recommend. Before the IRS approves you, the same seat is $25, so $600 a year for two. Paying for a year at once brings that to $20. The free plan can read your website’s files and help you write, but it can’t change them.',
    ],
    prices: [CLAUDE_TEAM],
    principle: {
      title: 'You stay the approver',
      body: 'Claude does the work, tests it and shows it to you. Nothing reaches your website until you say yes. Then Claude merges it, which means it puts the change on your site.',
    },
    steps: [
      {
        title: 'Check your access',
        body: [
          'You need a GitHub account and your invitation from us. **If you manage only your own charity’s site**, accept the one to its repository. **If you volunteer**, join our GitHub organization, because we give volunteers access by group. The [invitation walkthrough](/site-owner/accept-invitation) shows both. Not invited yet? Volunteers give us their GitHub username on the sign-up form on our [volunteer page](/volunteer), and site managers text it to us.',
          'Helping with someone else’s website? Until you are in a group for it, work from your own copy, as [Bring Your Own Agent](/bring-your-own-agent) explains.',
        ],
      },
      {
        title: 'Connect Claude to GitHub, once',
        body: [
          'In a web browser go to **claude.ai/code**, sign in with your paid plan, and connect GitHub when it asks. A computer is easiest. We haven’t tested this first step on a phone, so if a phone is all you have, try it before you count on it, or use [Meta Muse](/guides/meta-muse).',
          'On the **Team** plan, the person who set it up opens **Organization settings**. Under **Members**, choose **Add member**, invite your backup, and make them an **Owner** too, so either one can run the account. Under **Connectors**, turn on GitHub.',
          'Choose your charity’s repository. If Claude can read it but can’t send a change, we may have to switch Claude on for that repository, so open a ticket in your client area at freeforcharity.org/hub, or email support@freeforcharity.org.',
        ],
      },
      {
        title: 'Ask for your first change',
        body: ['Start small, so you learn how it works.'],
        prompt:
          'On our contact page, change the phone number to NEW NUMBER. Change it everywhere it appears, including the footer, and change nothing else. Put it in a pull request and test it. Show me what changed and how it looks. When I say yes, merge it, then check the live page. If this isn’t my own charity’s site, stop at the pull request and don’t merge.',
      },
      {
        title: 'Look at it, then say yes',
        body: [
          'Claude shows you what it changed. If something is wrong, say so in the same chat. When it’s right, say **“Yes, merge it”**. Claude waits for GitHub’s checks, merges the change and looks at the live page for you.',
          'If Claude says it isn’t allowed to merge, name the change: **“Yes, merge pull request NUMBER.”** Claude can hold back until you do. More help: [what to say next](/site-owner#merge-help).',
          '**If you volunteer on someone else’s website**, tell your assistant not to merge. It stops at the pull request, and one of our approvers reads and merges it.',
          'On your phone, open the Claude app and choose **Code**. You can ask for changes there too.',
        ],
        tip: 'Never paste passwords, donor details or anything private about the people you serve. Your website’s files are public.',
      },
    ],
    faqs: [
      {
        q: 'Is there a free way?',
        a: 'Yes. Meta Muse connects to GitHub on its free plan, and ffcadmin.org/guides/meta-muse shows how. You can compare every assistant at ffcadmin.org/developer-environment-setup.',
      },
      {
        q: 'Claude says “GitHub refused Claude’s check of your access”. What now?',
        a: 'This has happened to site managers who use Claude on the web or a phone and aren’t in our GitHub organization. You don’t need to join to manage your site, but joining may fix this, so you can ask us for an invitation. Open a ticket in your client area at freeforcharity.org/hub, or email support@freeforcharity.org.',
      },
      {
        q: 'What can I ask for?',
        a: 'Words, pictures, new pages, a donation button, a form or a calendar. ffcadmin.org/site-owner/common-edits has requests you can copy.',
      },
      {
        q: 'How do we get the nonprofit price?',
        a: 'Start at claude.com/solutions/nonprofits. Goodstack checks your 501(c)(3) status. Within 30 days, make your Claude account with the same email address, then ask for the price at claude.ai/upgrade/nonprofit.',
      },
      TWO_PEOPLE_FAQ,
      APP_FAQ,
    ],
    longerGuide: {
      label: 'Full Claude setup guide',
      href: '/developer-environment-setup/claude-desktop',
    },
    related: ['ai-agent-ways', 'github-account', 'codex', 'email-form', 'goodstack'],
  },
  {
    slug: 'codex',
    title: 'Change your website with ChatGPT’s Codex',
    shortTitle: 'ChatGPT and Codex',
    category: 'AI Assistants',
    icon: '⚫',
    gradient: 'from-slate-700 to-slate-900',
    description:
      'Already pay for ChatGPT? Connect its coding agent, Codex, and ask for website changes in plain words.',
    keywords:
      'ChatGPT Codex nonprofit website, edit website with ChatGPT, Codex cloud GitHub, Free For Charity Codex',
    audience: 'Site owners and volunteers who already pay for ChatGPT',
    estMinutes: 20,
    intro: [
      'Codex is the part of ChatGPT that changes websites. Use it if you **already pay for ChatGPT**. If you have no assistant yet, start with Claude.',
      '**What it costs:** plan on **ChatGPT Plus**, $20 a person each month, to work from the web or your phone. The first setup is on a computer. On the free plan, Codex works in the ChatGPT app on your computer, with limits. Your phone can steer it while that computer is on.',
    ],
    principle: {
      title: 'You stay the approver',
      body: 'Codex does the work, tests it and shows it to you. Nothing reaches your website until you say yes. Then it merges the change, which means it puts it on your site.',
    },
    steps: [
      {
        title: 'Check your access',
        body: [
          'You need a GitHub account and your invitation from us. **If you manage only your own charity’s site**, accept the one to its repository. **If you volunteer**, join our GitHub organization, because we give volunteers access by group. The [invitation walkthrough](/site-owner/accept-invitation) shows both. Not invited yet? Volunteers give us their GitHub username on the sign-up form on our [volunteer page](/volunteer), and site managers text it to us.',
          'Helping with someone else’s website? Until you are in a group for it, work from your own copy, as [Bring Your Own Agent](/bring-your-own-agent) explains.',
        ],
      },
      {
        title: 'Connect Codex to GitHub, once',
        body: [
          'On a computer, start a new task in ChatGPT and choose **Work in**, then **Cloud**. Create an environment, connect GitHub when it asks, and pick your charity’s repository.',
          'Press **Get started** and let Codex set itself up. Read its report, then press **Publish**. Until you do, you can’t give it a task.',
          'If your repository isn’t in the list, we may have to switch Codex on for it, so open a ticket in your client area at freeforcharity.org/hub, or email support@freeforcharity.org.',
        ],
      },
      {
        title: 'Ask for your first change',
        body: ['Start small, so you learn how it works.'],
        prompt:
          'On our contact page, change the phone number to NEW NUMBER. Change it everywhere it appears, including the footer, and change nothing else. Put it in a pull request and test it. Show me what changed and how it looks. When I say yes, merge it, then check the live page. If this isn’t my own charity’s site, stop at the pull request and don’t merge.',
      },
      {
        title: 'Look at it, then say yes',
        body: [
          'Look at what changed, and ask for fixes in the same chat. When it’s right, say **“Yes, merge it”**. Codex waits for GitHub’s checks, merges the change and looks at the live page for you. If it asks for permission to use GitHub, allow it.',
          'Some Codex cloud tasks can open a pull request but not merge it. If yours says so, see [what to say next](/site-owner#merge-help).',
          '**If you volunteer on someone else’s website**, tell your assistant not to merge. It stops at the pull request, and one of our approvers reads and merges it.',
          'On your phone, open the ChatGPT app and choose **Codex**, **New task**, then **Cloud** and the environment you made.',
        ],
        tip: 'Never paste passwords, donor details or anything private about the people you serve. Your website’s files are public.',
      },
    ],
    faqs: [
      {
        q: 'Is there a nonprofit price?',
        a: 'OpenAI offers nonprofits a discount on its Business plan. Its own pages disagree on the amount and on whether religious groups qualify, so check at the checkout before you count on it.',
      },
      {
        q: 'Can I use the free plan?',
        a: 'Yes, with limits, in the ChatGPT app on your computer. Your phone can steer it while that computer is on. Working in the cloud needs Plus.',
      },
      TWO_PEOPLE_FAQ,
      APP_FAQ,
    ],
    longerGuide: {
      label: 'Full Codex setup guide',
      href: '/developer-environment-setup/codex',
    },
    related: ['github-account', 'claude', 'github-copilot'],
  },
  {
    slug: 'github-copilot',
    title: 'Change your website with GitHub Copilot',
    shortTitle: 'GitHub Copilot',
    category: 'AI Assistants',
    icon: '🤝',
    gradient: 'from-gray-700 to-gray-900',
    description:
      'Ask GitHub’s own assistant for a website change, straight from your charity’s repository. Plan on a paid plan for web and phone.',
    keywords:
      'GitHub Copilot nonprofit, Copilot coding agent website, assign issue to Copilot, Free For Charity Copilot',
    audience: 'Site owners and volunteers who already use GitHub Copilot',
    estMinutes: 15,
    intro: [
      'Copilot is built into GitHub, so there is nothing to connect. You write the change as an issue, give it to Copilot, and it sends back a pull request.',
      '**What it costs:** plan on **Copilot Pro**, from $10 a person each month. GitHub’s pages disagree on whether the free plan can do this, so you can try it first. The free plan works inside a code editor on your computer. There is no nonprofit price.',
    ],
    principle: {
      title: 'You stay the approver',
      body: 'Copilot does the work and shows it to you. Nothing reaches your website until you say yes. Then Copilot Chat merges it, which means it puts the change on your site.',
    },
    steps: [
      {
        title: 'Check your access',
        body: [
          '**If you manage only your own charity’s site**, accept our invitation to its repository. **If you volunteer**, join our GitHub organization, because we give volunteers access by group. The [invitation walkthrough](/site-owner/accept-invitation) shows both. Copilot works only where you are allowed to make changes.',
          'Helping with someone else’s website? Until you are in a group for it, use Copilot in your own copy, as [Bring Your Own Agent](/bring-your-own-agent) explains. If your copy has no Issues tab, use the **Agents** tab instead.',
        ],
      },
      {
        title: 'Write the change as an issue',
        body: [
          'On GitHub, open your repository, choose **Issues** and start a new one. Copy this into it, and put your own words in place of the capitals.',
        ],
        promptLabel: 'Copy this into the issue',
        prompt:
          'On our PAGE NAME page, change “WHAT IT SAYS NOW” to “WHAT IT SHOULD SAY”. Change nothing else.',
        tip: 'Anyone can read what you write here. Never include passwords, donor details or anything private about the people you serve.',
      },
      {
        title: 'Give it to Copilot',
        body: [
          'Under **Assignees**, choose **Copilot**. It works by itself and asks you to review when it is done.',
          'If Copilot isn’t in the list, your plan or the repository doesn’t allow it yet. Open a ticket in your client area at freeforcharity.org/hub, or email support@freeforcharity.org, and we’ll look.',
        ],
      },
      {
        title: 'Look at it, then say yes',
        body: [
          'Read the changed lines. To ask for a fix, comment on the **pull request**, because Copilot doesn’t read later comments on the issue.',
          'GitHub doesn’t let the Copilot that works on issues merge its own change. So open **Copilot Chat** at github.com/copilot and give it your yes. It asks once more before it acts, and you press **Allow**.',
          '**If you volunteer on someone else’s website**, tell your assistant not to merge. It stops at the pull request, and one of our approvers reads and merges it.',
        ],
        promptLabel: 'Copy this to Copilot Chat',
        prompt:
          'Yes, merge pull request NUMBER in FreeForCharity/FFC-EX-OUR WEBSITE ADDRESS. If it is still a draft, mark it ready first. If a check or a comment stops you, tell me what it says in plain words.',
      },
    ],
    faqs: [
      {
        q: 'We get GitHub free as a nonprofit. Is Copilot included?',
        a: 'No. GitHub’s nonprofit offer covers its Team plan. Copilot is separate and isn’t discounted.',
      },
      {
        q: 'Can I do this from my phone?',
        a: 'Yes, in the GitHub app. Plan on a paid Copilot plan.',
      },
      TWO_PEOPLE_FAQ,
      APP_FAQ,
    ],
    longerGuide: {
      label: 'Use Copilot’s free plan in VS Code',
      href: '/developer-environment-setup/vscode',
    },
    related: ['github-account', 'claude', 'codex'],
  },
]
