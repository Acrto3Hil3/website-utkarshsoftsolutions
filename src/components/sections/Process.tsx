import { processSteps } from '../../config/content'

export default function Process() {
  return (
    <section id="process" className="band">

      <div className="shell">
        <p className="eyebrow mb-3">EXECUTION</p>
        <h2 className="text-head max-w-[24ch]">What happens after you get in touch.</h2>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((s) => (
            <article key={s.n} className="tile p-6" data-reveal>
              <p className="eyebrow mb-4">PHASE {s.n}</p>
              <h3 className="text-lead mb-3">{s.title}</h3>
              <p className="text-body text-ink-muted">{s.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
