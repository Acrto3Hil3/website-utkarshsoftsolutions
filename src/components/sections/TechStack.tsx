import { techStack } from '../../config/content'

export default function TechStack() {
  return (
    <section id="stack" className="band">

      <div className="shell">
        <p className="eyebrow mb-3">TECHNICAL SPECIFICATION</p>
        <h2 className="text-head max-w-[22ch]">What we build with.</h2>
        <p className="mt-5 text-small text-ink-muted max-w-[52ch]">
          A deliberately small set, so that everything we hand over can be
          maintained by someone else later.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {techStack.map((g, i) => (
            <div key={g.group} className="pt-4" style={{ borderTop: `2px solid ${i % 3 === 0 ? 'var(--hot)' : 'var(--rule)'}` }} data-reveal>
              <p className="text-micro font-semibold text-ink-muted mb-3" style={{ color: i % 3 === 0 ? 'var(--hot)' : 'var(--ink)' }}>
                {g.group.toUpperCase()}
              </p>
              <ul className="list-none m-0 p-0 grid gap-1.5">
                {g.items.map((it) => (
                  <li key={it} className="font-mono text-small text-ink-body">{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
