import { faqs } from '../../config/content'

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

/** Built on <details>, so it works with a keyboard and without JavaScript. */
export default function Faq() {
  return (
    <section id="faq" className="relative z-10 band">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="shell max-w-[920px]">
        <p className="eyebrow mb-3">CLARIFICATIONS</p>
        <h2 className="text-head max-w-[20ch]">Answers before the first call.</h2>

        <div className="mt-12 grid gap-3">
          {faqs.map((f) => (
            <details key={f.q} className="tile group" data-reveal>
              <summary className="flex items-center justify-between gap-5 p-5 cursor-pointer list-none text-lead text-ink-body [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden="true" className="shrink-0 transition-transform duration-200 group-open:rotate-45" style={{ color: 'var(--hot)' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14" /></svg>
                </span>
              </summary>
              <p className="px-5 pb-5 pt-4 border-t border-rule text-body text-ink-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
