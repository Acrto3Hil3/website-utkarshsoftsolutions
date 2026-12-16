import { projects } from '../../config/content'

export default function ClientStrip() {
  const clients = [...new Set(projects.map((p) => p.client))]
  return (
    <section className="relative z-10 border-b border-rule band-soft">
      <div className="shell py-7 flex flex-col md:flex-row md:items-center gap-5 md:gap-10">
        <span className="text-micro font-semibold text-ink-muted shrink-0">DELIVERED FOR</span>
        <ul className="list-none m-0 p-0 flex flex-wrap items-center gap-x-7 gap-y-2">
          {clients.map((c, i) => (
            <li key={c} className="flex items-center gap-7">
              <span className="text-small text-ink-body">{c}</span>
              {i < clients.length - 1 && <span aria-hidden="true" className="text-line-strong">/</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
