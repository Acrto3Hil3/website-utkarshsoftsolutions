import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, Expand } from 'lucide-react'
import { Link } from 'react-router-dom'
import { chapters, email, garageMontage, linkedin, logo, michi, phone, projects, scene, services, two, workflow, VISION, SERVICES, WORK, PRODUCT, CONTACT, type SceneActions } from '../story'
import { ServiceArt } from './ServiceArt'
import { Backdrop } from './Backdrop'
import { warmFrame } from '../film/media'
import '../film/passages.css'
import '../film/opening.css'

const projectPages = ['kundan-jewelz', 'karma', 'gupta-spare-parts', 'quantara', 'audeyo', 'orbita-ai']
const stages = ['Discover', 'Design', 'Engineer', 'Test', 'Launch']

export function GarageScreen({ step }: { step: number }) {
  const [title, , x, y, w, h] = workflow[step]
  return <span className="garage-screen" style={{ '--ratio': w / h, animationDelay: `${step * 1.45}s` } as CSSProperties}>
    <img src={garageMontage} width="1280" height="853" alt={`Gupta Garage: ${title}`} decoding="async" fetchPriority="low"
      style={{ width: `${128000 / w}%`, left: `${-100 * x / w}%`, top: `${-100 * y / h}%` }} />
  </span>
}

function Shot({ index, name, children, accent, light }: { index: number; name: string; children: ReactNode; accent?: string; light?: string }) {
  return (
    <section className={`shot ${name}`} data-scene={index} aria-label={chapters[index].title} style={{ '--accent': accent, '--light': light } as CSSProperties}>
      {children}
    </section>
  )
}

function Label({ children }: { children: ReactNode }) {
  return <div className="eyebrow flex items-center"><i className="beam" aria-hidden="true" />{children}</div>
}

function Sunrise() {
  return <div className="sunrise" aria-hidden="true">
    <div className="sun-sky"><div className="sun-disc" /></div>
    <i className="sun-flare" /><i className="sun-reflection" />
  </div>
}

function Daybreak() {
  return <div className="earth daybreak"><img src="/film/horizon.webp" width="1536" height="1024" alt="" fetchPriority="low" /><Sunrise /></div>
}

// Play the prelude on arrival, not on chapter links or a return from a case study.
let arrival = location.pathname === '/' && !location.hash
export function Opening({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(() => arrival && !matchMedia('(prefers-reduced-motion: reduce)').matches)
  const overlay = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    arrival = false
    const node = overlay.current
    if (!node) return
    warmFrame(node)
    // Keep the film and its scroll handlers unmounted until both exits finish.
    // Give the browser a paint with the title removed, even after a stalled frame.
    let active = true
    let frame = 0
    const exits = Array.from(node.querySelectorAll('.opening-name, .opening-sky'))
      .flatMap(layer => layer.getAnimations?.().map(animation => animation.finished) ?? [])
    void Promise.allSettled(exits).then(() => {
      if (!active) return
      node.hidden = true
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => setVisible(false))
      })
    })
    return () => {
      active = false
      cancelAnimationFrame(frame)
    }
  }, [visible])
  if (!visible) return children
  return <div className="cinema fixed inset-0 isolate overflow-hidden" data-opening="">
    <div className="opening" ref={overlay}>
      <div className="opening-sky"><Daybreak /><Backdrop name="sky" /></div>
      <div className="opening-lockup">
        <div className="opening-name">
          <img src="/film/utkarsh.webp" width="554" height="118" alt="Utkarsh Soft Solutions" fetchPriority="high" />
        </div>
      </div>
    </div>
  </div>
}

function Plate({ image }: { image: string }) {
  return <div className="film-plate" data-plate={image} aria-hidden="true">
    <img src={image === 'signature' ? logo : `/film/${image}.webp`} alt="" decoding="async" fetchPriority={image === 'signature' ? 'high' : 'low'} width={image === 'signature' ? 701 : 1536} height={image === 'signature' ? 582 : 1024} />
    <canvas />
    {image === 'ascent' && <Sunrise />}
    {image === 'signature' && <img className="film-signature" src="/film/utkarsh.webp" width="554" height="118" alt="" />}
  </div>
}

function Steps({ index, start, count, go }: { index: number; start: number; count: number; go: (value: number) => void }) {
  return (
    <div className="steps flex items-center">
      {[index - 1, index + 1].map((target, i) => (
        <button key={target} className="round" onClick={() => go(target)} aria-label={`${i ? 'Next' : 'Previous'}: ${chapters[target].title}`} title={chapters[target].title}>
          {i ? <ArrowRight /> : <ArrowLeft />}
        </button>
      ))}
      <div className="step-bars flex items-center">
        {Array.from({ length: count }, (_, i) => <button key={i} onClick={() => go(start + i)} aria-label={chapters[start + i].title} title={chapters[start + i].title} aria-current={index === start + i ? 'step' : undefined} />)}
      </div>
    </div>
  )
}

function Footer() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2300)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }
  return (
    <footer className="contact-footer flex items-center justify-between">
      <span className="flex items-center"><a href={`mailto:${email}`}>{email}</a>
        <button type="button" aria-label={copied ? 'Email copied' : 'Copy email address'} onClick={copy}>{copied ? <Check /> : <Copy />}</button>
      </span>
      <a href={`tel:${phone.replaceAll(' ', '')}`}>{phone}</a>
      <a className="flex items-center gap-1" href={linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight /></a>
      <Link to="/software-company-ludhiana">Ludhiana, Punjab</Link>
      <span className="copyright">© 2026 Utkarsh Soft Solutions</span>
    </footer>
  )
}

export function Scenes({ go, open }: SceneActions) {
  return (
    <>
      <Shot name="hero" index={0}>
        <Backdrop name="sky" />
        <div className="hero-visual" aria-hidden="true">
          <div className="hero-camera">
            <img className="flux" src="/film/flux.webp" width="1536" height="1024" fetchPriority="high" alt="" />
            <canvas className="refraction" />
            <svg viewBox="0 0 832 555" className="light-traces" preserveAspectRatio="none" fill="none">
              <path pathLength="100" d="M378 236C240 275 397 133 470 113M720 96Q889 76 780 234" />
              <path pathLength="100" d="M338 368C204 343 434 181 489 160M633 457Q733 450 821 396" />
              <path pathLength="100" d="M335 349C363 248 528 225 612 163S693 219 788 306" />
            </svg>
          </div>
        </div>
        <div className="hero-shading absolute inset-0 pointer-events-none" />
        <div className="layout hero-layout">
          <div className="copy hero-copy">
            <Label>Build <i /> Automate <i /> Scale</Label>
            <h1 className="headline display"><span>Engineering</span>{' '}<span>Digital</span>{' '}<span className="ice">Experiences.</span></h1>
            <p className="body-text">A software development company in Ludhiana, Punjab. We build intelligent software, websites and automation that help businesses grow.</p>
            <div className="hero-actions explore flex items-center">
              <Link className="pill solid-pill" to="/portfolio">Explore Our Work <ArrowRight aria-hidden="true" /></Link>
              <Link className="pill outline-pill" to="/contact">Start a Project <ArrowUpRight aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </Shot>
      <Shot name="passage spark centered" index={scene('spark')} accent="#ffbb88">
        <Plate image="ignition" />
        <div className="layout"><div className="copy">
          <Label>It starts with a question</Label>
          <h2 className="display">What <em className="ice">if?</em></h2>
        </div></div>
      </Shot>
      <Shot name="ideas centered" index={VISION}>
        <Backdrop name="sky" />
        <div className="ideas-glow absolute inset-0" />
        <canvas className="constellation absolute inset-0 size-full" aria-hidden="true" />
        <div className="layout">
          <div className="copy text-center">
            <Label>Our Vision</Label>
            <h2 className="display transition-head"><span>Ideas Become</span>{' '}<span className="ice">Reality.</span></h2>
            <p className="body-text">Put useful software and AI in the hands of every team, so people have more time for the work that matters.</p>
            <Link className="link-action" to="/about">About Utkarsh <ArrowUpRight /></Link>
          </div>
        </div>
      </Shot>
      <Shot name="future centered" index={scene('services')}>
        <Daybreak />
        <div className="layout">
          <div className="copy text-center">
            <Label>Our Expertise</Label>
            <h2 className="display transition-head"><span>Engineering</span>{' '}<span className="ice">the Future.</span></h2>
            <Link className="link-action" to="/services">All services <ArrowUpRight /></Link>
          </div>
        </div>
      </Shot>
      {services.map((service, i) => {
        const index = SERVICES + i
        return (
          <Shot key={service.image} index={index} name={`service service-${service.image} ${service.plate ?? ''}`} accent={service.accent}>
            {service.plate ? <Plate image={service.plate} /> : <Backdrop name={service.image} />}
            <div className="ambient" />
            <div className="media-window" aria-hidden="true">
              <div className="object"><ServiceArt name={service.image} /></div>
            </div>
            <div className="layout">
              <div className="copy chapter-copy">
                <Label>{service.act ?? 'Selected services'}<i className="slash" />{two(i + 1)} / {two(services.length)}</Label>
                <h2 className="display chapter-head">{service.lines.map((line, n) => <span key={line} className={n === service.lines.length - 1 ? 'ice' : ''}>{n > 0 && ' '}{line}</span>)}</h2>
                <p className="body-text">{service.description}</p>
                <div className={service.image === 'dialogue' ? 'film-project-actions' : undefined}>
                  <Link to={`/services/${service.slug}`} className="link-action">Service details <ArrowUpRight /></Link>
                  {service.image === 'dialogue' && <Link to="/portfolio/orbita-ai" className="link-action">Orbita AI <ArrowUpRight /></Link>}
                </div>
                <Steps index={index} start={SERVICES} count={services.length} go={go} />
              </div>
            </div>
          </Shot>
        )
      })}
      <Shot name="showcase centered" index={scene('showcase')} accent="#ff9e57">
        <div className="prism" aria-hidden="true">
          <img src="/film/prism.webp" alt="" width="1536" height="1024" decoding="async" fetchPriority="low" />
          <i className="incident" /><i className="reflected" /><i className="reflected" /><i className="reflected" />
        </div>
        <div className="layout"><div className="copy text-center">
          <h2 className="display">Selected <em className="ice">work.</em></h2>
          <Link className="link-action" to="/portfolio">View portfolio <ArrowUpRight /></Link>
        </div></div>
      </Shot>
      {projects.map((project, i) => {
        const index = WORK + i
        const show = () => open(project.url ? { type: 'project', index: i } : { type: 'workflow' })
        return (
          <Shot key={project.image} index={index} name={`project project-${project.image}`} accent={project.accent} light={project.light}>
            <Backdrop name={project.image} />
            <div className="ambient" />
            <div className="media-window">
            {project.url ? (
              <div className="product-camera">
                <button className="product-shot" aria-label={`Enlarge ${project.name} screenshot`} onClick={show}>
                  <img src={project.preview ?? `/film/${project.image}.webp`} alt={project.alt} width={project.alternate ? 1280 : 1800} height={project.alternate ? 1129 : 1125} fetchPriority="low" decoding="async" />
                  <span className="expand"><Expand size={17} /></span>
                </button>
                {project.alternate && <button className="product-shot news-shot" aria-label={`Enlarge ${project.name}: ${project.alternateLabel}`} onClick={() => open({ type: 'project', index: i, alternate: true })}>
                  <img src={project.alternate} alt={`${project.name}: ${project.alternateLabel}`} width="1280" height="1024" fetchPriority="low" decoding="async" />
                  <span className="expand"><Expand size={17} /></span>
                </button>}
              </div>
            ) : project.image !== 'gear' ? (
              <div className="object folios" aria-hidden="true">
                <img src={`/film/${project.image}.webp`} alt={project.alt} width="512" height="512" fetchPriority="low" />
              </div>
            ) : <>
              <button className="object garage-reel" onClick={show} aria-label="Explore Gupta Garage workflow">
                {workflow.map(([label], step) => <GarageScreen key={label} step={step} />)}
              </button>
              <div className="flow-caption" aria-hidden="true">
                <span>App flow</span><i />
                <div>{workflow.map(([label], step) => <span key={label} style={{ animationDelay: `${step * 1.45}s` }}>{label}</span>)}</div>
              </div>
            </>}
            </div>
            <div className="layout">
              <div className="copy chapter-copy">
                <Label>Selected Work<i className="slash" />{two(i + 1)} / {two(projects.length)}</Label>
                <h2 className="display chapter-head">{project.lines.map((line, n) => <span key={line}>{n > 0 && ' '}{line}</span>)}</h2>
                <p className="body-text">{project.description}</p>
                <div className="film-project-actions">
                  <Link className="link-action" to={`/portfolio/${projectPages[i]}`}>Case study <ArrowRight /></Link>
                  {project.repository ? <a className="link-action" href={project.repository} target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a>
                    : project.url ? <a className="link-action" href={project.url} target="_blank" rel="noreferrer">Visit project <ArrowUpRight /></a>
                    : project.image === 'leaves' ? <Link className="link-action" to="/portfolio">All work <ArrowUpRight /></Link>
                    : <button className="link-action" onClick={show}>View workflow <ArrowUpRight /></button>}
                </div>
                <Steps index={index} start={WORK} count={projects.length} go={go} />
              </div>
            </div>
          </Shot>
        )
      })}
      <Shot name="michi centered" index={PRODUCT} accent="#ffc3a4">
        <div className="aperture"><img src="/film/michi.webp" alt="" fetchPriority="low" /></div>
        <div className="layout">
          <div className="copy text-center">
            <img className="michi-symbol" src={michi.symbol} alt="MICHI symbol" width="920" height="772" fetchPriority="low" />
            <h2 className="display michi-head">MICHI</h2>
            <p className="body-text">Turn project decisions into a clear brief for your AI coding agent.</p>
            <Link to="/products/michi" className="pill outline-pill">Explore MICHI <ArrowUpRight /></Link>
          </div>
        </div>
      </Shot>
      <Shot name="approach service" index={scene('approach')} accent="#ffa069">
        <Backdrop name="assembly" />
        <div className="ambient" />
        <div className="media-window"><div className="object"><img src="/film/assembly.webp" width="1024" height="1024" alt="" fetchPriority="low" /></div></div>
        <div className="layout"><div className="copy chapter-copy">
          <Label>Engineering approach</Label>
          <h2 className="display chapter-head"><span>How we</span>{' '}<span className="ice">build.</span></h2>
          <p className="body-text">Trace the workflow, prototype the hard parts, then test each release with the people who will use it.</p>
          <Link to="/about#approach" className="link-action">Our process <ArrowUpRight /></Link>
        </div></div>
      </Shot>
      <Shot name="passage launch centered" index={scene('launch')}>
        <Plate image="turbine" />
        <div className="layout">
          <h2 className="display" aria-label={stages.join('. ')}>
            {stages.map((word, i) => <b key={word} aria-hidden="true" style={{ '--i': i } as CSSProperties}>{word}<em>.</em></b>)}
          </h2>
        </div>
      </Shot>
      <Shot name="feedback centered" index={scene('reviews')} accent="#ffc29b">
        <div className="earth"><img src="/film/tides.webp" alt="" fetchPriority="low" /></div>
        <div className="layout"><div className="copy text-center">
          <Label>Client feedback</Label>
          <h2 className="display transition-head"><span>Reviews at</span>{' '}<span className="ice">the source.</span></h2>
          <Link to="/testimonials" className="link-action">Google reviews <ArrowUpRight /></Link>
        </div></div>
      </Shot>
      <Shot name="passage signature" index={scene('signature')}>
        <Backdrop name="sky" />
        <Plate image="signature" />
      </Shot>
      <Shot name="contact centered" index={CONTACT}>
        <Daybreak />
        <div className="layout">
          <div className="copy text-center">
            <h2 className="display transition-head"><span>Let’s Build Something</span>{' '}<span className="ice">Extraordinary.</span></h2>
            <Link className="pill solid-pill" to="/contact">Start a Project <ArrowUpRight /></Link>
          </div>
        </div>
        <Footer />
      </Shot>
    </>
  )
}
