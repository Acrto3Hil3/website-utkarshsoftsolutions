import { differentiators } from '../../config/content'
import { siteConfig } from '../../lib/site-config'

export default function About() {
  return (
    <section id="about" className="relative z-10 band">
      <div className="shell grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <p className="eyebrow mb-3">WHO YOU ARE HIRING</p>
          <h2 className="text-head">One engineer, start to finish.</h2>

          <div className="tile p-6 mt-8">
            <p className="text-micro font-semibold text-ink-muted mb-4">LEAD ENGINEER</p>
            <p className="text-lead text-ink-body">Subhash Yadav</p>
            <p className="mt-3 text-small text-ink-muted">
              Scopes every project himself and is still on the build when it ships.
              If you send an enquiry through this site, he is the one who reads it.
            </p>
            <p className="mt-5 pt-4 border-t border-rule flex items-center gap-2.5">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-hot flex-none" />
              <span className="text-micro font-semibold text-ink-muted" style={{ color: 'var(--hot)' }}>
                {siteConfig.company.location.toUpperCase()}
              </span>
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="text-lead text-ink-body">
            Most clients arrive with the same problem: the business has grown past
            what spreadsheets and a generic accounting package can hold together.
            We take those projects end to end, and we do not subcontract delivery.
          </p>

          <div className="mt-9 grid sm:grid-cols-2 gap-6">
            {differentiators.map((d, i) => (
              <div key={d.title} className="pl-4" style={{ borderLeft: `2px solid ${i % 2 === 0 ? 'var(--hot)' : 'var(--rule)'}` }} data-reveal>
                <p className="text-micro font-semibold text-ink-muted mb-2" style={{ color: i % 2 === 0 ? 'var(--hot)' : 'var(--ink)' }}>
                  0{i + 1} / {d.title.toUpperCase()}
                </p>
                <p className="text-body text-ink-muted">{d.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
