import type { IconName } from './icon-names'

/**
 * Page content.
 *
 * All section copy lives here so it can be edited without touching markup, and
 * so the whole site's wording can be read in one pass. Written to avoid em
 * dashes and generated-sounding filler, and to state concrete facts. Anything
 * that cannot be stated concretely is left out rather than padded.
 */

/* ---------- Services ------------------------------------------------------ */

export type Service = {
  n: string
  icon: IconName
  title: string
  blurb: string
  /** Concrete sub-capabilities. Every top-ranked firm lists these; a single
      paragraph per service reads as filler next to them. */
  does: readonly string[]
  stack: readonly string[]
  wide?: boolean
}

export const services: readonly Service[] = [
  {
    n: '01',
    icon: 'corporate_fare',
    title: 'ERP systems',
    blurb:
      'Inventory, purchasing, production and billing in one place, configured around how the business already works.',
    does: [
      'Stock, batch and warehouse tracking',
      'Purchase and production orders',
      'Billing, ledgers and GST-ready invoicing',
      'Migration from spreadsheets and legacy software',
    ],
    stack: ['ERPNext', 'PostgreSQL', 'Python', 'Electron'],
    wide: true,
  },
  {
    n: '02',
    icon: 'code_blocks',
    title: 'Custom software',
    blurb: 'Internal tools and line-of-business applications built to a process that no product fits.',
    does: ['Internal admin tools', 'Workflow and approval systems', 'Reporting and exports'],
    stack: ['Python', 'Node.js', 'Go'],
  },
  {
    n: '03',
    icon: 'web',
    title: 'Web applications',
    blurb: 'Dashboards, customer portals and admin panels that stay fast on a mid-range phone.',
    does: ['Customer and partner portals', 'Operational dashboards', 'Role-based access control'],
    stack: ['React', 'Next.js', 'TypeScript'],
  },
  {
    n: '04',
    icon: 'phone_iphone',
    title: 'Mobile applications',
    blurb:
      'Android and iOS apps for field teams and customers, including offline handling where coverage is unreliable.',
    does: ['Field data capture', 'Offline-first sync', 'Play Store and App Store release'],
    stack: ['React Native', 'Flutter', 'Firebase'],
  },
  {
    n: '05',
    icon: 'neurology',
    title: 'AI and automation',
    blurb:
      'Document extraction, classification and assistants, plus the unglamorous automation that removes manual re-keying.',
    does: [
      'Document and invoice extraction',
      'Classification and routing',
      'Assistant interfaces over your own data',
      'Scheduled jobs and system-to-system sync',
    ],
    stack: ['OpenAI', 'Python', 'Webhooks'],
    wide: true,
  },
  {
    n: '06',
    icon: 'cloud',
    title: 'Cloud and deployment',
    blurb: 'Hosting, containers, pipelines and backups, written down so the setup can be rebuilt.',
    does: ['Server setup and hardening', 'CI/CD pipelines', 'Backups and restore drills'],
    stack: ['AWS', 'Docker', 'Nginx'],
  },
  {
    n: '07',
    icon: 'hub',
    title: 'Integrations',
    blurb: 'Connecting systems that were never designed to talk to each other.',
    does: ['Payment and SMS gateways', 'Tally and accounting sync', 'Third-party API work'],
    stack: ['REST', 'GraphQL'],
  },
  {
    n: '08',
    icon: 'support_agent',
    title: 'Support after launch',
    blurb: 'Monitoring, patching and ongoing changes. The part most quotes leave out.',
    does: ['Agreed response times', 'Security patching', 'Monthly change budget'],
    stack: ['SLA', 'Monitoring', 'CI/CD'],
  },
]

/* ---------- Engagement models --------------------------------------------

   Every firm ranked above us on GoodFirms publishes how you can work with
   them and roughly what it costs. Leaving it out pushes that question into
   the first call, which loses enquiries that never make the call.
   -------------------------------------------------------------------------- */

export type Engagement = {
  name: string
  bestFor: string
  body: string
  includes: readonly string[]
  /** TODO(pricing): confirm these bands before launch. */
  from: string
}

export const engagements: readonly Engagement[] = [
  {
    name: 'Fixed-scope project',
    bestFor: 'You know what you need built',
    body: 'We write the scope down, quote it once, and deliver against it. Changes outside that scope are quoted separately rather than absorbed quietly.',
    includes: [
      'Written scope and timeline before work starts',
      'Weekly build you can open and click',
      'Source code and deployment handed over',
      'Thirty days of fixes after handover',
    ],
    from: 'From 1 lakh',
  },
  {
    name: 'Dedicated developer',
    bestFor: 'The work is ongoing or not yet defined',
    body: 'One engineer works with your team on a monthly basis. You set the priorities each week. Useful when the requirements are still moving.',
    includes: [
      'Full-time or half-time engineer',
      'You direct the weekly priorities',
      'Monthly rolling, one month notice',
      'Direct access, no account manager in between',
    ],
    from: 'Monthly rate',
  },
  {
    name: 'Support retainer',
    bestFor: 'Something is already live',
    body: 'Monitoring, security patching and a monthly allowance of changes for a system already in production, whether or not we built it.',
    includes: [
      'Agreed response time for outages',
      'Security and dependency patching',
      'Monthly budget of small changes',
      'Quarterly review of what broke and why',
    ],
    from: 'Monthly retainer',
  },
]

/* ---------- Projects ------------------------------------------------------ */

export type ProjectStatus = 'Live' | 'Delivered' | 'Confidential'

/** Filter axes for the configurable hero sentence. */
export const WHAT = [
  'software',
  'ERP systems',
  'mobile apps',
  'web platforms',
  'desktop software',
] as const
export const WHO = [
  'businesses',
  'manufacturers',
  'retailers',
  'field teams',
  'printers',
  'automotive firms',
] as const
export type What = (typeof WHAT)[number]
export type Who = (typeof WHO)[number]

export type Project = {
  name: string
  client: string
  sector: string
  what: What
  who: Who
  status: ProjectStatus
  /** The situation before the project. */
  problem: string
  /** What was delivered. */
  built: readonly string[]
  stack: readonly string[]
  /** Config key in src/config/projects.ts. */
  key: string
}

export const projects: readonly Project[] = [
  {
    name: 'Karma ERP',
    client: 'Nature Touch Nutrition',
    sector: 'Nutrition manufacturing',
    what: 'ERP systems',
    who: 'manufacturers',
    status: 'Live',
    problem:
      'Stock, purchasing and dispatch were tracked across separate spreadsheets, so nobody could say what was actually in the warehouse at a given moment.',
    built: [
      'Raw material intake through to dispatch in one system',
      'Purchase orders tied to supplier records',
      'Stock positions visible without a manual count',
    ],
    stack: ['ERPNext', 'Python', 'PostgreSQL'],
    key: 'Karma ERP',
  },
  {
    name: 'FieldSathi',
    client: 'Weboapp Discovery',
    sector: 'Field services',
    what: 'mobile apps',
    who: 'field teams',
    status: 'Live',
    problem:
      'Field staff reported their day by phone call and message, which made route planning guesswork and attendance disputes common.',
    built: [
      'Android app for field staff with live location',
      'Route planning and daily reporting',
      'Published on Google Play',
    ],
    stack: ['React Native', 'Node.js', 'Maps'],
    key: 'FieldSathi',
  },
  {
    name: 'AutoProof24',
    client: 'Digital Engineering Excellence',
    sector: 'Automotive',
    what: 'web platforms',
    who: 'automotive firms',
    status: 'Delivered',
    problem:
      'Vehicle history checks for the French market needed documented, auditable records rather than informal paperwork.',
    built: [
      'Vehicle history and verification records',
      'Document upload and retention',
      'Audit trail on every change',
    ],
    stack: ['React', 'Node.js', 'AWS'],
    key: 'AutoProof24',
  },
  {
    name: 'Filofax',
    client: 'eQuasar Solutions',
    sector: 'Enterprise internal tools',
    what: 'web platforms',
    who: 'field teams',
    status: 'Confidential',
    problem:
      'Meeting rooms and shared resources were double-booked because several teams kept their own calendars.',
    built: [
      'Central scheduling across teams',
      'Shared resource booking',
      'Built for concurrent access',
    ],
    stack: ['React', 'PostgreSQL'],
    key: 'Filofax',
  },
  {
    name: 'Malik Printers ERP',
    client: 'Malik Printers',
    sector: 'Printing and packaging',
    what: 'desktop software',
    who: 'printers',
    status: 'Confidential',
    problem:
      'Job costing was done after the fact, so unprofitable print runs were only identified once the month had closed.',
    built: [
      'Job queue and production scheduling',
      'Material and waste tracking per job',
      'Financial ledger, running on the desktop',
    ],
    stack: ['Electron', 'SQLite', 'Node.js'],
    key: 'Malik Printers ERP',
  },
  {
    name: 'Gupta Spare Parts',
    client: 'Gupta Spare Parts',
    sector: 'Retail and distribution',
    what: 'mobile apps',
    who: 'retailers',
    status: 'Confidential',
    problem:
      'Counter staff searched a large parts catalogue by memory, which slowed every sale and made stock levels unreliable.',
    built: [
      'Barcode scanning at the counter',
      'Search tuned for a large parts catalogue',
      'Billing tied to live stock',
    ],
    stack: ['React Native', 'Firebase'],
    key: 'Gupta Spare Parts',
  },
]

/* ---------- Industries ---------------------------------------------------- */

export type Industry = {
  icon: IconName
  name: string
  note: string
  /** Set where we have actually delivered in this sector. */
  shipped?: boolean
}

export const industries: readonly Industry[] = [
  {
    icon: 'factory',
    name: 'Manufacturing',
    note: 'Production planning, material tracking and shop floor reporting.',
    shipped: true,
  },
  {
    icon: 'shopping_bag',
    name: 'Retail and distribution',
    note: 'Counter billing, barcode workflows and stock across locations.',
    shipped: true,
  },
  {
    icon: 'directions_car',
    name: 'Automotive',
    note: 'Vehicle records, verification and document handling.',
    shipped: true,
  },
  {
    icon: 'groups',
    name: 'Field services',
    note: 'Staff tracking, route planning and daily reporting from the field.',
    shipped: true,
  },
  {
    icon: 'print',
    name: 'Printing and packaging',
    note: 'Job queues, material consumption and costing.',
    shipped: true,
  },
  {
    icon: 'medical_services',
    name: 'Healthcare',
    note: 'Patient records and scheduling, with access control and audit trails.',
  },
]

/* ---------- Process ------------------------------------------------------- */

export type Step = { n: string; title: string; body: string }

export const processSteps: readonly Step[] = [
  {
    n: '01',
    title: 'Scope',
    body: 'We sit with the people who do the work today and write down the actual process, including the parts that happen in WhatsApp and on paper.',
  },
  {
    n: '02',
    title: 'Proposal',
    body: 'A fixed written scope with a price and a timeline. If we think the project should be smaller than you asked for, we say so here.',
  },
  {
    n: '03',
    title: 'Build',
    body: 'Short cycles with something you can open and click at the end of each one. You see progress weekly rather than at the end.',
  },
  {
    n: '04',
    title: 'Deploy',
    body: 'We put it on your infrastructure or ours, migrate the existing data, and run both in parallel until the new system is trusted.',
  },
  {
    n: '05',
    title: 'Train and hand over',
    body: 'Sessions with the team who will use it daily, plus written documentation and the source code.',
  },
  {
    n: '06',
    title: 'Support',
    body: 'Monitoring, patching and changes under an agreed response time.',
  },
]

/* ---------- Why us -------------------------------------------------------- */

export const differentiators: readonly { title: string; body: string }[] = [
  {
    title: 'You own the code',
    body: 'Source code and infrastructure are handed over at the end. There is no licence to keep paying and nothing locked to us.',
  },
  {
    title: 'Fixed scope, written down',
    body: 'The proposal says what is included and what is not. Changes are quoted separately rather than absorbed quietly.',
  },
  {
    title: 'We say when not to build',
    body: 'Several of our engagements ended smaller than the client first asked for, because a configuration change solved it.',
  },
  {
    title: 'One team, start to finish',
    body: 'The people who scope the project are the people who build it. Nothing is passed to a separate delivery team.',
  },
]

/* ---------- Tech stack ----------------------------------------------------

   Listed as its own section because every firm ranked above us publishes one,
   and because buyers who already have a team want to know what they would be
   inheriting.
   -------------------------------------------------------------------------- */

export const techStack: readonly { group: string; items: readonly string[] }[] = [
  { group: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
  { group: 'Backend', items: ['Node.js', 'Python', 'Go', 'Express'] },
  { group: 'Mobile', items: ['React Native', 'Flutter', 'Electron'] },
  { group: 'Data', items: ['PostgreSQL', 'MySQL', 'SQLite', 'Firebase'] },
  { group: 'ERP', items: ['ERPNext', 'Frappe', 'Custom'] },
  { group: 'Infrastructure', items: ['AWS', 'Docker', 'Nginx', 'GitHub Actions'] },
]

/* ---------- FAQ -----------------------------------------------------------

   Answers the questions that otherwise have to wait for a first call. Written
   to be useful even where the answer is not flattering.
   -------------------------------------------------------------------------- */

export const faqs: readonly { q: string; a: string }[] = [
  {
    q: 'How much does a project cost?',
    a: 'It depends on scope, and we will not pretend otherwise. A small internal tool is a different order of cost from a full ERP. We quote a fixed price after a scoping conversation, and the quote states what is included and what is not. If your budget is fixed, tell us the number and we will say honestly whether it is enough.',
  },
  {
    q: 'How long does it take?',
    a: 'A focused internal tool is usually a few weeks. An ERP rollout runs over several months because the data migration and the parallel run take as long as the build. We give a timeline with the proposal and tell you early if it slips.',
  },
  {
    q: 'Do we own the code?',
    a: 'Yes. Source code and deployment details are handed over on final payment. There is no licence fee to keep paying and nothing locked to us. If you later want another team to take it on, they can.',
  },
  {
    q: 'What if we already have a system?',
    a: 'We take on existing codebases, including ones we did not write. The first step is a short audit so we can tell you what shape it is in before anyone commits to a plan.',
  },
  {
    q: 'Who actually does the work?',
    a: 'We are a small team and we do not subcontract delivery. The person who scopes your project is on the build.',
  },
  {
    q: 'What happens after launch?',
    a: 'Thirty days of fixes are included with every fixed-scope project. After that you can take a support retainer or simply call us when something needs changing. There is no obligation either way.',
  },
  {
    q: 'Do you work with companies outside India?',
    a: 'Yes. AutoProof24 was built for the French automotive market. We work remotely and overlap with European hours comfortably; US timezones need a bit more scheduling.',
  },
]

/* ---------- Value proposition ---------------------------------------------

   The promise, in four lines a visitor can scan in about five seconds. The
   site previously went straight from the hero into the client list, so a
   first-time visitor had to read three sections before learning what they
   would actually get.
   -------------------------------------------------------------------------- */

export const promises: readonly { head: string; body: string }[] = [
  {
    head: 'A fixed price, written down',
    body: 'You get a scope and a number before work starts. Changes outside it are quoted separately, never added to the bill quietly.',
  },
  {
    head: 'Something to click every week',
    body: 'Short cycles, with a working build you can open at the end of each one. You see progress weekly, not at the end.',
  },
  {
    head: 'The code is yours',
    body: 'Source code and deployment are handed over on final payment. No licence to keep paying, nothing locked to us.',
  },
  {
    head: 'We stay after launch',
    body: 'Thirty days of fixes included, then monitoring and changes under an agreed response time if you want it.',
  },
]

/* ---------- The before-states --------------------------------------------

   The idea of the page: every one of the six systems replaced a spreadsheet,
   a phone call, a piece of paper or someone's memory. This table is what the
   hero's question answers with, and it is the whole argument of the site.
   -------------------------------------------------------------------------- */

export type BeforeState = {
  /** What the visitor picks. */
  runsOn: string
  /** The client who was in exactly that position. */
  client: string
  project: string
  /** What it cost them, in their own terms. */
  cost: string
  /** What replaced it. */
  after: string
}

export const beforeStates: readonly BeforeState[] = [
  {
    runsOn: 'spreadsheets',
    client: 'Nature Touch Nutrition',
    project: 'Karma ERP',
    cost: 'Stock, purchasing and dispatch each lived in a different file, so nobody could say what was in the warehouse.',
    after: 'One system from raw material intake to dispatch. Stock visible without a manual count.',
  },
  {
    runsOn: 'phone calls and messages',
    client: 'Weboapp Discovery',
    project: 'FieldSathi',
    cost: 'Field staff reported the day by call and message, so route planning was guesswork and attendance was argued about.',
    after: 'An Android app with live location, route planning and daily reporting. On Google Play.',
  },
  {
    runsOn: 'paper',
    client: 'Digital Engineering Excellence',
    project: 'AutoProof24',
    cost: 'Vehicle checks were kept as informal paperwork, with nothing to show afterwards.',
    after: 'Verification records with document retention and an audit trail on every change.',
  },
  {
    runsOn: 'separate calendars',
    client: 'eQuasar Solutions',
    project: 'Filofax',
    cost: 'Each team kept its own calendar, so rooms and shared resources were double-booked.',
    after: 'Central scheduling and resource booking, built for teams working at once.',
  },
  {
    runsOn: 'a month-end reckoning',
    client: 'Malik Printers',
    project: 'Malik Printers ERP',
    cost: 'Job costing was worked out after the fact, so a print run that lost money surfaced weeks later.',
    after: 'Job queue, material and waste per job, and the ledger, running on the shop floor.',
  },
  {
    runsOn: 'memory',
    client: 'Gupta Spare Parts',
    project: 'Gupta Spare Parts',
    cost: 'Counter staff searched a large parts catalogue from memory, which slowed every sale.',
    after: 'Barcode scanning, search tuned for the catalogue, and billing tied to live stock.',
  },
]

/** Archival pictures of the thing being replaced. Open licence, credited in the footer. */
export const ledgerImages: readonly { src: string; alt: string }[] = [
  {
    src: '/ledgers/ledger-kodak-archive-series-4-ledgers-accounts.jpg',
    alt: 'A battered accounts payable ledger from 1919, its marbled cover torn away from the ruled paper beneath',
  },
  {
    src: '/ledgers/nealon-pages-a.jpg',
    alt: 'Two facing pages of a handwritten ledger, names and amounts in ink with several entries struck through',
  },
  {
    src: '/ledgers/nealon-pages-b.jpg',
    alt: 'A handwritten ledger open on a wooden table, columns of names and sums kept in pen',
  },
  {
    src: '/ledgers/met-account-book.jpg',
    alt: 'A nineteenth century account book ledger, ruled and written up by hand',
  },
  {
    src: '/ledgers/minute-book-of-the-george-waterston-letterpress.jpg',
    alt: 'The minute book of a letterpress printing works, kept by hand from 1913 to 1956',
  },
]
