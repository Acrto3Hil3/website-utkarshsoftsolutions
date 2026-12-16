import { industries } from '../../config/content'

/**
 * Sectors.
 *
 * Only the five we have actually delivered in are marked so. The reference
 * export invented four more, labelled "emerging"; they are not here.
 */
export default function Industries() {
  return (
    <section id="sectors" className="relative z-10 band band-soft">
      <div className="shell">
        <p className="eyebrow mb-3">SECTORS</p>
        <h2 className="text-head max-w-[22ch]">Where we have actually shipped.</h2>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind) => (
            <article
              key={ind.name}
              className="tile p-5"
              style={ind.shipped ? { borderColor: 'rgba(194,65,12,0.4)' } : undefined}
              data-reveal
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-micro font-semibold text-ink-muted" style={{ color: ind.shipped ? 'var(--hot)' : 'var(--ink-muted)' }}>
                  {ind.shipped ? 'DELIVERED' : 'NOT YET'}
                </span>
                {ind.shipped && <span className="inline-block w-1.5 h-1.5 rounded-full bg-hot flex-none" />}
              </div>
              <h3 className="text-lead mb-1.5">{ind.name}</h3>
              <p className="text-body text-ink-muted">{ind.note}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
