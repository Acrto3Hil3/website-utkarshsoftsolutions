import { michi, projects } from '../story'

export const primaryLinks = [
  ['Home', '/'], ['Services', '/services'], ['Portfolio', '/portfolio'],
  ['Pricing', '/pricing'], ['Products', '/products'], ['About', '/about'],
]
export const extraLinks = [
  ['Contact', '/contact'], ['FAQ', '/faq'], ['Insights / Blog', '/insights'],
  ['Testimonials & Google Reviews', '/testimonials'], ['Privacy Policy', '/privacy-policy'], ['Terms', '/terms'],
]

export const socials = {
  instagram: 'https://www.instagram.com/utkarshsoftsolutions/',
  facebook: 'https://www.facebook.com/profile.php?id=61591703135505',
  whatsapp: 'https://wa.me/916283844258',
  google: 'https://www.google.com/search?q=Utkarsh+Soft+Solutions',
}

export type Question = [string, string]
export type Service = {
  id: string; name: string; group: string; image: string; color: string; intro: string
  benefits: string; deliverables: string[]; features: string[]; work: string[]; faq: Question[]
  scope: string; costDrivenBy: string; custom?: boolean
}

// Published pricing, timelines and terms can be filled in separately in package-terms.json.
export const offerings: Service[] = [
  {
    id: 'web-development', name: 'Web development', group: 'Applications', image: 'web', color: '#8ebfff',
    intro: 'Responsive websites, customer portals and browser-based tools for the people who use them every day.',
    benefits: 'Make it easier to find information, request a service or finish a task on any screen.',
    deliverables: ['Page map and interface design', 'Responsive front end and backend', 'Launch checks and handover guide'],
    features: ['Content editing', 'Forms and third-party connections', 'Search and account access'],
    work: ['quantara', 'karma'], scope: 'Website or portal', costDrivenBy: 'Page types, content migration, user accounts and external systems.',
    faq: [['Can you replace an existing website?', 'Yes. Start with a list of the pages, content and URLs that must be preserved. Redirects and data migration can be included in the scope.'], ['Can we manage our own content?', 'We can include an editor with publishing permissions. Tell us who needs to change pages and which sections they should control.']],
  },
  {
    id: 'mobile-apps', name: 'Android & mobile apps', group: 'Applications', image: 'mobile', color: '#bfabff',
    intro: 'Mobile tools for customers, field staff and teams working away from a desk, with Android or cross-platform delivery.',
    benefits: 'Put capture, validation and lookup in one place, even when connectivity is inconsistent.',
    deliverables: ['Task flows and mobile prototype', 'App build and API connections', 'Device testing and release support'],
    features: ['Camera and barcode capture', 'Offline storage and sync', 'Notifications and role-based screens'],
    work: ['gupta-spare-parts'], scope: 'Mobile app build', costDrivenBy: 'Supported devices, backend work, offline behaviour and store requirements.',
    faq: [['Can the app work without internet access?', 'Yes, where the workflow allows it. We define which records stay on the device and how changes are reconciled once it reconnects.'], ['Can we start with Android only?', 'Yes. An Android release can come first. If iOS is on the roadmap, that can inform the choice of framework.']],
  },
  {
    id: 'custom-software', name: 'Custom software', group: 'Applications', image: 'software', color: '#ffa474', custom: true,
    intro: 'Bespoke digital products and internal tools built around a specific workflow, from document handling to complex approvals.',
    benefits: 'Replace repeated handoffs with a clear path for each person and their work.',
    deliverables: ['Workflow and requirements map', 'Working software and integrations', 'Acceptance tests and training notes'],
    features: ['Custom business rules', 'Approvals and audit history', 'Reporting and file exports'],
    work: ['audeyo', 'kundan-jewelz'], scope: 'Bespoke system', costDrivenBy: 'Workflow complexity, legacy data, user roles and the systems to connect.',
    faq: [['Can we build the product in stages?', 'Yes. We can start with one complete workflow, test it with users and scope additional modules separately.'], ['Will the software connect to our existing tools?', 'We review available APIs, access permissions and file formats before confirming an integration.']],
  },
  {
    id: 'erp-crm', name: 'ERP & CRM', group: 'Operations', image: 'enterprise', color: '#ffd095', custom: true,
    intro: 'A connected record of customers, orders, production and payments, designed around the handoffs between teams.',
    benefits: 'Give sales, finance and operations a consistent view of the same order without re-entering details.',
    deliverables: ['Process and permissions blueprint', 'Configured modules and dashboards', 'Migration plan and user walkthrough'],
    features: ['Lead and customer histories', 'Sales and purchase workflows', 'Role-based approvals and reports'],
    work: ['kundan-jewelz', 'karma'], scope: 'Connected business platform', costDrivenBy: 'Modules, branch rules, data quality and integration requirements.',
    faq: [['Do we need all ERP modules at once?', 'No. A rollout can begin with the highest-priority workflow, such as orders and inventory, before adding more teams.'], ['Can you migrate our CRM data?', 'We can assess an anonymised export to identify required fields, duplicates and relationships before agreeing a migration plan.']],
  },
  {
    id: 'inventory', name: 'Inventory management', group: 'Operations', image: 'commerce', color: '#ff9666', custom: true,
    intro: 'Track items from receiving to dispatch, including stock transfers, returns and adjustments.',
    benefits: 'Give the team a reason and a source for each change in stock instead of just a final count.',
    deliverables: ['SKU and location model', 'Receiving and dispatch tools', 'Stock reports and reconciliation checks'],
    features: ['Barcode and batch tracking', 'Multi-location stock movements', 'Reorder alerts and returns'],
    work: ['karma', 'gupta-spare-parts'], scope: 'Stock control system', costDrivenBy: 'Locations, barcode hardware, product variants and sales channels.',
    faq: [['Can one item be stocked in multiple locations?', 'Yes. Each movement can record a source and destination so a transfer is distinct from a sale.'], ['How do we import opening stock?', 'A cleaned item list and a count by location form the starting point. We agree how to verify balances before launch.']],
  },
  {
    id: 'e-commerce', name: 'E-commerce', group: 'Operations', image: 'store', color: '#ffad8a',
    intro: 'Online storefronts and order management connected to payments, products and fulfilment.',
    benefits: 'Help customers move from discovery to checkout while giving fulfilment teams the order details they need.',
    deliverables: ['Storefront and catalogue', 'Checkout and order administration', 'Test orders and launch checklist'],
    features: ['Product variants and filters', 'Payment and shipping connections', 'Multi-channel order sync'],
    work: ['karma'], scope: 'Storefront and orders', costDrivenBy: 'Catalogue size, channels, checkout rules and fulfilment partners.',
    faq: [['Can we link an existing store to inventory?', 'We first check how your platform exposes stock, order and return events. We then map identifiers across the systems.'], ['Can you connect our payment gateway?', 'Share the provider name and available integration documentation. A test environment is helpful for validating checkout and refunds.']],
  },
  {
    id: 'hrms-payroll', name: 'HRMS, HRA & payroll', group: 'Operations', image: 'payroll', color: '#c7b0ff', custom: true,
    intro: 'Employee records, attendance and payroll workflows with configurable house rent allowance (HRA) components.',
    benefits: 'Keep the inputs behind each pay period visible to the right people before payroll is approved.',
    deliverables: ['Employee and pay-component setup', 'Attendance and leave workflows', 'Payroll review and export tools'],
    features: ['Employee self-service', 'HRA and allowance settings', 'Approval history and payslips'],
    work: [], scope: 'People operations system', costDrivenBy: 'Pay structures, leave rules, permissions and reporting needs.',
    faq: [['Can HRA vary by employee group?', 'The application can use configurable components. Your payroll adviser must supply and validate the rules before they are used.'], ['Can we begin with attendance only?', 'Yes. Attendance and leave tracking can be scoped separately from salary calculations and payslips.']],
  },
  {
    id: 'billing-gst', name: 'Billing & GST invoicing', group: 'Operations', image: 'billing', color: '#ffc27a', custom: true,
    intro: 'Billing software for shops, wholesalers and factories: GST invoices, estimates, payments received and daily sales in one place.',
    benefits: 'Make a correct GST bill in seconds and see what was sold, collected and still pending without checking registers.',
    deliverables: ['Item, tax and customer setup', 'Billing screen and printable GST invoice', 'Sales, tax and payment reports'],
    features: ['GST and non-GST invoices', 'Barcode billing and thermal or A4 print', 'Invoice sharing on WhatsApp'],
    work: [], scope: 'Billing system', costDrivenBy: 'Number of counters and branches, stock linking, printers and the reports you need.',
    faq: [['Can the billing software update stock automatically?', 'Yes. Billing can be linked to inventory so each sale reduces stock, and purchases add to it.'], ['Can I send the bill to customers on WhatsApp?', 'Yes. Invoices can be shared as a PDF or link on WhatsApp from the billing screen.'], ['Will it file my GST return?', 'The software prepares sales and tax reports for your accountant. Filing and tax rules should be confirmed with your CA.']],
  },
  {
    id: 'udhaari-khata', name: 'Udhaari & khata software', group: 'Operations', image: 'khata', color: '#b9d98a', custom: true,
    intro: 'A digital khata for credit sales: who owes what, since when, and automatic WhatsApp reminders so payments come in on time.',
    benefits: 'Replace the paper bahi-khata with a ledger that totals itself and reminds customers for you.',
    deliverables: ['Customer and opening-balance setup', 'Credit, payment and ledger screens', 'Reminder messages and outstanding reports'],
    features: ['Party-wise ledger and statements', 'WhatsApp payment reminders', 'Ageing report of overdue amounts'],
    work: [], scope: 'Credit ledger system', costDrivenBy: 'Number of parties and users, link to billing, and reminder rules.',
    faq: [['Can I move my existing khata into the software?', 'Yes. We enter or import each customer with their opening balance so the ledger starts from your current figures.'], ['Can customers see their own statement?', 'A statement can be shared on WhatsApp as a PDF whenever you or the reminder schedule sends it.']],
  },
  {
    id: 'seo-google-ads', name: 'SEO & Google Ads', group: 'Marketing', image: 'seo', color: '#9fd0ff',
    intro: 'Get found on Google: website SEO, Google Business Profile setup and Google and Meta ads that bring enquiries, not just clicks.',
    benefits: 'Show up when people nearby search for what you sell, and measure which searches and ads bring calls and WhatsApp enquiries.',
    deliverables: ['Keyword and competitor review', 'On-page SEO and Google Business Profile setup', 'Ad campaigns with monthly reporting'],
    features: ['Local SEO for Ludhiana and Punjab', 'Google Search and Maps visibility', 'Google Ads and Meta (Facebook, Instagram) ads'],
    work: [], scope: 'Search and ads', costDrivenBy: 'Number of keywords and locations, website changes needed, and ad budget.',
    faq: [['How long does SEO take to work?', 'New pages usually start appearing in Google within a few weeks. Strong rankings for competitive searches take a few months of steady work.'], ['Is the ad budget included?', 'No. The amount you pay Google or Meta for ads is separate from our management fee and is paid directly to them.']],
  },
  {
    id: 'ai-integrations', name: 'AI integrations', group: 'Automation', image: 'ai', color: '#8fe9d4', custom: true,
    intro: 'Connect AI to a defined task: extract invoice fields, organise documents or summarise information for review.',
    benefits: 'Put repetitive reading and sorting into a review queue while keeping important decisions with a person.',
    deliverables: ['Use-case and data assessment', 'Integrated model workflow', 'Evaluation set and review process'],
    features: ['Document extraction', 'Knowledge search and summaries', 'Human review and fallback paths'],
    work: ['quantara'], scope: 'AI workflow integration', costDrivenBy: 'Input formats, data sensitivity, evaluation needs and expected usage.',
    faq: [['How do we check AI output?', 'We agree representative test cases and what a correct result looks like. High-impact actions can require a person to confirm the output.'], ['Do I need a particular AI provider?', 'No. The choice depends on the task, data constraints, cost and the providers your business can use.']],
  },
  {
    id: 'whatsapp-automation', name: 'WhatsApp automation', group: 'Automation', image: 'dialogue', color: '#83e1c7', custom: true,
    intro: 'Answer new enquiries without interrupting personal chats. Orbita AI uses approved replies, collects leads and hands conversations to your team.',
    benefits: 'Keep routine messages consistent and pass the context of a conversation to your team when needed.',
    deliverables: ['Conversation and consent flow', 'WhatsApp Cloud API connection', 'Handoff and delivery checks'],
    features: ['Saved-contact exclusions', 'Keyword routing and lead capture', 'Human handoff and opt-outs'],
    work: ['orbita-ai'], scope: 'Messaging workflow', costDrivenBy: 'Conversation paths, provider setup and business-system connections.',
    faq: [['Can we connect messages to our CRM?', 'Orbita AI stores leads in Cloudflare D1. CRM sync is not built in. A separate integration depends on the connections your CRM supports.'], ['Are messaging fees included?', 'Provider charges and account requirements need to be confirmed separately. They are not included in a published package here.']],
  },
  {
    id: 'cloud-deployment', name: 'Cloud deployment', group: 'Infrastructure', image: 'cloud', color: '#89cbff', custom: true,
    intro: 'Plan the move from a local build to a running cloud application with separate environments and a recovery path.',
    benefits: 'Make releases repeatable and give the people on call a way to see and recover from problems.',
    deliverables: ['Environment and deployment plan', 'Build and release pipeline', 'Monitoring and recovery runbook'],
    features: ['Staging and production environments', 'Backup and restore checks', 'Logs and alerts'],
    work: ['karma'], scope: 'Cloud launch or migration', costDrivenBy: 'Application dependencies, data volume, traffic and recovery needs.',
    faq: [['Can we keep our existing cloud account?', 'Yes, provided it supports the application and the appropriate access can be arranged.'], ['How should we plan for downtime?', 'Identify acceptable maintenance windows and critical data first. Migration, testing and rollback can then be scoped around them.']],
  },
  {
    id: 'maintenance-support', name: 'Maintenance & support', group: 'Infrastructure', image: 'care', color: '#ffbd8d',
    intro: 'Ongoing care for an application after launch, from bug triage to planned improvements.',
    benefits: 'Separate urgent fixes from planned changes and keep a record of what was tested and released.',
    deliverables: ['Application review', 'Prioritised maintenance plan', 'Change log and release notes'],
    features: ['Bug triage', 'Dependency updates', 'Performance monitoring'],
    work: [], scope: 'Application care', costDrivenBy: 'Codebase condition, coverage hours, environments and release frequency.',
    faq: [['Can you support software built by someone else?', 'We can assess the code, deployment setup, documentation and permissions before confirming support.'], ['What response times are available?', 'No response times are published here. Include your critical operating hours and the coverage you need in the enquiry.']],
  },
]

export type ProjectRecord = {
  slug: string; name: string; kind: string; accent: string; image: string; note: string
  specialty?: string; capture?: number; challenge?: string; solution?: string; features?: string[]; tech?: string[]; result?: string
}
export const cases: ProjectRecord[] = [
  {
    slug: 'kundan-jewelz', name: projects[0].name, kind: 'Jewellery ERP & CRM', accent: '#e5c699', image: 'kundan', capture: 0,
    note: 'A showroom workspace for gold, diamond and custom jewellery orders.', specialty: 'erp-crm',
    challenge: 'A jewellery booking passes between sales, artisans and accounts. Each role needs different details from the same order.',
    solution: projects[0].description, features: ['Price notes and bridal bookings', 'Workshop production and handover', 'Payments and customer follow-ups', 'Separate access for staff roles'],
  },
  {
    slug: 'orbita-ai', name: 'Orbita AI', kind: 'WhatsApp Business automation', accent: '#ffda98', image: 'orbita', capture: 5,
    note: 'Orbita AI handles new WhatsApp enquiries while the owner keeps using the WhatsApp Business app on the same number.', specialty: 'whatsapp-automation',
    challenge: 'When a business uses one number for customers and personal contacts, an automatic sales greeting can reach the wrong person.',
    solution: 'Orbita AI skips saved contacts. For new enquiries, it matches menu choices and keywords to replies the business has approved. It never asks a language model to write a response.',
    features: ['Ten service options with keyword routing', 'Lead capture and handoff to the team', 'A manual reply pauses automation for that chat', 'Persistent opt-outs for STOP and UNSUBSCRIBE'],
    tech: ['TypeScript', 'Cloudflare Workers', 'D1 (SQLite)', 'Workers KV', 'WhatsApp Cloud API'],
  },
  {
    slug: 'karma', name: 'Karma', kind: 'E-commerce & inventory', accent: '#bca9ff', image: 'karma', capture: 1,
    note: 'Order, stock and returns management across online sales channels.', specialty: 'inventory',
    challenge: 'Items move between receiving, storage, packing and dispatch. A returned item also has to be matched to its original order.',
    solution: projects[1].description, features: ['SKU-level stock records', 'Barcode-based receiving and dispatch', 'Marketplace and storefront orders', 'Returns and stock reconciliation'],
    tech: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
  },
  { slug: 'audeyo', name: 'Audeyo', kind: 'Document management', accent: '#b5bdff', image: 'leaves', note: 'A software project focused on managing documents.', solution: 'Document management software.' },
  {
    slug: 'gupta-spare-parts', name: 'Gupta Spare Parts', kind: 'Mobile app · Inventory', accent: '#ffac7b', image: 'gear', capture: 2,
    note: 'Gupta Garage brings billing, customer records and spare parts inventory together for Gupta Spare Parts & Repair.',
    challenge: 'Staff need to check photographed bills for errors before sharing the invoice with a customer.',
    solution: projects[2].description, features: ['Camera capture and AI extraction', 'Item, customer and total review', 'Invoice history and WhatsApp preview', 'Parts inventory and sales analytics'],
  },
  {
    slug: 'michi', name: 'MICHI', kind: 'Developer tools · VS Code & CLI', accent: '#ffc69b', image: 'michi',
    note: michi.description,
    challenge: 'A short prompt rarely tells a coding agent why a team chose an architecture, what is in scope or how to check the work.',
    solution: 'MICHI asks clarifying questions, records decisions in the project and selects the context each task needs. Your existing coding agent writes the code.',
    features: ['Guided discovery and architecture planning', 'Plain-text project memory in .michi/', 'Task briefs for an existing coding agent', 'Verification using tests, builds and review evidence'],
    tech: ['TypeScript', 'Node.js', 'VS Code extension', 'Command-line interface'],
  },
  {
    slug: 'quantara', name: 'Quantara', kind: 'AI · Financial intelligence', accent: '#8bcfff', image: 'quantara', capture: 3,
    note: 'A financial intelligence workspace for market research, portfolio management and risk control.', specialty: 'ai-integrations',
    challenge: 'Market news, portfolio information and risk decisions need to be considered together before a trade.',
    solution: 'The News Intelligence Terminal pairs a chronological feed with an entity correlation graph and a 30-day view of news sentiment.',
    features: ['Headlines with sentiment labels and topic tags', 'High Impact and Macro View filters', 'Entity correlations and trending topics', 'Research, portfolio analytics and risk management'],
  },
]

export const approach = [
  ['Discover', 'Trace a real task from start to finish with the people who do it. Agree what an improvement would look like.'],
  ['Design', 'Prototype the critical steps, including exceptions. Map data, permissions and connections to other tools.'],
  ['Build', 'Implement the smallest useful workflow first, then review it together before adding the next one.'],
  ['Validate', 'Test on representative devices and data. Check the less common paths, such as duplicate orders and interrupted connections.'],
  ['Release & support', 'Prepare the handover, release plan and rollback path. Agree which fixes, updates and monitoring are needed after launch.'],
]

export const pricingFaqs: Question[] = [
  ['How much will my project cost?', 'There is no published rate card. Choose a service, share the essential features and describe your budget. A quote needs an agreed scope.'],
  ['How long does delivery take?', 'Timing depends on design, integrations, migration and review cycles. No delivery date is guaranteed here. Include your target date in the budget enquiry.'],
  ['Are hosting, licences and support included?', 'These depend on the project. Ask for recurring infrastructure, licences and ongoing support to be listed separately in your quote.'],
  ['What are the payment terms?', 'Payment schedules and other terms are not published. Request them with the proposal and confirm them before starting work.'],
]

export const moreFaqs: Question[] = [
  ['How do I start a project?', 'Use Start a Project to describe the task, who will use the software and any systems it needs to connect to. Review the enquiry and send it from your email or WhatsApp app.'],
  ['Which services do you provide?', 'We design and build websites, mobile apps, custom tools, ERP, CRM, inventory, e-commerce, HRMS and payroll systems. We also work on AI, WhatsApp, cloud deployment and ongoing maintenance.'],
  ['Can I see examples of previous work?', 'The portfolio includes project records and links to public product pages. Some applications require a staff account. Access to private data is not provided here.'],
  ['What is MICHI?', 'MICHI is a local-first developer tool for VS Code and the terminal. It records project decisions and prepares task briefs for your existing AI coding agent.'],
  ['Where can I find client feedback?', 'The testimonials page links to Google search. No review feed, ratings or customer quotes are currently published on this site.'],
]

// Names people actually type into Google, used for page titles and the Ludhiana page.
export const searchNames: Record<string, string> = {
  'web-development': 'Website Development', 'mobile-apps': 'Android & Mobile App Development',
  'custom-software': 'Custom Software Development', 'erp-crm': 'ERP & CRM Software',
  'inventory': 'Inventory Management Software', 'e-commerce': 'E-commerce Website Development',
  'hrms-payroll': 'HRMS & Payroll Software', 'ai-integrations': 'AI Automation & Integrations',
  'whatsapp-automation': 'WhatsApp Automation', 'cloud-deployment': 'Cloud Deployment & Hosting',
  'maintenance-support': 'Software Maintenance & Support',
  'billing-gst': 'Billing & GST Software', 'udhaari-khata': 'Udhaari & Khata Software',
  'seo-google-ads': 'SEO & Google Ads Services',
}
export const ludhianaFaq: Question[] = [
  ['Are you a software company in Ludhiana?', 'Yes. Utkarsh Soft Solutions is based in Ludhiana, Punjab, and works with businesses in Ludhiana, across Punjab and the rest of India.'],
  ['How much does a website or software project cost in Ludhiana?', 'It depends on scope. A business website, an e-commerce store and a full ERP are very different amounts of work. We give a fixed written quote after a short conversation about what you need.'],
  ['Can you automate WhatsApp for my business?', 'Yes. We set up WhatsApp Business automation that answers common enquiries, collects order details and hands the chat to you when a person is needed.'],
  ['What is business automation?', 'Replacing repeated manual work, such as re-typing orders, sending reminders, updating stock or preparing reports, with software that does it for you. We often combine it with AI for reading documents and answering questions.'],
  ['Do you build custom software or sell ready-made software?', 'We build custom software around how your business works, including ERP, CRM, inventory, billing, HRMS and payroll, and we hand over the source code.'],
  ['Do you support the software after launch?', 'Yes. We offer maintenance and support plans for fixes, updates, hosting and new features.'],
]
// Title and description for a service page, shared by the app and the build's static HTML.
export const serviceHead = (s: Service) => ({
  title: `${searchNames[s.id] ?? s.name} in Ludhiana | Utkarsh Soft Solutions`,
  description: `${s.intro} ${searchNames[s.id] ?? s.name} by Utkarsh Soft Solutions, Ludhiana, Punjab.`,
})
