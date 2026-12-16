import { promises } from '../../config/content'

export default function Promise() {
  return (
    <section className="relative z-10 band">
      <div className="shell">
        <p className="eyebrow mb-3">WHAT EVERY PROJECT INCLUDES</p>
        <h2 className="text-head max-w-[20ch]">Four things, in writing, every time.</h2>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {promises.map((p, i) => (
            <article key={p.head} className="tile p-6" data-reveal>
              <p className="eyebrow mb-4">PRM.0{i + 1}</p>
              <h3 className="text-lead mb-3">{p.head}</h3>
              <p className="text-body text-ink-muted">{p.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
