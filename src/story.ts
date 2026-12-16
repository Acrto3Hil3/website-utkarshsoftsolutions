import { garage, quantaraOverview, quantaraIntelligence } from './film/media'

export const email = 'utkarshsoftsolutions@gmail.com'
export const phone = '+91 6283844258'
export const linkedin = 'https://www.linkedin.com/company/utkarsh-soft-solutions/'

export const services = [
  { name: 'Web Applications', slug: 'web-development', lines: ['Web', 'Applications.'], description: 'From customer portals to complex, browser-based workspaces.', image: 'web', accent: '#91bfff' },
  { name: 'Mobile Applications', slug: 'mobile-apps', lines: ['Mobile', 'Applications.'], description: 'Apps shaped around real routines, on iOS and Android.', image: 'mobile', accent: '#bca5ff' },
  { name: 'Custom Software', slug: 'custom-software', lines: ['Custom', 'Software.'], description: 'Tools built around your team’s daily work, from document review to final approval.', image: 'software', accent: '#8fc6ff', act: 'Build', plate: 'vault' },
  { name: 'ERP & CRM', slug: 'erp-crm', lines: ['ERP & CRM.'], description: 'Orders, operations and customer relationships in one connected system.', image: 'enterprise', accent: '#ffd097', id: 'systems' },
  { name: 'HRMS & Payroll', slug: 'hrms-payroll', lines: ['HRMS', '& Payroll.'], description: 'Track attendance, calculate allowances and prepare payslips in one place.', image: 'payroll', accent: '#c7b0ff' },
  { name: 'AI Automation', slug: 'ai-integrations', lines: ['AI', 'Automation.'], description: 'Turn documents and unstructured data into automated workflows.', image: 'ai', accent: '#86e4d3' },
  { name: 'WhatsApp Automation', slug: 'whatsapp-automation', lines: ['WhatsApp', 'Automation.'], description: 'Orbita AI answers new enquiries on WhatsApp Business and steps aside when you reply.', image: 'dialogue', accent: '#83e1c7', act: 'Automate', plate: 'relay' },
  { name: 'Inventory Management', slug: 'inventory', lines: ['Inventory', 'Management.'], description: 'Scan deliveries and track every item from the warehouse shelf to dispatch.', image: 'commerce', accent: '#ffb07d', id: 'inventory' },
  { name: 'E-commerce', slug: 'e-commerce', lines: ['E-commerce.'], description: 'Connect your storefront, checkout and fulfilment so shoppers can follow every order.', image: 'store', accent: '#ffa682', id: 'commerce' },
  { name: 'Cloud Infrastructure', slug: 'cloud-deployment', lines: ['Cloud', 'Infrastructure.'], description: 'Cloud architecture, deployment and monitoring for your applications.', image: 'cloud', accent: '#88cfff' },
  { name: 'Maintenance & Support', slug: 'maintenance-support', lines: ['Maintenance', '& Support.'], description: 'Keep applications healthy with performance monitoring, bug fixes and tested updates.', image: 'care', accent: '#ffbc88', act: 'Scale', plate: 'ascent' },
]

export const logo = '/favicon.svg?v=us'
export const garageMontage = garage
export const michi = {
  symbol: '/film/michi-mark.webp',
  repository: 'https://github.com/Acrto3Hil3/Michi',
  description: 'MICHI turns requirements, decisions and architecture into a focused brief for your AI coding agent.',
}

export const projects = [
  {
    name: 'Kundan Jewelz', lines: ['Kundan Jewelz'], accent: '#d7bc89', light: '#24795c',
    description: 'A jewellery CRM and ERP connecting bridal bookings, workshop orders, payments and customer care.',
    image: 'kundan', alt: 'Kundan Jewelz showroom sign-in and staff roles', url: 'https://www.kundanjewellers.cloud/',
  },
  {
    name: 'Karma', lines: ['Karma'], accent: '#b3a5ff', light: '#705ac6',
    description: 'One inventory system for warehouse scanning, multichannel orders and returns.',
    image: 'karma', alt: 'Karma inventory system welcome page and sign-in', url: 'http://13.206.135.105/welcome',
  },
  {
    name: 'Gupta Spare Parts & Repair', lines: ['Gupta Spare', 'Parts & Repair'], accent: '#ffb77c', light: '#b45321',
    description: 'Gupta Garage turns a photo of a bill into an editable invoice, ready to share on WhatsApp.',
    image: 'gear', preview: garageMontage, alt: 'Gupta Garage · 14 app screens', url: null,
  },
  {
    name: 'Quantara', lines: ['Quantara'], accent: '#77caff', light: '#2762b6',
    description: 'Quantara brings market news, sentiment trends and connected companies into one research workspace.',
    image: 'quantara', preview: quantaraOverview, alt: 'Quantara platform overview', url: 'https://quantara.quantara-ai.workers.dev/',
    alternate: quantaraIntelligence, alternateLabel: 'News Intelligence Terminal',
  },
  {
    name: 'Audeyo', lines: ['Audeyo'], accent: '#c6c4ff', light: '#6653b4',
    description: 'A document management project by Utkarsh Soft Solutions.',
    image: 'leaves', alt: 'Abstract glass pages representing document management', url: null,
  },
  {
    name: 'Orbita AI', lines: ['Orbita AI'], accent: '#ffda98', light: '#9a622c',
    description: 'Rule-based WhatsApp Business replies for new customers. Saved contacts stay out of the automated flow.',
    image: 'orbita', alt: 'Orbita AI logo', url: null,
    repository: 'https://github.com/Acrto3Hil3/orbita-ai-whatsapp-automation',
  },
]

// The supplied 1280 × 853 sheet contains 14 differently sized panels.
// Each step uses the exact source bounds of its screen, not a uniform grid.
export const workflow = [
  ['Dashboard', 'Review sales, stock and recent invoices.', 235, 23, 229, 307],
  ['Invoice capture', 'Photograph the bill with the in-app camera.', 475, 23, 223, 307],
  ['Processing', 'The app extracts details from the photo.', 708, 23, 248, 307],
  ['Validation', 'Check the customer, items and prices before saving.', 968, 23, 297, 307],
  ['Inventory', 'Look up stock levels and prices for spare parts.', 268, 652, 285, 194],
  ['Analytics', 'Compare sales, customer counts and invoice values.', 565, 652, 379, 194],
] as const

export const chapters = [
  { id: 'overview', title: 'Overview' },
  { id: 'spark', title: 'The first spark' },
  { id: 'ideas', title: 'Our vision' },
  { id: 'services', title: 'Expertise & services' },
  ...services.map(s => ({ id: s.id ?? s.act?.toLowerCase() ?? s.image, title: s.name })),
  { id: 'showcase', title: 'Selected work' },
  ...projects.map((project, i) => ({ id: ['work', 'karma', 'gupta', 'quantara', 'audeyo', 'orbita-ai'][i], title: project.name })),
  { id: 'michi', title: 'MICHI' },
  { id: 'approach', title: 'Engineering approach' },
  { id: 'launch', title: 'From discovery to launch' },
  { id: 'reviews', title: 'Client feedback' },
  { id: 'signature', title: 'Utkarsh Soft Solutions' },
  { id: 'contact', title: 'Contact' },
]

export const scene = (id: string) => chapters.findIndex(chapter => chapter.id === id)
export const VISION = scene('ideas')
export const SERVICES = scene('web')
export const WORK = scene('work')
export const PRODUCT = scene('michi')
export const CONTACT = scene('contact')
export const two = (n: number) => String(n).padStart(2, '0')
export const clamp = (x: number, min = 0, max = 1) => Math.min(Math.max(x, min), max)
export const ease = (n: number) => n * n * (3 - 2 * n)

export type Panel = { type: 'project', index: number, alternate?: boolean } | { type: 'workflow' }
export type SceneActions = { go: (index: number) => void, open: (panel: Panel) => void }
