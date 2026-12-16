// Vercel function: POST /api/contact → emails the enquiry to CONTACT_TO via Resend.
// Env: RESEND_API_KEY (required), CONTACT_TO, CONTACT_FROM (only after a domain is verified in Resend).

const esc = (s: string) =>
  s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

const field = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

export async function POST(request: Request): Promise<Response> {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null
  if (!body) return Response.json({ error: 'Invalid request.' }, { status: 400 })
  if (field(body.website, 200)) return Response.json({ ok: true }) // honeypot: bots fill hidden fields

  const name = field(body.name, 80)
  const email = field(body.email, 120)
  const phone = field(body.phone, 26)
  const subject = field(body.subject, 150) || 'Website enquiry'
  const message = field(body.message, 3000)
  if (!name || !message || (!email && !phone)) {
    return Response.json({ error: 'Please fill in your name, a contact method and your message.' }, { status: 400 })
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: 'Please enter a valid email address.' }, { status: 400 })
  }

  const key = process.env.RESEND_API_KEY
  if (!key) return Response.json({ error: 'Email is not configured.' }, { status: 503 })

  const from = process.env.CONTACT_FROM || 'Utkarsh Soft Solutions <onboarding@resend.dev>'
  const send = (payload: Record<string, unknown>) =>
    fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, ...payload }),
    })

  const res = await send({
    to: [process.env.CONTACT_TO || 'utkarshsoftsolutions@gmail.com'],
    ...(email && { reply_to: email }),
    subject: `${subject} from ${name}`,
    html: `<pre style="font:14px/1.5 system-ui,sans-serif;white-space:pre-wrap">${esc(message)}</pre>`,
  }).catch(() => null)
  if (!res?.ok) {
    console.error('Resend failed:', res?.status, await res?.text().catch(() => ''))
    return Response.json({ error: 'Could not send right now.' }, { status: 502 })
  }

  // Acknowledgement to the visitor only works once a domain is verified in Resend (CONTACT_FROM set).
  if (email && process.env.CONTACT_FROM) {
    await send({
      to: [email],
      subject: 'We received your enquiry — Utkarsh Soft Solutions',
      html: `<p>Hi ${esc(name)},</p><p>Thanks for contacting Utkarsh Soft Solutions. We reply within 24 business hours.</p><p>Your message:</p><pre style="font:14px/1.5 system-ui,sans-serif;white-space:pre-wrap">${esc(message)}</pre>`,
    }).catch(() => null)
  }
  return Response.json({ ok: true })
}
