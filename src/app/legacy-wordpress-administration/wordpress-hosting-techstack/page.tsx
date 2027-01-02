import Link from 'next/link'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import LeafPageShell from '@/components/legacy-wordpress-administration/LeafPageShell'
import { TicketOrEmail } from '@/components/SupportOrder'
import { FFC_CONTACT_PHONE, FFC_CONTACT_SMS_HREF } from '@/data/charity-messaging'
import { getLegacyWpAdminPageBySlug } from '@/data/legacy-wordpress-administration'
import { VENDOR_URLS } from '@/data/vendor-urls'

const SLUG = 'wordpress-hosting-techstack'
const page = getLegacyWpAdminPageBySlug(SLUG)

const CURRENT_STACK_URL = 'https://freeforcharity.org/techstack/'
const APPLY_URL = VENDOR_URLS.freeforcharitySubmit.url

/** Day every offer, price and plugin page below was last read. */
const CHECKED_ON = 'January 2, 2027'

export const metadata: Metadata = {
  title: page.title,
  description: page.summary,
  alternates: {
    canonical: `https://ffcadmin.org/legacy-wordpress-administration/${SLUG}/`,
  },
  keywords:
    'legacy WordPress, free WordPress hosting for nonprofits, InterServer nonprofit, Kualo, WPMU DEV, Defender, Smush, Hummingbird, Divi, Cloudflare, Microsoft 365',
}

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

interface Layer {
  id: string
  name: string
  job: string
  then: string
  now: string
}

const layers: Layer[] = [
  {
    id: 'foundation',
    name: 'Hosting',
    job: 'The rented server that holds the website.',
    then: 'InterServer, then Hostinger',
    now: 'GitHub Pages, free and with no server to look after',
  },
  {
    id: 'wordpress-install',
    name: 'WordPress installer',
    job: 'Puts WordPress on the server.',
    then: 'Softaculous',
    now: 'Nothing to install',
  },
  {
    id: 'plugins',
    name: 'Plugins',
    job: 'Add security, speed, backups and forms.',
    then: 'WPMU DEV’s set',
    now: 'None. Services such as Zeffy handle donations and sign-ups',
  },
  {
    id: 'theme',
    name: 'Theme',
    job: 'Sets how the website looks.',
    then: 'Divi',
    now: 'The website’s own pages, changed with an AI assistant',
  },
  {
    id: 'dns-ssl',
    name: 'Domain settings and https',
    job: 'Point your web address at the website.',
    then: 'Cloudflare',
    now: 'Still Cloudflare',
  },
  {
    id: 'email',
    name: 'Email',
    job: 'Mailboxes at your own web address.',
    then: 'Microsoft 365',
    now: 'Microsoft 365 or Google Workspace',
  },
]

interface Host {
  name: string
  url: string
  usedByFfc?: boolean
  free: string
  who: string
  apply: ReactNode
  know: string
  checked: ReactNode
}

const freeHosts: Host[] = [
  {
    name: 'InterServer',
    url: 'https://www.interserver.net/webhosting/non-profit-hosting.html',
    usedByFfc: true,
    free: 'Its standard web hosting plan, with email accounts and an https certificate. WordPress installs in a few clicks.',
    who: 'US charities with IRS 501(c)(3) status.',
    apply: (
      <>
        Open an account, then email{' '}
        <a href={VENDOR_URLS.interserverSales.url}>sales@interserver.net</a> with your IRS letter
        and your domain name.
      </>
    ),
    know: 'You have 30 days to put a “Powered by InterServer” link at the bottom of your home page. Your domain name isn’t included, and InterServer may ask you to prove your status again.',
    checked: (
      <>
        InterServer’s page would not open for us on {CHECKED_ON}. These terms come from our own
        setup notes and two reviews from 2026, by{' '}
        <Ext href="https://fatlabwebsupport.com/blog/web-hosting/wordpress-hosting-for-nonprofits/">
          FatLab
        </Ext>{' '}
        and <Ext href="https://www.wandr.studio/blog/best-web-hosting-for-nonprofits">Wandr</Ext>.
        Read InterServer’s page before you sign up.
      </>
    ),
  },
  {
    name: 'Kualo',
    url: 'https://www.kualo.com/free-charity-hosting',
    free: 'Its Solo plan: one website, 10 GB of space and up to 10 mailboxes. Kualo moves your old website for you.',
    who: 'Small, independent US 501(c)(3) charities listed on Charity Navigator. Religious charities, schools, booster clubs, scout groups, local branches, and charities with income over $500,000 or an employee paid over $100,000, usually get half price instead.',
    apply:
      'Fill in the application on its page and send your IRS letter. A person checks each one.',
    know: 'You have to keep at least one domain name registered with Kualo and put a small link to it at the bottom of your website. If FFC manages your domain, ask us before you move it.',
    checked: <>We read Kualo’s own page on {CHECKED_ON}.</>,
  },
]

interface Plugin {
  name: string
  job: string
  cost: string
  url: string
  note?: string
}

interface PluginGroup {
  id: string
  title: string
  intro: string
  plugins: Plugin[]
}

const FREE_OR_PRO = 'Free, or Pro'
const PAID = 'Paid'

const pluginGroups: PluginGroup[] = [
  {
    id: 'plugins-every-site',
    title: 'On every website',
    intro: 'This was our main recommendation. Start here.',
    plugins: [
      {
        name: 'Defender',
        job: 'Security. Blocks attacks, looks for changed files and adds two-step sign-in.',
        cost: FREE_OR_PRO,
        url: 'https://wordpress.org/plugins/defender-security/',
      },
      {
        name: 'Snapshot Pro',
        job: 'Backups on a schedule, kept away from your host.',
        cost: PAID,
        url: 'https://wpmudev.com/project/snapshot/',
        note: 'It has no free version. Without Pro, use All-in-One WP Migration, further down.',
      },
      {
        name: 'Hummingbird',
        job: 'Speed. Saves ready-made copies of your pages.',
        cost: FREE_OR_PRO,
        url: 'https://wordpress.org/plugins/hummingbird-performance/',
      },
      {
        name: 'Smush',
        job: 'Makes pictures smaller so pages load faster.',
        cost: FREE_OR_PRO,
        url: 'https://wordpress.org/plugins/wp-smushit/',
      },
      {
        name: 'WPMU DEV Dashboard',
        job: 'Connects the website to the WPMU DEV account that pays for the Pro plugins.',
        cost: PAID,
        url: 'https://wpmudev.com/docs/getting-started/download-wpmu-dev-plugins/',
        note: 'You need this one only if you pay for Pro.',
      },
    ],
  },
  {
    id: 'plugins-when-needed',
    title: 'When the website needed them',
    intro: 'These are from WPMU DEV too.',
    plugins: [
      {
        name: 'Forminator',
        job: 'Contact, sign-up and payment forms.',
        cost: FREE_OR_PRO,
        url: 'https://wordpress.org/plugins/forminator/',
      },
      {
        name: 'SmartCrawl',
        job: 'Sets the title and description that search engines show.',
        cost: FREE_OR_PRO,
        url: 'https://wordpress.org/plugins/smartcrawl-seo/',
      },
      {
        name: 'Beehive Analytics',
        job: 'Shows Google Analytics inside WordPress.',
        cost: FREE_OR_PRO,
        url: 'https://wordpress.org/plugins/beehive-analytics/',
      },
      {
        name: 'Hustle',
        job: 'Newsletter sign-ups and pop-ups.',
        cost: FREE_OR_PRO,
        url: 'https://wordpress.org/plugins/wordpress-popup/',
      },
      {
        name: 'Branda',
        job: 'Puts your charity’s name and logo on the sign-in page.',
        cost: FREE_OR_PRO,
        url: 'https://wordpress.org/plugins/branda-white-labeling/',
      },
      {
        name: 'Broken Link Checker',
        job: 'Finds links that no longer work.',
        cost: 'Free',
        url: 'https://wordpress.org/plugins/broken-link-checker/',
      },
      {
        name: 'Shipper Pro',
        job: 'Moves a website to another host.',
        cost: PAID,
        url: 'https://wpmudev.com/project/shipper-pro/',
        note: 'Its page lists no update since February 2024. Use All-in-One WP Migration instead.',
      },
    ],
  },
  {
    id: 'plugins-other-makers',
    title: 'From other makers',
    intro: 'We used these for one job each.',
    plugins: [
      {
        name: 'Microsoft Clarity',
        job: 'Shows how visitors use your pages.',
        cost: 'Free',
        url: 'https://wordpress.org/plugins/microsoft-clarity/',
      },
      {
        name: 'Strong Testimonials',
        job: 'Shows quotes from the people you help.',
        cost: FREE_OR_PRO,
        url: 'https://wordpress.org/plugins/strong-testimonials/',
      },
      {
        name: 'All-in-One WP Migration',
        job: 'Makes one file of the whole website, to back it up or move it.',
        cost: FREE_OR_PRO,
        url: 'https://wordpress.org/plugins/all-in-one-wp-migration/',
      },
      {
        name: 'Simply Static',
        job: 'Turns a WordPress website into plain files, for moving off WordPress.',
        cost: FREE_OR_PRO,
        url: 'https://wordpress.org/plugins/simply-static/',
      },
      {
        name: 'Tawk.To Live Chat',
        job: 'A chat box that your team answers.',
        cost: 'Free',
        url: 'https://wordpress.org/plugins/tawkto-live-chat/',
        note: 'It hasn’t been updated in about a year or tested with newer versions of WordPress.',
      },
    ],
  },
]

const safetyRules = [
  {
    title: 'Update every week.',
    text: 'That means WordPress, the theme and every plugin. An old plugin is a common way in.',
  },
  {
    title: 'Remove what you don’t use.',
    text: 'Delete old plugins and themes instead of only switching them off.',
  },
  {
    title: 'Give each person their own sign-in.',
    text: 'Turn on two-step sign-in for anyone who can change the website, and remove people who leave.',
  },
  {
    title: 'Keep one website to a hosting account.',
    text: 'When websites share an account, trouble on one can spread to the rest.',
  },
  {
    title: 'Keep a backup somewhere else.',
    text: 'Save a full copy away from the host, and try restoring it once.',
  },
  {
    title: 'Don’t lean on a security plugin.',
    text: 'It helps, but it can’t make up for missed updates.',
  },
]

const jumpLinks = [
  { href: '#free-hosts', label: 'Free hosts for nonprofits' },
  { href: '#plugins', label: 'Main plugins' },
  { href: '#safety', label: 'Keep it safe' },
  { href: '#moving', label: 'Move off WordPress' },
]

function NotRecommendedNotice() {
  return (
    <section
      aria-labelledby="not-recommended-title"
      className="border-b-4 border-red-900 bg-red-700 text-white"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-6 sm:flex-row sm:items-start sm:px-6 lg:px-8">
        <svg
          className="h-12 w-12 shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 9v4m0 4h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
        </svg>
        <div>
          <p id="not-recommended-title" className="text-2xl font-bold sm:text-3xl">
            We no longer recommend WordPress
          </p>
          <p className="mt-2 max-w-3xl text-base sm:text-lg">
            It needs constant updates to stay safe, so Free For Charity builds every new website
            without it. This page is for charities that still run a WordPress website.
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <a
              href={CURRENT_STACK_URL}
              className="rounded-lg bg-white px-5 py-3 text-center font-semibold text-red-800 hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              See what we recommend now
            </a>
            <a
              href={APPLY_URL}
              className="rounded-lg border-2 border-white px-5 py-3 text-center font-semibold text-white hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Ask us to move your website
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function LayerHeading({ index }: { index: number }) {
  const layer = layers[index]
  return (
    <h2 id={layer.id} className="scroll-mt-24">
      {index + 1}. {layer.name}: {layer.then}
    </h2>
  )
}

export default function Page() {
  return (
    <LeafPageShell page={page} notice={<NotRecommendedNotice />}>
      <p className="lead">
        A WordPress website is six separate layers, and each one has its own company, settings and
        updates. Here is what we used for each, and what we use now.
      </p>

      <nav aria-label="On this page" className="not-prose my-6 flex flex-wrap gap-2 text-sm">
        {jumpLinks.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="rounded-full border border-blue-300 bg-white px-4 py-2.5 font-medium text-blue-800 hover:bg-blue-50"
          >
            {item.label}
          </a>
        ))}
      </nav>

      <h2 id="layers" className="scroll-mt-24">
        The whole setup at a glance
      </h2>
      <ol className="not-prose my-6 space-y-3">
        {layers.map((layer, index) => (
          <li
            key={layer.id}
            className="grid grid-cols-2 gap-3 rounded-lg border border-gray-200 bg-white p-4 sm:grid-cols-[minmax(0,5fr)_minmax(0,4fr)_minmax(0,4fr)]"
          >
            <div className="col-span-2 flex gap-3 sm:col-span-1">
              <span
                aria-hidden="true"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-700 font-bold text-white"
              >
                {index + 1}
              </span>
              <div>
                <a
                  href={`#${layer.id}`}
                  className="font-semibold text-blue-800 underline hover:no-underline"
                >
                  {layer.name}
                </a>
                <p className="text-sm text-gray-700">{layer.job}</p>
              </div>
            </div>
            <div className="rounded bg-gray-100 p-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-700">Then</p>
              <p className="text-gray-900">{layer.then}</p>
            </div>
            <div className="rounded bg-green-50 p-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-green-800">Now</p>
              <p className="text-gray-900">{layer.now}</p>
            </div>
          </li>
        ))}
      </ol>

      <p>
        Each layer ends with who to ask when something goes wrong. That is for charities that run
        their own website. If FFC supports yours, <a href="#help">ask us first</a>.
      </p>

      <LayerHeading index={0} />
      <p>
        We ran most charity websites on InterServer and later on Hostinger, and we&rsquo;re{' '}
        <Link href="/sites-list/host-shutdown">moving them to GitHub Pages</Link>. If you keep your
        own WordPress website, you don&rsquo;t have to pay for hosting.
      </p>

      <h3 id="free-hosts" className="scroll-mt-24">
        Hosts that are free for nonprofits
      </h3>
      <div className="not-prose my-6 grid gap-4 xl:grid-cols-2">
        {freeHosts.map((host) => (
          <section
            key={host.name}
            aria-label={host.name}
            className="rounded-lg border border-gray-200 border-t-4 border-t-green-700 bg-white p-5 [&_a]:text-blue-800 [&_a]:underline"
          >
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="text-xl font-bold text-gray-900">{host.name}</h4>
              {host.usedByFfc && (
                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-900">
                  The one we used
                </span>
              )}
            </div>
            <dl className="mt-3 space-y-3 text-gray-800">
              <div>
                <dt className="font-semibold text-gray-900">What is free</dt>
                <dd>{host.free}</dd>
              </div>
              <div>
                <dt className="font-semibold text-gray-900">Who can get it</dt>
                <dd>{host.who}</dd>
              </div>
              <div>
                <dt className="font-semibold text-gray-900">How to apply</dt>
                <dd>{host.apply}</dd>
              </div>
              <div>
                <dt className="font-semibold text-gray-900">Know first</dt>
                <dd>{host.know}</dd>
              </div>
            </dl>
            <p className="mt-4">
              <a
                href={host.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold"
              >
                Read {host.name}&rsquo;s nonprofit offer
              </a>
            </p>
            <p className="mt-2 text-sm text-gray-700">{host.checked}</p>
          </section>
        ))}
      </div>
      <p>Three other names come up often, and none of them is free for a new US charity:</p>
      <ul>
        <li>
          <strong>DreamHost:</strong> its free nonprofit plan is gone from its website, and{' '}
          <Ext href="https://bearhost.com/blogs/best-web-hosting-for-nonprofits">
            one host comparison
          </Ext>{' '}
          says it stopped taking new applications in 2026.
        </li>
        <li>
          <strong>Hostinger:</strong> it says it has{' '}
          <Ext href="https://www.hostinger.com/support/1583320-are-free-hosting-plans-available-at-hostinger/">
            no free hosting
          </Ext>
          .
        </li>
        <li>
          <strong>Krystal:</strong> its{' '}
          <Ext href="https://krystal.io/hosting/charity">free charity plan</Ext> is only for
          charities registered in the United Kingdom.
        </li>
      </ul>
      <p>
        <strong>Ask first:</strong> the host, when the website is down or the account is full.
      </p>

      <LayerHeading index={1} />
      <p>
        Softaculous comes with most hosting control panels. It installs WordPress, makes a copy to
        test on and puts an old copy back. Hostinger has its own installer that does the same job.
      </p>
      <p>
        <strong>Ask first:</strong> the host, because Softaculous runs on its server.
      </p>

      <LayerHeading index={2} />
      <p>
        Most of our plugins came from one maker, WPMU DEV. FFC paid for the Pro versions on the
        websites we looked after. If you run your own, start with the free versions. Pro costs{' '}
        <Ext href="https://wpmudev.com/pricing/">$50 a year for one website</Ext>, and its page
        lists no nonprofit discount.
      </p>
      {pluginGroups.map((group) => (
        <section key={group.id} aria-labelledby={group.id}>
          <h3 id={group.id} className="scroll-mt-24">
            {group.title}
          </h3>
          <p>{group.intro}</p>
          <ul className="not-prose my-4 divide-y divide-gray-200 rounded-lg border border-gray-200 bg-white">
            {group.plugins.map((plugin) => (
              <li key={plugin.name} className="p-4">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <a
                    href={plugin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-blue-800 underline hover:no-underline"
                  >
                    {plugin.name}
                  </a>
                  <span
                    className={`rounded-full px-3 py-0.5 text-xs font-semibold ${
                      plugin.cost === PAID
                        ? 'bg-amber-100 text-amber-900'
                        : 'bg-green-100 text-green-900'
                    }`}
                  >
                    {plugin.cost}
                  </span>
                </div>
                <p className="mt-1 text-gray-800">{plugin.job}</p>
                {plugin.note && (
                  <p className="mt-2 border-l-4 border-amber-500 pl-3 text-sm text-gray-800">
                    {plugin.note}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p>
        We checked each plugin&rsquo;s page on {CHECKED_ON}. All of them are still offered, but
        Shipper Pro and Tawk.To have fallen behind on updates.
      </p>
      <p>
        <strong>Ask first:</strong>{' '}
        <Ext href="https://wpmudev.com/docs/">WPMU DEV&rsquo;s help pages</Ext>, then the
        plugin&rsquo;s own page.
      </p>

      <LayerHeading index={3} />
      <p>
        Divi, by Elegant Themes, controls the look of every page and comes with a drag-and-drop page
        builder. FFC supplied it on the websites we looked after. On your own, it costs{' '}
        <Ext href="https://www.elegantthemes.com/pricing/">$89 a year or $249 once</Ext> for as many
        websites as you like (read {CHECKED_ON}).
      </p>
      <p>
        If your website leaves our hosting, get your own Divi and WPMU DEV accounts. Paid themes and
        plugins stop getting updates when the account behind them ends.
      </p>
      <p>
        <strong>Ask first:</strong>{' '}
        <Ext href="https://www.elegantthemes.com/documentation/divi/">Divi&rsquo;s help pages</Ext>,
        then Elegant Themes support.
      </p>

      <LayerHeading index={4} />
      <p>
        Cloudflare&rsquo;s free plan tells browsers where your website is, gives it an https address
        and blocks some attacks. We still use it for every website, so this layer stays the same
        when you leave WordPress. See{' '}
        <Link href="/legacy-wordpress-administration/wordpress-domains/">
          how domain names were set up
        </Link>
        .
      </p>
      <p>
        <strong>Ask first:</strong> FFC, if we manage your domain. Otherwise, whoever can sign in to
        your Cloudflare account.
      </p>

      <LayerHeading index={5} />
      <p>
        Keep your email apart from your website. With Microsoft 365 or Google Workspace, your mail
        keeps working when the website breaks or moves. Mailboxes that come with a hosting plan stop
        when you leave that host.
      </p>
      <p>
        <strong>Ask first:</strong> Microsoft or Google support, from your own administrator
        account. They only talk to the account&rsquo;s owner.
      </p>

      <h2 id="safety" className="scroll-mt-24">
        If you stay on WordPress, keep it safe
      </h2>
      <ul>
        {safetyRules.map((rule) => (
          <li key={rule.title}>
            <strong>{rule.title}</strong> {rule.text}
          </li>
        ))}
      </ul>

      <h2 id="help" className="scroll-mt-24">
        If FFC supports your website
      </h2>
      <ol>
        <li>
          <strong>If you run into a problem,</strong> <TicketOrEmail />.
        </li>
        <li>
          <strong>If that doesn&rsquo;t solve it,</strong> text Clarke Moyer at{' '}
          <a href={FFC_CONTACT_SMS_HREF}>{FFC_CONTACT_PHONE}</a>.
        </li>
      </ol>
      <p>
        <strong>Is your website down?</strong> Skip these steps and text Clarke right away.
      </p>

      <h2 id="moving" className="scroll-mt-24">
        Move off WordPress
      </h2>
      <p>
        If we accept your charity, we move your website to GitHub Pages for free. Your old one stays
        up while you check the new one, so don&rsquo;t cancel anything until we tell you the move is
        finished. <Ext href={APPLY_URL}>Apply for help</Ext>.
      </p>
      <p>Moving one as an FFC volunteer? Before you copy the website:</p>
      <ul>
        <li>Turn off Hummingbird, Smush, Beehive and SmartCrawl, which change the copied pages.</li>
        <li>
          Clear Divi&rsquo;s saved styles, under Divi, Theme Options, Builder, Advanced, Static CSS
          File Generation.
        </li>
        <li>
          Leave Defender, Microsoft Clarity, Tawk.To and the admin-only plugins out of the copy.
          Some hold keys, and GitHub refuses the whole batch without telling you.
        </li>
      </ul>
      <p>
        The{' '}
        <Link href="/guides/wordpress-to-nextjs-guide#simply-static">
          WordPress-to-Next.js conversion guide
        </Link>{' '}
        has every step, and the <Link href="/sites-list">sites list</Link> shows where each website
        is now.
      </p>
    </LeafPageShell>
  )
}
