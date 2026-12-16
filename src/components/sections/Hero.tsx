import { useState } from 'react'
import Clip from '../common/Clip'
import { trackEvent } from '../../lib/analytics'

/**
 * Hero.
 *
 * Three devices taken from Attio, Ramp, Mercury and Framer, all of which were
 * opened and measured (.taste-skill/saas-research.md):
 *   1. a low-friction capture in the hero, not a button that scrolls to a form
 *   2. a short headline that ends in a full stop
 *   3. the thing itself in a rounded tray directly below the fold
 *
 * The third is the argument of this page. A services company usually cannot
 * show its product, but two of the six systems are public on Google Play right
 * now, so the proof is something the visitor can go and check.
 */
export default function Hero() {
  const [email, setEmail] = useState('')

  const carry = (e: React.FormEvent): void => {
    e.preventDefault()
    trackEvent('cta_click', { cta: 'hero_capture' })
    try {
      sessionStorage.setItem('uss.email', email)
    } catch {
      /* private mode: the field simply starts empty */
    }
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
    window.setTimeout(() => document.getElementById('k-name')?.focus(), 700)
  }

  return (
    <section id="home" className="relative overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0" style={{ background: 'var(--grad-mesh)' }} />

      <div className="shell relative pt-32 pb-16 md:pt-40 md:pb-20 text-center">
        <p className="eyebrow justify-center mb-6">
          <span className="pill">ERP · Web · Mobile</span>
        </p>

        <h1 className="text-hero mx-auto max-w-[17ch]">
          Software your business actually runs on.
        </h1>

        <p className="mt-7 mx-auto max-w-[56ch] text-lead text-ink-muted">
          Inventory and billing systems, field workforce apps, and the integrations
          between them, for manufacturers, retailers and field teams across India.
        </p>

        {/* The capture. It carries the address into the real form below rather
            than pretending to be a second endpoint. */}
        <form onSubmit={carry} className="capture mx-auto mt-10 max-w-[520px]">
          <label htmlFor="hero-email" className="sr-only">Your work email</label>
          <input
            id="hero-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="What's your work email?"
          />
          <button type="submit" className="btn btn-hot">Get a quote</button>
        </form>

        <p className="mt-5 text-small text-ink-muted">
          Subhash Yadav reads every enquiry himself. First reply within one working day.
        </p>
      </div>

      {/* The tray. Dark on white is where the contrast comes from. */}
      <div className="shell relative pb-20 md:pb-28">
        <div className="tray aspect-[16/10] md:aspect-[16/8]">
          <Clip src="/video/utkarsh_soft_solutions_anima.mp4" eager />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{ background: 'linear-gradient(180deg, rgba(10,13,20,0.1) 0%, rgba(10,13,20,0.35) 55%, rgba(10,13,20,0.9) 100%)' }}
          />

          {/* What you can actually go and verify. */}
          <div className="absolute inset-x-0 bottom-0 p-6 md:p-10">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <div>
                <p className="text-small font-semibold" style={{ color: 'var(--hot-amber)' }}>
                  Six systems delivered
                </p>
                <p className="mt-2 text-lead font-bold text-white max-w-[26ch]">
                  Two of them are on Google Play right now. Go and download them.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://play.google.com/store/apps/details?id=com.fieldsathi.tms_sathi"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('project_link_click', { project: 'FieldSathi' })}
                  className="btn btn-ghost !min-h-[46px] !text-[15px]"
                >
                  FieldSathi
                </a>
                <a
                  href="https://play.google.com/store/apps/details?id=com.autoproof24.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('project_link_click', { project: 'AutoProof24' })}
                  className="btn btn-ghost !min-h-[46px] !text-[15px]"
                >
                  AutoProof24
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
