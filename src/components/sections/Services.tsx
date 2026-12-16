import { services } from '../../config/content'

const KIND = ['CORE SYSTEM', 'ENGINEERING', 'INTERFACES', 'FIELD CLIENTS', 'INTELLIGENCE', 'INFRASTRUCTURE', 'INTERCONNECT', 'OPERATIONS']

export default function Services() {
  return (
    <section id="services" className="band">

      <div className="shell">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="eyebrow mb-3">CAPABILITIES</p>
            <h2 className="text-head">Eight kinds of work.</h2>
          </div>
          <p className="text-micro font-semibold text-ink-muted">SRV.01 — SRV.08</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <article key={s.title} className="tile p-6 flex flex-col" data-reveal>
              <div className="flex justify-between items-start mb-4">
                <span className="eyebrow">SRV.0{i + 1}</span>
                <span className="text-micro font-semibold text-ink-muted">{KIND[i]}</span>
              </div>
              <h3 className="text-lead mb-2.5">{s.title}</h3>
              <p className="text-body text-ink-muted flex-grow">{s.blurb}</p>
              <p className="mt-5 pt-4 border-t border-rule text-micro font-semibold text-ink-muted" style={{ color: 'var(--hot)' }}>
                {s.stack.join(' · ')}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
