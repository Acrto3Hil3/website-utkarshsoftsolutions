import { engagements } from '../../config/content'

/**
 * Three engagement models.
 *
 * The rate bands stay as a visible TODO. The reference export filled them in
 * with invented figures; only Subhash can set them.
 */
const TIER_NOTE = ['COMMERCIAL BAND', 'MONTHLY ALLOCATION', 'MONTHLY RETAINER']

export default function Engagements() {
  return (
    <section id="pricing" className="relative z-10 band">
      <div className="shell">
        <p className="eyebrow mb-3">ENGAGEMENT</p>
        <h2 className="text-head max-w-[22ch]">Three ways to start, priced in writing.</h2>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {engagements.map((e, i) => (
            <article
              key={e.name}
              className="tile p-7 flex flex-col"
              style={i === 0 ? { borderColor: 'var(--hot)' } : undefined}
              data-reveal
            >
              <div className="flex items-center justify-between mb-5">
                <span className="eyebrow">TIER.0{i + 1}</span>
                <span className="text-micro font-semibold text-ink-muted">{e.bestFor.toUpperCase()}</span>
              </div>

              <h3 className="text-lead">{e.name}</h3>
              <p className="mt-3 text-body text-ink-muted">{e.body}</p>

              <div className="readout mt-6">
                <span className="text-micro font-semibold text-ink-muted block">{TIER_NOTE[i]}</span>
                <span className="block mt-1.5 font-mono text-small" style={{ color: 'var(--hot)' }}>
                  [TODO: Subhash to confirm]
                </span>
              </div>

              <ul className="mt-6 list-none p-0 m-0 grid gap-2.5 flex-grow">
                {e.includes.map((inc) => (
                  <li key={inc} className="flex gap-2.5 text-body">
                    <span className="mt-[7px] inline-block w-1.5 h-1.5 rounded-full bg-hot flex-none" />
                    {inc}
                  </li>
                ))}
              </ul>

              <a href="#contact" className={`btn mt-7 w-full ${i === 0 ? 'btn-primary' : 'btn-quiet'}`}>
                Get a quote
              </a>
            </article>
          ))}
        </div>

        <p className="mt-9 text-small text-ink-muted max-w-[62ch]">
          If your budget is fixed, put the number in your first message. We will say
          whether it covers the work before either of us writes a proposal.
        </p>
      </div>
    </section>
  )
}
