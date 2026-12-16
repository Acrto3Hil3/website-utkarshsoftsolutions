import { useId, useState, type FormEvent } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, Mail, MessageCircle, Send } from 'lucide-react'
import { Link } from 'react-router-dom'
import { email } from '../story'
import { offerings, socials } from './catalog'

const choices = [...offerings.map(s => [s.id, s.name]), ['michi', 'MICHI product enquiry'], ['other', 'Other / help me choose']]

export function Enquiry({ quote = false, service, onService }: { quote?: boolean; service?: string; onService?: (id: string) => void }) {
  const id = useId()
  const [selected, setSelected] = useState(choices.some(([v]) => v === service) ? service! : '')
  const [method, setMethod] = useState('Email')
  const [draft, setDraft] = useState<{ service: string | undefined; text: string }>()
  const [copied, setCopied] = useState(false)
  const [copyHelp, setCopyHelp] = useState(false)
  const [contact, setContact] = useState<Record<string, string>>({})
  const [sendState, setSendState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')
  const active = onService ? service : selected
  const message = draft && draft.service === active ? draft.text : ''
  const serviceName = choices.find(([k]) => k === active)?.[1]
  const subject = `${quote ? 'Quote request' : 'Enquiry'}: ${serviceName || 'New project'}`

  function prepare(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const rows = Array.from(data).map(([key, v]) => [key, String(v).trim()]).filter(([, v]) => v)
    const text = [subject, '', ...rows.map(([k, v]) => `${k}: ${k === 'Service' ? serviceName : v}`)].join('\n')
    setDraft({ service: active, text })
    setContact({ name: String(data.get('Name') ?? ''), email: String(data.get('Email') ?? ''), phone: String(data.get('Phone') ?? ''), website: String(data.get('website') ?? '') })
    setSendState('idle')
    setCopyHelp(false)
    window.requestAnimationFrame(() => {
      const title = document.getElementById(`${id}-review`)
      title?.focus({ preventScroll: true })
      title?.parentElement?.scrollIntoView({ block: 'nearest' })
    })
  }
  async function sendNow() {
    setSendState('sending')
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...contact, subject, message }) })
      setSendState(res.ok ? 'sent' : 'failed')
    } catch {
      setSendState('failed')
    }
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(message)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2300)
    } catch {
      const text = document.getElementById(`${id}-text`) as HTMLTextAreaElement
      text.select()
      setCopyHelp(true)
    }
  }
  const emailLink = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`
  const whatsAppLink = `${socials.whatsapp}?text=${encodeURIComponent(message)}`
  return <div className="brief rr-block" data-rrweb-ignore="true">
    <form hidden={!!message} onSubmit={prepare} onChange={() => setDraft(undefined)}>
      <div className="brief-fields">
        <label>Name <em>*</em><input name="Name" autoComplete="name" placeholder="Your name" required pattern=".*\S.*" maxLength={80} /></label>
        <label>Business<input name="Business" autoComplete="organization" placeholder="Company or organisation" maxLength={100} /></label>
        <label>Email {method === 'Email' && <em>*</em>}<input name="Email" type="email" autoComplete="email" required={method === 'Email'} maxLength={120} placeholder="you@company.com" /></label>
        <label>Phone {method !== 'Email' && <em>*</em>}<input name="Phone" type="tel" inputMode="tel" autoComplete="tel" required={method !== 'Email'} pattern="(?=(?:\D*\d){7,})[\d\s\+\-\(\)\.]+" title="Enter a phone number with at least seven digits." maxLength={26} placeholder="Include country code" /></label>
        <label>Service <em>*</em><select name="Service" value={active} required onChange={e => { setSelected(e.target.value); onService?.(e.target.value) }}>
          <option disabled value="">Choose a service</option>
          {(onService ? choices.slice(0,offerings.length) : choices).map(([slug, name]) => <option key={slug} value={slug}>{name}</option>)}
        </select></label>
        <label>Budget {quote && <em>*</em>}<input name="Budget" maxLength={80} required={quote} pattern=".*\S.*" placeholder="Range, currency or unsure" /></label>
        {quote && <>
          <label>Target timeline<input name="Target timeline" maxLength={100} placeholder="Flexible or a target date" /></label>
          <label>Terms to discuss<input name="Terms to discuss" maxLength={120} placeholder="Any preferences?" /></label>
        </>}
        <label className="brief-wide">Project description <em>*</em>
          <textarea name="Project description" rows={3} required maxLength={1000} onChange={e => e.target.setCustomValidity(e.target.value.trim() ? '' : 'Please write a short description.')} placeholder={active === 'michi' ? 'What would you like to know about MICHI?' : 'What would you like to build or improve?'} />
        </label>
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px' }} />
        <fieldset className="brief-wide"><legend>Preferred contact method</legend><div className="contact-options">
          {['Email', 'WhatsApp', 'Phone'].map(m => <label key={m}><input type="radio" name="Preferred contact" checked={method === m} onChange={() => setMethod(m)} value={m} />{m}</label>)}
        </div></fieldset>
      </div>
      <p className="brief-disclosure">Review your message, then send it directly or from your email app or WhatsApp. <Link to="/privacy-policy">Privacy</Link></p>
      <button className="pill solid-pill" id={`${id}-submit`}>Review {quote ? 'quote request' : 'enquiry'} <ArrowRight /></button>
    </form>
    {message && <div className="brief-preview">
      <h3 tabIndex={-1} id={`${id}-review`}>Ready to send</h3>
      <p role="status">{sendState === 'sent' ? 'Sent. We reply within 24 business hours.' : sendState === 'failed' ? 'Could not send right now. Please use email or WhatsApp below.' : 'Nothing has been sent yet. Send it now, or use your email app or WhatsApp.'}</p>
      <textarea id={`${id}-text`} aria-label="Enquiry preview" value={message} readOnly rows={10} />
      <div className="brief-actions">
        {sendState !== 'sent' && <button type="button" className="pill solid-pill" onClick={sendNow} disabled={sendState === 'sending'}><Send /> {sendState === 'sending' ? 'Sending…' : 'Send now'}</button>}
        <a className="pill outline-pill" href={emailLink}><Mail /> Open email</a>
        <a className="pill outline-pill" href={whatsAppLink} target="_blank" rel="noreferrer"><MessageCircle /> WhatsApp <ArrowUpRight /></a>
      </div>
      <div className="brief-tools">
        <button type="button" onClick={() => { setDraft(undefined); window.requestAnimationFrame(() => document.getElementById(`${id}-submit`)?.focus()) }}><ArrowLeft />Edit details</button>
        <button type="button" onClick={copy}>{copied ? <Check /> : <Copy />}{copied ? 'Copied' : 'Copy message'}</button>
      </div>
      {copyHelp && <p role="status">Use your device’s copy command on the selected text.</p>}
    </div>}
  </div>
}
