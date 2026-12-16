import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router-dom'
import { siteConfig } from '../../lib/site-config'
import { contactSchema, type ContactFormData } from '../../lib/contact-schema'
import { trackEvent } from '../../lib/analytics'

const SERVICES = ['ERP system', 'Custom software', 'Web application', 'Mobile application', 'AI and automation', 'Cloud and deployment', 'Take over an existing system']
const BUDGETS = ['TODO: Subhash to confirm band 1', 'TODO: band 2', 'TODO: band 3', 'Not sure yet']

/** The form posts to the real /api/contact. The reference export only alerted. */
export default function ContactFooter() {
  // The hero's capture stores the address here and scrolls down; pick it up so
  // the visitor does not type it twice.
  const carried = (() => {
    try {
      return sessionStorage.getItem('uss.email') ?? ''
    } catch {
      return ''
    }
  })()

  const [status, setStatus] = useState<'idle' | 'ok' | 'err'>('idle')
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', company: '', email: carried, phone: '', service: SERVICES[0], budget: BUDGETS[3], message: '' },
  })

  const onSubmit = async (data: ContactFormData) => {
    setStatus('idle')
    trackEvent('contact_form_submit', { service: data.service })
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error(String(res.status))
      trackEvent('contact_form_success')
      setStatus('ok')
      reset()
    } catch {
      trackEvent('contact_form_error')
      setStatus('err')
    }
  }

  return (
    <>
      <section id="contact" className="relative z-10 band">
        <div className="shell grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-3">START</p>
            <h2 className="text-head max-w-[18ch]">Tell us what is slowing the business down.</h2>
            <p className="mt-5 text-small text-ink-muted max-w-[44ch]">
              Describe what happens today and where it goes wrong. Subhash reads
              every message himself and replies within one working day.
            </p>

            <div className="tile p-6 mt-8 grid gap-5">
              <div>
                <span className="text-micro font-semibold text-ink-muted block mb-1.5">BASED</span>
                <p className="text-small text-ink-body">{siteConfig.company.location}</p>
              </div>
              <div>
                <span className="text-micro font-semibold text-ink-muted block mb-1.5">PHONE AND WHATSAPP</span>
                <a href={siteConfig.social.phone} className="ln font-mono text-small">{siteConfig.company.phone}</a>
              </div>
              <div>
                <span className="text-micro font-semibold text-ink-muted block mb-1.5">EMAIL</span>
                <a href={siteConfig.social.email} className="ln font-mono text-small break-all">{siteConfig.company.email}</a>
              </div>
              <div>
                <span className="text-micro font-semibold text-ink-muted block mb-1.5">HOURS</span>
                <p className="text-small text-ink-muted">{siteConfig.businessHours.weekdays}</p>
                <p className="text-small text-ink-muted">{siteConfig.businessHours.saturday}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="tile p-6 md:p-8 grid gap-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="k-name" className="text-micro font-semibold text-ink-muted block mb-2">NAME</label>
                  <input id="k-name" className="field" placeholder="Your name" {...register('name')} />
                  {errors.name && <p className="mt-2 text-small" style={{ color: 'var(--hot-amber)' }}>{errors.name.message}</p>}
                </div>
                <div>
                  <label htmlFor="k-company" className="text-micro font-semibold text-ink-muted block mb-2">COMPANY</label>
                  <input id="k-company" className="field" placeholder="Optional" {...register('company')} />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="k-email" className="text-micro font-semibold text-ink-muted block mb-2">EMAIL</label>
                  <input id="k-email" type="email" className="field" placeholder="you@company.com" {...register('email')} />
                  {errors.email && <p className="mt-2 text-small" style={{ color: 'var(--hot-amber)' }}>{errors.email.message}</p>}
                </div>
                <div>
                  <label htmlFor="k-phone" className="text-micro font-semibold text-ink-muted block mb-2">PHONE</label>
                  <input id="k-phone" className="field" placeholder="Optional" {...register('phone')} />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="k-service" className="text-micro font-semibold text-ink-muted block mb-2">WHAT YOU NEED</label>
                  <select id="k-service" className="field" {...register('service')}>
                    {SERVICES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="k-budget" className="text-micro font-semibold text-ink-muted block mb-2">BUDGET</label>
                  <select id="k-budget" className="field" {...register('budget')}>
                    {BUDGETS.map((b) => <option key={b}>{b}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="k-message" className="text-micro font-semibold text-ink-muted block mb-2">WHAT HAPPENS TODAY, AND WHERE IT BREAKS</label>
                <textarea id="k-message" rows={4} className="field resize-y" placeholder="Who does it, how often, and what goes wrong." {...register('message')} />
                {errors.message && <p className="mt-2 text-small" style={{ color: 'var(--hot-amber)' }}>{errors.message.message}</p>}
              </div>

              <div className="flex flex-wrap items-center gap-5">
                <button type="submit" disabled={isSubmitting} className="btn btn-hot disabled:opacity-60">
                  {isSubmitting ? 'Sending' : 'Send enquiry'}
                </button>
                <p aria-live="polite" className="text-small">
                  {status === 'ok' && <span style={{ color: 'var(--hot)' }}>Sent. Reply within one working day.</span>}
                  {status === 'err' && <span style={{ color: 'var(--hot-amber)' }}>That did not send. Please email directly.</span>}
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-rule pt-12 pb-10">
        <div className="shell">
          <div className="grid gap-8 md:grid-cols-4 pb-10 border-b border-rule">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <img src="/logo.webp" alt="" width={24} height={24} className="w-6 h-6 rounded-full" />
                <span className="text-micro font-semibold text-ink-muted text-ink-body font-medium">UTKARSH SOFT SOLUTIONS</span>
              </div>
              <p className="text-small text-ink-muted">
                ERP systems, custom software, and web and mobile applications.
              </p>
              <p className="eyebrow mt-3">LEAD: SUBHASH YADAV</p>
            </div>

            <div>
              <p className="text-micro font-semibold text-ink-muted text-ink-body mb-3">HOURS</p>
              <p className="text-small text-ink-muted">{siteConfig.businessHours.weekdays}</p>
              <p className="text-small text-ink-muted">{siteConfig.businessHours.saturday}</p>
              <p className="inline-flex items-center gap-2 mt-3">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-hot flex-none" />
                <span className="text-micro font-semibold text-ink-muted" style={{ color: 'var(--hot)' }}>IST, UTC+05:30</span>
              </p>
            </div>

            <div>
              <p className="text-micro font-semibold text-ink-muted text-ink-body mb-3">DIRECT</p>
              <p><a href={siteConfig.social.phone} className="ln font-mono text-small">{siteConfig.company.phone}</a></p>
              <p className="mt-1.5"><a href={siteConfig.social.email} className="ln font-mono text-small break-all">{siteConfig.company.email}</a></p>
            </div>

            <div>
              <p className="text-micro font-semibold text-ink-muted text-ink-body mb-3">PROFILES</p>
              <ul className="list-none m-0 p-0 grid gap-1.5">
                <li><a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer" className="ln text-small">LinkedIn</a></li>
                <li><a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="ln text-small">Instagram</a></li>
                <li><a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" className="ln text-small">Facebook</a></li>
                <li><a href={siteConfig.social.github} target="_blank" rel="noopener noreferrer" className="ln text-small">GitHub</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-micro font-semibold text-ink-muted">&copy; {new Date().getFullYear()} UTKARSH SOFT SOLUTIONS</span>
            <div className="flex items-center gap-6">
              <Link to="/privacy" className="text-micro font-semibold text-ink-muted hover:text-hot transition-colors">PRIVACY POLICY</Link>
              <Link to="/terms" className="text-micro font-semibold text-ink-muted hover:text-hot transition-colors">TERMS AND CONDITIONS</Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
