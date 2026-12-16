// Runs after `vite build`. Gives every sitemap route its own HTML file with that
// page's title, description, canonical, structured data and readable text, and
// writes /llms.txt. AI crawlers (GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot)
// don't run JavaScript, so without this they see an empty <div id="root">.
// React replaces the text inside #root as soon as the app starts.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createServer } from 'vite'

const site = 'https://utkarshsoftsolutions.vercel.app'
const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
const { offerings, cases, moreFaqs, pricingFaqs, ludhianaFaq, searchNames, serviceHead } = await vite.ssrLoadModule('/src/site/catalog.ts')
const { articles } = await vite.ssrLoadModule('/src/site/articles.ts')
const { email, phone } = await vite.ssrLoadModule('/src/story.ts')
await vite.close()

const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const name = 'Utkarsh Soft Solutions'
const about = 'Utkarsh Soft Solutions is a software development company in Ludhiana, Punjab, India. We build websites, custom software, ERP and CRM, billing and GST software, udhaari and khata software, inventory, HRMS and payroll, mobile apps, AI automation and WhatsApp automation, and run SEO and Google Ads, for businesses in Ludhiana, across Punjab and throughout India.'
const areas = 'Ludhiana, Khanna, Jagraon, Mandi Gobindgarh, Moga, Jalandhar, Phagwara, Chandigarh, Mohali and the rest of Punjab, plus clients anywhere in India.'
const label = (s) => searchNames[s.id] ?? s.name
const link = (path, text) => `<a href="${path}">${esc(text)}</a>`
const list = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`
const faq = (qs) => qs.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')
const faqLd = (qs) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: qs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) })
const services = list(offerings.map((s) => `${link(`/services/${s.id}`, `${label(s)} in Ludhiana`)}: ${esc(s.intro)}`))
const nav = `<nav>${[['/', 'Home'], ['/services', 'Services'], ['/software-company-ludhiana', 'Software company in Ludhiana'], ['/portfolio', 'Portfolio'], ['/pricing', 'Pricing'], ['/products', 'Products'], ['/about', 'About'], ['/faq', 'FAQ'], ['/insights', 'Insights'], ['/contact', 'Contact']].map(([p, t]) => link(p, t)).join(' · ')}</nav>`
const contact = `<h2>Contact</h2><p>${name}, Ludhiana, Punjab, India. Phone and WhatsApp: <a href="tel:${phone.replaceAll(' ', '')}">${esc(phone)}</a>. Email: <a href="mailto:${email}">${esc(email)}</a>.</p><p>Areas we serve: ${areas}</p>`
const plain = (h1, text = about) => ({ title: `${h1} | ${name}, Ludhiana`, h1, body: `<p>${esc(text)}</p>` })

function page(path) {
  const service = offerings.find((s) => path === `/services/${s.id}`)
  if (service) {
    const head = serviceHead(service)
    return {
      ...head, h1: `${label(service)} in Ludhiana`,
      body: `<p>${esc(service.intro)}</p><p>${esc(service.benefits)}</p><p>Based in Ludhiana, Punjab. Serving businesses across India.</p>`
        + `<h2>What you get</h2>${list(service.deliverables.map(esc))}<h2>Features</h2>${list(service.features.map(esc))}`
        + `<h2>Scope and cost</h2><p>${esc(service.scope)}. Cost depends on: ${esc(service.costDrivenBy)}</p><h2>Questions</h2>${faq(service.faq)}`,
      ld: [{ '@context': 'https://schema.org', '@type': 'Service', name: label(service), serviceType: label(service), description: service.intro, url: site + path,
        areaServed: ['Ludhiana', 'Punjab', 'India'], provider: { '@type': 'ProfessionalService', name, url: `${site}/`, telephone: phone } }, faqLd(service.faq)],
    }
  }
  const work = cases.find((c) => path === `/portfolio/${c.slug}`)
  if (work) return { title: `${work.name}: ${work.kind} | ${name}, Ludhiana`, description: work.note, h1: work.name,
    body: `<p>${esc(work.kind)}. ${esc(work.note)}</p>${work.challenge ? `<h2>Challenge</h2><p>${esc(work.challenge)}</p>` : ''}<h2>Solution</h2><p>${esc(work.solution)}</p>${work.features ? `<h2>Features</h2>${list(work.features.map(esc))}` : ''}` }
  const article = articles.find((a) => path === `/insights/${a.slug}`)
  if (article) return { title: `${article.title} | ${name}`, description: article.intro, h1: article.title,
    body: `<p>${esc(article.intro)}</p>${article.sections.map(([h, t]) => `<h2>${esc(h)}</h2><p>${esc(t)}</p>`).join('')}` }
  switch (path) {
    case '/': return { h1: `${name}: Software Development Company in Ludhiana`, body: `<p>${esc(about)}</p><h2>Services</h2>${services}` }
    case '/services': return { title: `Software Development Services in Ludhiana | ${name}`, h1: 'Software development services in Ludhiana', body: services }
    case '/software-company-ludhiana': return { title: `Software & IT Company in Ludhiana | ${name}`, h1: 'Software company in Ludhiana',
      body: `<p>${esc(about)}</p><h2>What we build for Ludhiana businesses</h2>${services}<h2>Questions</h2>${faq(ludhianaFaq)}`, ld: [faqLd(ludhianaFaq)] }
    case '/faq': return { title: `FAQ | ${name}, Ludhiana`, h1: 'Frequently asked questions', body: faq([...moreFaqs, ...pricingFaqs, ...ludhianaFaq]), ld: [faqLd([...moreFaqs, ...pricingFaqs, ...ludhianaFaq])] }
    case '/pricing': return { title: `Pricing | ${name}, Ludhiana`, h1: 'Pricing', body: `<p>Every project gets a fixed written quote after we agree the scope.</p>${faq(pricingFaqs)}` }
    case '/portfolio': return { title: `Portfolio | ${name}, Ludhiana`, h1: 'Portfolio', body: list(cases.map((c) => `${link(`/portfolio/${c.slug}`, c.name)}: ${esc(c.kind)}. ${esc(c.note)}`)) }
    case '/insights': return { title: `Insights | ${name}, Ludhiana`, h1: 'Insights', body: list(articles.map((a) => `${link(`/insights/${a.slug}`, a.title)}: ${esc(a.intro)}`)) }
    case '/about': return plain('About')
    case '/contact': return plain('Contact', `Start a project with ${name} in Ludhiana. Call or WhatsApp ${phone}, or email ${email}.`)
    case '/products': return plain('Products')
    case '/products/michi': return plain('MICHI', cases.find((c) => c.slug === 'michi')?.note)
    case '/testimonials': return plain('Testimonials & Google Reviews')
    case '/privacy-policy': return plain('Privacy Policy')
    case '/terms': return plain('Terms')
  }
  return plain(path)
}

const html = readFileSync('dist/index.html', 'utf8')
const need = (re) => { if (!re.test(html)) throw new Error(`route-html: ${re} not found in dist/index.html`); return re }
const tags = {
  title: need(/<title>[^<]*<\/title>/), description: need(/<meta name="description" content="[^"]*" \/>/),
  ogTitle: need(/<meta property="og:title" content="[^"]*" \/>/), ogDescription: need(/<meta property="og:description" content="[^"]*" \/>/),
  canonical: need(/<link rel="canonical" href="[^"]*" \/>/), ogUrl: need(/<meta property="og:url" content="[^"]*" \/>/), root: need(/<div id="root"><\/div>/),
}
// Visually hidden until React replaces it; shown in full when JavaScript is off.
const style = '<style>.prerender{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}</style>'
  + '<noscript><style>.prerender{position:static;width:auto;height:auto;overflow:visible;clip-path:none;white-space:normal;padding:2rem;color:#eee;font-family:sans-serif}</style></noscript>'

function render(path) {
  const p = page(path)
  const url = site + path
  let out = html
  if (p.title) out = out.replace(tags.title, `<title>${esc(p.title)}</title>`).replace(tags.ogTitle, `<meta property="og:title" content="${esc(p.title)}" />`)
  if (p.description) out = out.replace(tags.description, `<meta name="description" content="${esc(p.description)}" />`).replace(tags.ogDescription, `<meta property="og:description" content="${esc(p.description)}" />`)
  out = out.replace(tags.canonical, `<link rel="canonical" href="${url}" />`).replace(tags.ogUrl, `<meta property="og:url" content="${url}" />`)
  const ld = (p.ld ?? []).map((d) => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`).join('')
  out = out.replace('</head>', `${style}${ld}</head>`)
  return out.replace(tags.root, `<div id="root"><div class="prerender">${nav}<main><h1>${esc(p.h1)}</h1>${p.body}${contact}</main></div></div>`)
}

const paths = [...readFileSync('public/sitemap.xml', 'utf8').matchAll(/<loc>https:\/\/utkarshsoftsolutions\.vercel\.app(\/[^<]*)<\/loc>/g)].map((m) => m[1])
for (const path of paths) {
  const dir = path === '/' ? 'dist' : `dist${path}`
  mkdirSync(dir, { recursive: true })
  writeFileSync(`${dir}/index.html`, render(path))
}

writeFileSync('dist/llms.txt', `# ${name}

> Software development company in Ludhiana, Punjab, India. Websites, custom software, ERP and CRM, billing and GST software, udhaari and khata software, inventory, HRMS and payroll, mobile apps, AI automation, WhatsApp automation, SEO and Google Ads.

${about}

## Services
${offerings.map((s) => `- [${label(s)} in Ludhiana](${site}/services/${s.id}): ${s.intro}`).join('\n')}

## Key pages
- [Software company in Ludhiana](${site}/software-company-ludhiana): who we are, what we build for Ludhiana businesses, areas served
- [All services](${site}/services)
- [Portfolio](${site}/portfolio): ${cases.map((c) => c.name).join(', ')}
- [FAQ](${site}/faq)
- [Contact](${site}/contact)

## Contact
- Location: Ludhiana, Punjab, India (serves clients across India)
- Phone and WhatsApp: ${phone}
- Email: ${email}
- Areas served: ${areas}
`)
console.log(`route-html: wrote ${paths.length} pages and llms.txt`)
