import { useLayoutEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { Link, Navigate, Route, Routes, useLocation, useParams, useSearchParams } from 'react-router-dom'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, Check, Expand, Facebook, Instagram, Linkedin, Mail, MessageCircle, Phone, Plus, Search, X } from 'lucide-react'
import { Brand, SiteHeader } from '../components/SiteHeader'
import { ServiceArt } from '../components/ServiceArt'
import { Backdrop } from '../components/Backdrop'
import { Overlay } from '../components/Overlay'
import { warmFrame } from '../film/media'
import { email, linkedin, michi, phone, projects, two, type Panel } from '../story'
import { approach, cases, extraLinks, moreFaqs, offerings, pricingFaqs, primaryLinks, socials, type Question, type ProjectRecord, type Service } from './catalog'
import packageTerms from './package-terms.json'
import { articles } from './articles'
import { Enquiry } from './Enquiry'

const accent = (color: string) => ({ '--tone': color }) as CSSProperties
const outside = { target: '_blank', rel: 'noreferrer' }
const mail = `mailto:${email}`
const telephone = `tel:${phone.replaceAll(' ', '')}`

function Eyebrow({ children }: { children: ReactNode }) {
  return <div className="eyebrow flex items-center"><i className="beam" />{children}</div>
}
function Heading({ children }: { children: ReactNode }) {
  return <h1 className="site-heading">{children}<span className="point" aria-hidden="true">.</span></h1>
}
function Back({ to, children }: { to: string; children: ReactNode }) {
  return <Link className="backlink" to={to}><ArrowLeft size={15} /> {children}</Link>
}
function Start({ id, children }: { id?: string; children?: ReactNode }) {
  return <Link className="pill solid-pill" to={id ? `/contact?service=${id}` : '/contact'}>{children ?? 'Start a Project'} <ArrowUpRight /></Link>
}
function Artwork({ name, animated = false }: { name: string; animated?: boolean }) {
  return <div className={`sculpture form-${name}`} aria-hidden={name !== 'michi' && name !== 'orbita'}>
    {animated ? <ServiceArt key={name} name={name} /> : <img src={`/film/${name}.webp`} alt={name === 'orbita' ? 'Orbita AI logo' : ''} />}
    {name === 'michi' && <img className="michi-symbol" src={michi.symbol} width="920" height="772" alt="MICHI symbol" />}
  </div>
}
function Socials() {
  return <div className="socials flex items-center">
    <a href={socials.instagram} {...outside} className="round" aria-label="Instagram @utkarshsoftsolutions"><Instagram /></a>
    <a href={linkedin} {...outside} className="round" aria-label="LinkedIn"><Linkedin /></a>
    <a href={socials.facebook} {...outside} className="round" aria-label="Facebook"><Facebook /></a>
    <a href={socials.whatsapp} {...outside} className="round" aria-label="WhatsApp"><MessageCircle /></a>
  </div>
}
function Footer({ simple }: { simple: boolean }) {
  const { pathname } = useLocation()
  const specialty = offerings.find(s => `/services/${s.id}` === pathname)
  return <footer className="site-footer">
    {!simple && <div className="outro">
      <img src="/film/tides.webp" alt="" loading="lazy" />
      <div className="wrap">
        <h2>Let’s Build Something<br /><span className="ice">Extraordinary.</span></h2>
        <Start id={specialty?.id} />
      </div>
    </div>}
    <div className="wrap foot-body">
      <div className="foot-main"><Brand /><a href={mail}>{email}</a><a href={telephone}>{phone}</a><Socials /></div>
      <nav aria-label="Sitemap">
        <div>{primaryLinks.slice(0, 3).map(([text, to]) => <Link to={to} key={to}>{text}</Link>)}<Link to="/pricing">Pricing & Packages</Link></div>
        <div>{primaryLinks.slice(4).map(([text, to]) => <Link to={to} key={to}>{text}</Link>)}<Link to="/testimonials">Testimonials & Reviews</Link><Link to="/insights">Insights / Blog</Link></div>
        <div><Link to="/contact">Contact</Link><Link to="/faq">FAQ</Link><Link to="/software-company-ludhiana">Software Company in Ludhiana</Link><Link to="/contact?quote=1">Get a Quote <ArrowUpRight size={14} /></Link></div>
      </nav>
    </div>
    <div className="wrap colophon"><div>© 2026 Utkarsh Soft Solutions</div>
      {extraLinks.slice(-2).map(([t, to]) => <Link to={to} key={to}>{t}</Link>)}
      <button onClick={() => window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}>Back to top <ArrowUp size={14} /></button>
    </div>
  </footer>
}

function Questions({ items }: { items: Question[] }) {
  return <div className="disclosures">{items.map(([q, a]) => <details key={q}><summary>{q}<Plus /></summary><p>{a}</p></details>)}</div>
}
function FAQBlock({ items }: { items: Question[] }) {
  return <section className="slice split-section">
    <div><Eyebrow>FAQ</Eyebrow><h2>Good to know.</h2><Link to="/faq" className="sub-action">Search all FAQs <ArrowUpRight /></Link></div>
    <Questions items={items} />
  </section>
}
function ImageHero({ label, title, text, image, children }: { label: ReactNode; title: ReactNode; text: string; image: string; children?: ReactNode }) {
  return <div className="image-hero">
    <div className="intro">{label}<Heading>{title}</Heading><p className="lead">{text}</p>{children}</div>
    <Artwork name={image} animated />
  </div>
}
function Filters({ list, active, set }: { list: string[]; active: string; set: (v: string) => void }) {
  return <div className="filters" role="group" aria-label="Filter by category">{list.map(group => <button key={group} aria-pressed={group === active} onClick={() => set(group)}>{group}</button>)}</div>
}
function Services() {
  const [filter, setFilter] = useState('All')
  const [focus, setFocus] = useState(offerings[0])
  const shown = offerings.filter(s => filter === 'All' || s.group === filter)
  const current = shown.includes(focus) ? focus : shown[0]
  return <div className="wrap service-directory" style={accent(current.color)}>
    <div className="service-environment"><Backdrop key={current.image} name={current.image} /></div>
    <section>
      <div className="intro">
        <Eyebrow>Our expertise</Eyebrow><Heading>Services</Heading>
        <p className="lead">From a first website to the systems behind an entire business. Choose the work you need.</p>
      </div>
      <Filters active={filter} set={setFilter} list={['All', ...new Set(offerings.map(s => s.group))]} />
      <div className="service-links">
        {shown.map(s => <Link to={`/services/${s.id}`} onFocus={() => setFocus(s)} onMouseEnter={() => setFocus(s)} key={s.id} className={s === current ? 'is-lit' : ''}>
          <span>{two(offerings.indexOf(s) + 1)}</span>{s.name}<ArrowUpRight />
        </Link>)}
      </div>
      <Link className="link-action" to="/pricing">Pricing & Packages <ArrowRight /></Link>
    </section>
    <aside className="service-canvas">
      <Artwork name={current.image} animated />
      <div className="preview-copy" key={current.name}>
        <h2>{current.name}</h2><p>{current.intro}</p>
        <Link className="sub-action" to={`/services/${current.id}`}>Explore service <ArrowUpRight /></Link>
      </div>
    </aside>
  </div>
}

function CheckList({ items }: { items: string[] }) {
  return <ul className="checklist">{items.map(s => <li key={s}><Check size={17} />{s}</li>)}</ul>
}
function ServicePage() {
  const { slug } = useParams()
  const service = offerings.find(s => s.id === slug)
  if (!service) return <Missing />
  const related = cases.filter(c => service.work.includes(c.slug))
  return <div className="wrap service-detail" style={accent(service.color)}>
    <Backdrop name={service.image} />
    <ImageHero label={<Back to="/services">All services</Back>} title={service.name} text={service.intro} image={service.image}>
      <p>Based in <Link to="/software-company-ludhiana">Ludhiana, Punjab</Link>. Serving businesses across India.</p>
      <div className="actions"><Start id={slug}>Enquire about this service</Start><Link className="sub-action" to={`/pricing?service=${slug}`}>Pricing & Packages <ArrowRight /></Link></div>
    </ImageHero>
    <section className="slice service-outline">
      <div><Eyebrow>Benefits</Eyebrow><h2>{service.benefits}</h2></div>
      <div><h3>Deliverables</h3><CheckList items={service.deliverables} /></div>
      <div><h3>Feature options</h3><CheckList items={service.features} /></div>
    </section>
    <section className="slice split-section">
      <div><Eyebrow>Portfolio</Eyebrow><h2>Related work.</h2></div>
      <div className="related-links">{related.length ? related.map(c => <Link key={c.slug} to={`/portfolio/${c.slug}`}><div>{c.name}<small>{c.kind}</small></div><ArrowUpRight /></Link>) : <><p>No public case study is available for this service yet.</p><Link to="/portfolio">Explore the portfolio <ArrowUpRight /></Link></>}</div>
    </section>
    <FAQBlock items={service.faq} />
  </div>
}

function Pricing() {
  const [params] = useSearchParams()
  const [current, setCurrent] = useState<Service>(offerings.find(s => s.id === params.get('service')) ?? offerings[0])
  const published = packageTerms[current.id as keyof typeof packageTerms]
  const select = (id: string) => setCurrent(offerings.find(s => s.id === id) ?? offerings[0])
  return <div className="wrap price-page" style={accent(current.color)}>
    <Backdrop key={current.image} name={current.image} />
    <div className="short-intro intro">
      <Eyebrow>Project planning</Eyebrow><Heading>Pricing & <span className="ice">packages</span></Heading>
      <p className="lead">Choose a service to see what shapes a quote. Prices, timelines and payment terms are agreed for each project.</p>
      <a href="#budget" className="sub-action">Jump to budget enquiry <ArrowDown /></a>
    </div>
    <section className="packages" aria-label="Service packages">
      <div className="price-selector">
        <h2>Choose a service</h2>
        <select value={current.id} onChange={e => select(e.target.value)} aria-label="Package category">{offerings.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select>
        {offerings.map(s => <button key={s.id} aria-pressed={s === current} onClick={() => setCurrent(s)}>{s.name}<ArrowRight size={16} /></button>)}
      </div>
      <div className="offer" aria-live="polite"><div key={current.id}>
        <Artwork name={current.image} animated />
        <Eyebrow>{current.name}</Eyebrow>
        <h3>{current.scope}</h3>
        <CheckList items={current.deliverables} />
        <p><span>Quote factors: </span>{current.costDrivenBy}</p>
        <dl>{[['Price', published?.price || (current.custom ? 'Custom quote' : 'On request')], ['Timeline', published?.timeline || 'To be agreed'], ['Terms', published?.terms || 'Not published']].map(([title,value]) => <div key={title}><dt>{title}</dt><dd>{value}</dd></div>)}</dl>
        <div className="actions"><a href="#budget" className="pill solid-pill">Request a quote <ArrowDown /></a><Link to={`/services/${current.id}`} className="sub-action">View service <ArrowUpRight /></Link></div>
      </div></div>
    </section>
    <section className="slice split-section budget" id="budget">
      <div><Eyebrow>Get a quote</Eyebrow><h2>Budget enquiry.</h2><p className="lead">Tell us your range or write “unsure”. You can add target dates and terms for discussion. These are preferences, not a commitment.</p></div>
      <Enquiry quote service={current.id} onService={select} />
    </section>
    <FAQBlock items={pricingFaqs} />
  </div>
}

function CaseVisual({ item }: { item: ProjectRecord }) {
  const source = item.capture === undefined ? null : projects[item.capture]
  return <div className={`case-image show-${item.image}`}>
    {source && (source.url || source.preview) ? <div className="capture-frame">
      <img src={source.preview ?? `/film/${item.image}.webp`} alt={source.alt} />
      {source.alternate && <img className="second-wide" src={source.alternate} alt={source.alternateLabel} />}
    </div> : <Artwork name={item.image} />}
  </div>
}
function Portfolio() {
  return <div className="wrap work-page">
    <div className="work-lead intro">
      <div><Eyebrow>Portfolio</Eyebrow><Heading>Selected <span className="ice">work</span></Heading></div>
      <p className="lead">Seven projects spanning showroom software, WhatsApp automation and developer tools.</p>
    </div>
    <div className="gallery">{cases.map((item, i) => <Link to={`/portfolio/${item.slug}`} key={item.slug} className="folio-item" style={accent(item.accent)}>
      <CaseVisual item={item} />
      <div className="caption"><span>{two(i+1)}</span><div><h2>{item.name}</h2><p>{item.kind}</p></div><span className="round"><ArrowUpRight /></span></div>
    </Link>)}</div>
  </div>
}
function CasePage() {
  const { slug } = useParams()
  const [panel, setPanel] = useState<Panel | null>(null)
  const item = cases.find(c => c.slug === slug)
  if (!item) return <Missing />
  const source = item.capture === undefined ? null : projects[item.capture]
  const repository = item.slug === 'michi' ? michi.repository : source?.repository
  const next = cases[(cases.indexOf(item) + 1) % cases.length]
  const service = offerings.find(s => item.specialty ? s.id === item.specialty : s.work.includes(item.slug))
  const fields: [string,ReactNode][] = [
    ['Challenge', item.challenge], ['Solution', item.solution],
    ['Features', item.features && <CheckList items={item.features} />],
    ['Technology', item.tech?.join('  ·  ')], ['Results', item.result],
  ]
  return <article className="wrap case-page" style={accent(item.accent)}>
    <Back to="/portfolio">All projects</Back>
    <div className="case-intro intro">
      <div><Eyebrow>{item.kind}</Eyebrow><Heading>{item.name}</Heading><p className="lead">{item.note}</p>
        <div className="actions">
          {source?.url && <a href={source.url} {...outside} className="pill outline-pill">Visit live project <ArrowUpRight /></a>}
          {item.slug === 'michi' && <Link to="/products/michi" className="pill outline-pill">Product details <ArrowRight /></Link>}
          {repository && <a href={repository} {...outside} className={service ? 'pill outline-pill' : 'sub-action'}>View on GitHub <ArrowUpRight /></a>}
          {item.slug === 'gupta-spare-parts' && <button onClick={() => setPanel({ type: 'workflow' })} className="pill outline-pill">View workflow <ArrowRight /></button>}
          {service && <Link className="sub-action" to={`/services/${service.id}`}>{service.name} <ArrowRight /></Link>}
        </div>
      </div>
      <figure>
        {source?.url || source?.preview ? <button className="case-open" aria-label={`Enlarge ${item.name} screenshot`} onClick={() => setPanel({ type: 'project', index: item.capture! })}><CaseVisual item={item} /><span className="round"><Expand /></span></button> : <CaseVisual item={item} />}
        <figcaption>{source?.alt ?? (item.slug === 'michi' ? 'MICHI · Product symbol' : 'Project artwork · No public screenshot available.')}
        {source?.alternate && <button onClick={() => setPanel({ type: 'project', index: item.capture!, alternate: true })}>{source.alternateLabel} <Expand size={13} /></button>}</figcaption>
      </figure>
    </div>
    <section className="split-section slice">
      <div><Eyebrow>Case study</Eyebrow><h2>Inside the project.</h2></div>
      <dl className="case-details">{fields.map(([key, value]) => value && <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
    </section>
    <Link to={`/portfolio/${next.slug}`} className="next-work"><span>Next project</span>{next.name} <ArrowRight /></Link>
    {panel && <Overlay panel={panel} close={() => setPanel(null)} />}
  </article>
}

function Products({ detail = false }: { detail?: boolean }) {
  return <div className="wrap products-page" style={accent('#ffb58e')}>
    <div className="product-intro intro">
      <Artwork name="michi" />
      <div>
        {detail ? <Back to="/products">Products</Back> : <Eyebrow>Our products</Eyebrow>}
        <h1 className="site-heading">MICHI</h1>
        <p className="lead">{michi.description} Work locally in VS Code or the terminal.</p>
        <div className="actions">{detail ? <Start id="michi">Ask about MICHI</Start> : <Link className="pill solid-pill" to="/products/michi">Explore MICHI <ArrowRight /></Link>}
          {detail ? <a href="#resources" className="sub-action">Resources <ArrowDown /></a> : <Link to="/portfolio/michi" className="sub-action">Project overview <ArrowUpRight /></Link>}
        </div>
      </div>
    </div>
    {detail && <section id="resources" className="slice split-section">
      <div><Eyebrow>Product resources</Eyebrow><h2>Inside MICHI.</h2>
        <a className="sub-action" href={michi.repository} {...outside}>View on GitHub <ArrowUpRight /></a>
      </div>
      <Questions items={[
        ['Purpose', 'Describe what you want to build. MICHI asks about scope and constraints, records your decisions and prepares instructions for the coding agent you already use.'],
        ['Capabilities', 'MICHI selects relevant files, requirements and decisions for each task. It can explain why a decision was made and show what a change would affect.'],
        ['VS Code and the CLI', 'The extension detects coding agents in your project and previews the files it will write. In the terminal, run michi init to set up a project and michi status to see what needs attention.'],
        ['Project memory', 'MICHI stores requirements, decisions and architecture in plain text in the local .michi/ folder. That context stays with the project between sessions.'],
        ['Verification', 'Your coding agent implements the task. MICHI tracks evidence such as tests, lint and build checks so you can review the work against the original brief.'],
      ]} />
    </section>}
  </div>
}

function About() {
  return <div className="wrap about-page">
    <div className="about-top intro">
      <div><Eyebrow>About us</Eyebrow><Heading>Utkarsh<br /><span className="ice">Soft Solutions</span></Heading>
        <p className="lead">We build digital products and business systems, from the first customer interaction to the work that happens after an order.</p>
        <Link className="sub-action" to="/services">Our capabilities <ArrowRight /></Link>
      </div>
      <figure><img src="/film/subhash.webp" alt="Subhash Yadav" width="690" height="690" /><figcaption>Subhash Yadav<span>Founder & CTO</span></figcaption></figure>
    </div>
    <section className="slice founder-quote"><Eyebrow>From the founder</Eyebrow><blockquote>“We don’t just build software. We build technology that helps businesses grow, automate and innovate.”</blockquote><cite>Subhash Yadav</cite></section>
    <section className="slice split-section purpose"><h2>Our mission.</h2><div><p>Utkarsh Soft Solutions is a software development company based in Ludhiana, Punjab. Our mission: make useful software and AI accessible to more businesses. We start with how people work, then design tools that fit the job.</p>
      <p>Our capabilities span web and mobile development, ERP and CRM, inventory, commerce, payroll, automation, cloud deployment and support.</p>
      <Link to="/portfolio" className="sub-action">See the work <ArrowUpRight /></Link></div>
    </section>
    <section className="slice split-section process" id="approach">
      <div><Eyebrow>Our approach</Eyebrow><h2>How we build.</h2><Artwork name="assembly" /></div>
      <ol>{approach.map(([label, text], i) => <li key={label}><span>{two(i+1)}</span><div><h3>{label}</h3><p>{text}</p></div></li>)}</ol>
    </section>
  </div>
}

function Reviews() {
  return <div className="wrap reviews-page" style={accent('#86e5d3')}>
    <ImageHero label={<Eyebrow>Client feedback</Eyebrow>} title={<>Testimonials &amp; Google reviews</>} image="dialogue" text="We don’t have any verified testimonials published here. Use Google to look up Utkarsh Soft Solutions and check reviews at their source.">
      <div className="actions"><a href={socials.google} {...outside} className="pill solid-pill">Find reviews on Google <ArrowUpRight /></a></div>
    </ImageHero>
    <section className="slice split-section purpose"><h2>Worked with us?</h2><div><p>You can send feedback privately by email. This site doesn’t accept public reviews or display a live Google rating.</p><a href={`${mail}?subject=Project%20feedback`} className="sub-action">Email feedback <ArrowUpRight /></a></div></section>
  </div>
}

function Contact() {
  const [params] = useSearchParams()
  const quote = params.has('quote')
  const id = params.get('service') || undefined
  return <div className="wrap contact-page">
    <div className="intro">
      <Eyebrow>Contact</Eyebrow><Heading>{quote ? <>Get a <span className="ice">Quote</span></> : id === 'michi' ? <>Ask about <span className="ice">MICHI</span></> : <>Start a <span className="ice">Project</span></>}</Heading>
      <p className="lead">Tell us what you have in mind, or reach us directly. Based in Ludhiana, Punjab, India.</p>
      <div className="channels">
        <a href={mail}><Mail />{email}</a><a href={telephone}><Phone />{phone}</a>
        <a href={socials.whatsapp} {...outside}><MessageCircle />Chat on WhatsApp <ArrowUpRight /></a>
        <a href={socials.instagram} {...outside}><Instagram />@utkarshsoftsolutions <ArrowUpRight /></a>
      </div>
      <div className="contact-social"><a href={linkedin} {...outside}>LinkedIn <ArrowUpRight /></a><a href={socials.facebook} {...outside}>Facebook <ArrowUpRight /></a></div>
    </div>
    <Enquiry service={id} quote={quote} />
    <img src="/film/tides.webp" alt="" className="contact-wave" />
  </div>
}

const questions = [
  ...moreFaqs.map(pair => ({ category: 'General', pair, topic: '' })),
  ...pricingFaqs.map(pair => ({ category: 'Pricing', pair, topic: 'budget packages' })),
  ...offerings.flatMap(service => service.faq.map(pair => ({ category: 'Services', pair, topic: service.name }))),
]
function FAQ() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All')
  const words = query.trim().toLowerCase().split(/\s+/)
  const results = questions.filter(({ category, pair, topic }) => (filter === 'All' || category === filter) && words.every(word => `${pair.join(' ')} ${topic}`.toLowerCase().includes(word)))
  return <div className="wrap faq-page">
    <div className="intro">
      <Eyebrow>FAQ</Eyebrow><Heading>Frequently asked <span className="ice">questions</span></Heading>
      <div className="searchbar"><Search /><input type="search" aria-label="Search FAQs" placeholder="Search services, pricing, support…" value={query} onChange={e => setQuery(e.target.value)} />{query && <button aria-label="Clear search" onClick={() => setQuery('')}><X size={19} /></button>}</div>
      <Filters active={filter} set={setFilter} list={['All', 'General', 'Pricing', 'Services']} />
      <Link className="sub-action" to="/contact">Ask a question <ArrowUpRight /></Link>
    </div>
    <div><p className="result-count" aria-live="polite">{results.length} {results.length === 1 ? 'question' : 'questions'}</p>
      {results.length ? <Questions items={results.map(r => r.pair)} /> : <div className="nothing">No matches. Try a broader topic or <button onClick={() => { setQuery('');setFilter('All') }}>clear all filters</button>.</div>}
    </div>
  </div>
}

function Insights() {
  return <div className="wrap journal-page">
    <div className="intro work-lead">
      <div><Eyebrow>Engineering blog</Eyebrow><Heading>Insights</Heading></div>
      <p className="lead">Practical notes on building software, shaping a brief and improving everyday operations.</p>
    </div>
    <div>{articles.map(article => <Link className="journal-line" to={`/insights/${article.slug}`} key={article.slug}>
      <Artwork name={article.image} /><div><span>{article.category}</span><h2>{article.title}</h2></div><span className="round"><ArrowUpRight /></span>
    </Link>)}</div>
  </div>
}
function ArticlePage() {
  const { slug } = useParams()
  const article = articles.find(a => a.slug === slug)
  if (!article) return <Missing />
  return <article className="wrap reading">
    <Back to="/insights">All insights</Back>
    <div className="article-head intro"><span>{article.category}</span><Heading>{article.title}</Heading><p className="lead">{article.intro}</p></div>
    <div className="article-art"><Artwork name={article.image} /></div>
    <div className="prose">{article.sections.map(([title, text]) => <section key={title}><h2>{title}</h2><p>{text}</p></section>)}
    <Link className="link-action" to={`/services/${article.related}`}>Explore {offerings.find(s => s.id === article.related)?.name} <ArrowRight /></Link></div>
  </article>
}
function Legal({ privacy }: { privacy?: boolean }) {
  const content = privacy ? [
    ['Your enquiry', 'The form prepares a message in your browser. It does not submit your brief directly to Utkarsh Soft Solutions. You choose what to send and complete the action in your email app or WhatsApp. Please leave out passwords, private customer data and payment information.'],
    ['External services', 'Email, WhatsApp, Google, social platforms and linked project websites operate under their own policies. The hosting or preview platform may process site usage and technical data.'],
    ['Policy details', 'A formal privacy policy, retention periods, data processing terms and an effective date have not been published. Contact us before sharing information if you need these details.'],
  ] : [
    ['Enquiries and pricing', 'The package descriptions help you discuss a scope. Preparing an enquiry does not order a service or confirm a price, delivery date or agreement.'],
    ['Third-party websites', 'Project links lead to separate services. A public page does not grant access to restricted areas or customer accounts.'],
    ['Contract details', 'Formal terms, payment conditions, ownership provisions, cancellation terms, governing law and an effective date are not published here. Please request the applicable terms before starting a project.'],
  ]
  return <div className="wrap reading legal">
    <div className="intro article-head"><Eyebrow>Website information</Eyebrow><Heading>{privacy ? 'Privacy Policy' : 'Terms'}</Heading><p className="lead">This page explains how the website works. {privacy ? 'The full policy is pending publication.' : 'The full terms are pending publication.'}</p></div>
    <div className="prose">{content.map(([title,text]) => <section key={title}><h2>{title}</h2><p>{text}</p></section>)}<a className="sub-action" href={mail}>{email} <ArrowUpRight /></a></div>
  </div>
}
// Names people actually type into Google, used for page titles and the Ludhiana page.
const searchNames: Record<string, string> = {
  'web-development': 'Website Development', 'mobile-apps': 'Android & Mobile App Development',
  'custom-software': 'Custom Software Development', 'erp-crm': 'ERP & CRM Software',
  'inventory': 'Inventory Management Software', 'e-commerce': 'E-commerce Website Development',
  'hrms-payroll': 'HRMS & Payroll Software', 'ai-integrations': 'AI Automation & Integrations',
  'whatsapp-automation': 'WhatsApp Automation', 'cloud-deployment': 'Cloud Deployment & Hosting',
  'maintenance-support': 'Software Maintenance & Support',
  'billing-gst': 'Billing & GST Software', 'udhaari-khata': 'Udhaari & Khata Software',
  'seo-google-ads': 'SEO & Google Ads Services',
}
const ludhianaFaq: Question[] = [
  ['Are you a software company in Ludhiana?', 'Yes. Utkarsh Soft Solutions is based in Ludhiana, Punjab, and works with businesses in Ludhiana, across Punjab and the rest of India.'],
  ['How much does a website or software project cost in Ludhiana?', 'It depends on scope. A business website, an e-commerce store and a full ERP are very different amounts of work. We give a fixed written quote after a short conversation about what you need.'],
  ['Can you automate WhatsApp for my business?', 'Yes. We set up WhatsApp Business automation that answers common enquiries, collects order details and hands the chat to you when a person is needed.'],
  ['What is business automation?', 'Replacing repeated manual work, such as re-typing orders, sending reminders, updating stock or preparing reports, with software that does it for you. We often combine it with AI for reading documents and answering questions.'],
  ['Do you build custom software or sell ready-made software?', 'We build custom software around how your business works, including ERP, CRM, inventory, billing, HRMS and payroll, and we hand over the source code.'],
  ['Do you support the software after launch?', 'Yes. We offer maintenance and support plans for fixes, updates, hosting and new features.'],
]
function Ludhiana() {
  return <div className="wrap service-detail">
    <ImageHero label={<Eyebrow>Ludhiana, Punjab</Eyebrow>} title={<>Software Company <span className="ice">in Ludhiana</span></>}
      text="Utkarsh Soft Solutions is an IT and software development company in Ludhiana. We build websites, custom software, ERP, mobile apps, AI automation and WhatsApp automation for businesses in Ludhiana, across Punjab and throughout India." image="enterprise">
      <div className="actions"><Start>Start a project</Start><a className="sub-action" href={socials.whatsapp} {...outside}>WhatsApp us <ArrowUpRight /></a></div>
    </ImageHero>
    <section className="slice split-section">
      <div><Eyebrow>Services</Eyebrow><h2>What we build for Ludhiana businesses.</h2></div>
      <div className="related-links">{offerings.map(s => <Link key={s.id} to={`/services/${s.id}`}><div>{searchNames[s.id] ?? s.name} in Ludhiana<small>{s.intro}</small></div><ArrowUpRight /></Link>)}</div>
    </section>
    <section className="slice split-section">
      <div><Eyebrow>Business automation</Eyebrow><h2>Less manual work, fewer mistakes.</h2></div>
      <div className="prose">
        <p>Many Ludhiana manufacturers, traders and shops still run on registers, Excel sheets and phone calls. We replace that with software that fits the way you already work: stock and orders in one place, GST-ready billing, payroll for your staff, and dashboards you can open on your phone.</p>
        <p>With AI automation and WhatsApp automation, routine customer questions, order details and reminders are handled automatically, so your team spends time on the work that needs a person.</p>
        <p>We work with manufacturing and auto parts units, hosiery and textile businesses, cycle and cycle-parts makers, wholesalers and distributors, retailers and jewellers, schools, clinics and service businesses.</p>
      </div>
    </section>
    <section className="slice split-section">
      <div><Eyebrow>Areas we serve</Eyebrow><h2>Ludhiana, Punjab and across India.</h2></div>
      <div className="prose"><p>Ludhiana, Khanna, Jagraon, Mandi Gobindgarh, Moga, Jalandhar, Phagwara, Chandigarh, Mohali and the rest of Punjab, plus clients anywhere in India and abroad. Call <a href={telephone}>{phone}</a> or email <a href={mail}>{email}</a>.</p></div>
    </section>
    <section className="slice split-section">
      <div><Eyebrow>FAQ</Eyebrow><h2>Questions from Ludhiana businesses.</h2></div>
      <Questions items={ludhianaFaq} />
    </section>
  </div>
}

function Missing() {
  return <div className="wrap short-intro intro"><Eyebrow>404</Eyebrow><Heading>Page not found</Heading><Link to="/" className="sub-action">Return to the film <ArrowRight /></Link></div>
}

const scenery: Record<string, string> = { '/about':'assembly', '/insights':'leaves', '/products':'sky', '/products/michi':'sky', '/faq':'dialogue' }
export function SitePages() {
  const { pathname, search, hash, key } = useLocation()
  useLayoutEffect(() => {
    warmFrame(document.querySelector<HTMLElement>('.pages') ?? undefined)
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
    const title = document.querySelector('.pages h1')?.textContent?.replace(/\.$/, '')
    const service = offerings.find(s => pathname === `/services/${s.id}`)
    document.title = service ? `${searchNames[service.id] ?? service.name} in Ludhiana | Utkarsh Soft Solutions`
      : pathname === '/software-company-ludhiana' ? 'Software & IT Company in Ludhiana | Utkarsh Soft Solutions'
      : pathname === '/services' ? 'Software Development Services in Ludhiana | Utkarsh Soft Solutions'
      : `${pathname === '/about' ? 'About' : pathname === '/products' ? 'Products' : title || 'Explore'} | Utkarsh Soft Solutions, Ludhiana`
    document.querySelector('meta[name=description]')?.setAttribute('content', service
      ? `${service.intro} ${searchNames[service.id] ?? service.name} by Utkarsh Soft Solutions, Ludhiana, Punjab.`
      : 'Utkarsh Soft Solutions, Ludhiana: website development, custom software, ERP, mobile apps, AI automation and WhatsApp automation for businesses in Punjab and across India.')
    document.querySelector('link[rel=canonical]')?.setAttribute('href', `https://utkarshsoftsolutions.vercel.app${pathname}`)
    document.querySelector('meta[name=robots]')?.setAttribute('content', title === 'Page not found' ? 'noindex' : 'index, follow, max-image-preview:large')
  }, [pathname, hash, key])
  return <div className="pages">
    <div className="inner-top"><SiteHeader /></div>
    <main key={pathname + search}>
      {scenery[pathname] && <Backdrop name={scenery[pathname]} />}
      <Routes>
        <Route path="services" element={<Services />} />
        <Route path="services/:slug" element={<ServicePage />} />
        <Route path="pricing" element={<Pricing />} />
        <Route path="portfolio" element={<Portfolio />} />
        <Route path="portfolio/kundangems" element={<Navigate replace to="/portfolio/kundan-jewelz" />} />
        <Route path="portfolio/:slug" element={<CasePage />} />
        <Route path="products" element={<Products />} />
        <Route path="products/michi" element={<Products detail />} />
        <Route path="about" element={<About />} />
        <Route path="testimonials" element={<Reviews />} />
        <Route path="contact" element={<Contact />} />
        <Route path="software-company-ludhiana" element={<Ludhiana />} />
        <Route path="faq" element={<FAQ />} />
        <Route path="insights" element={<Insights />} />
        <Route path="insights/:slug" element={<ArticlePage />} />
        <Route path="privacy-policy" element={<Legal privacy />} />
        <Route path="terms" element={<Legal />} />
        <Route path="blog" element={<Navigate replace to="/insights" />} />
        <Route path="reviews" element={<Navigate replace to="/testimonials" />} />
        <Route path="privacy" element={<Navigate replace to="/privacy-policy" />} />
        <Route path="*" element={<Missing />} />
      </Routes>
    </main>
    <Footer simple={['/contact','/pricing','/privacy-policy','/terms'].includes(pathname)} />
  </div>
}
