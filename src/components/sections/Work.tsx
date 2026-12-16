import { useState } from 'react'
import { projects } from '../../config/content'
import { siteConfig } from '../../lib/site-config'
import { trackEvent } from '../../lib/analytics'

/**
 * Work, filtered by system and sector.
 *
 * The two selects come from the reference export. Everything they filter is
 * real: six projects, their actual clients, the actual problem each solved, and
 * the stack as recorded in src/config/content.ts. Three are under NDA and are
 * shown without a link rather than left out.
 */
const SYSTEMS = [
  { v: 'all', label: 'All systems' },
  { v: 'ERP systems', label: 'ERP systems' },
  { v: 'mobile apps', label: 'Mobile apps' },
  { v: 'web platforms', label: 'Web platforms' },
  { v: 'desktop software', label: 'Desktop software' },
]
const SECTORS = [
  { v: 'all', label: 'All sectors' },
  { v: 'manufacturers', label: 'Manufacturing' },
  { v: 'field teams', label: 'Field operations' },
  { v: 'automotive firms', label: 'Automotive' },
  { v: 'retailers', label: 'Retail' },
  { v: 'printers', label: 'Printing' },
]

export default function Work() {
  const [system, setSystem] = useState('all')
  const [sector, setSector] = useState('all')

  const matched = projects.filter(
    (p) => (system === 'all' || p.what === system) && (sector === 'all' || p.who === sector),
  )
  const shown = matched.length > 0 ? matched : projects

  return (
    <section id="work" className="band">

      <div className="shell">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
          <div>
            <p className="eyebrow mb-3">PORTFOLIO</p>
            <h2 className="text-head">Delivered deployments.</h2>
          </div>

          <div className="tile flex flex-wrap items-center gap-3 p-2">
            <span className="text-micro font-semibold text-ink-muted pl-2">FILTER</span>
            <label className="sr-only" htmlFor="f-system">System</label>
            <select id="f-system" value={system} onChange={(e) => { setSystem(e.target.value); trackEvent('hero_filter', { axis: 'system', value: e.target.value }) }} className="field !py-1.5 !text-[13px] w-auto">
              {SYSTEMS.map((o) => <option key={o.v} value={o.v}>{o.label}</option>)}
            </select>
            <label className="sr-only" htmlFor="f-sector">Sector</label>
            <select id="f-sector" value={sector} onChange={(e) => { setSector(e.target.value); trackEvent('hero_filter', { axis: 'sector', value: e.target.value }) }} className="field !py-1.5 !text-[13px] w-auto">
              {SECTORS.map((o) => <option key={o.v} value={o.v}>{o.label}</option>)}
            </select>
          </div>
        </div>

        <p className="text-micro font-semibold text-ink-muted mb-6" aria-live="polite">
          {matched.length > 0
            ? `SHOWING ${matched.length} OF ${projects.length}`
            : `NO MATCH FOR THAT COMBINATION. SHOWING ALL ${projects.length}.`}
        </p>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((p, i) => {
            const entry = siteConfig.projects[p.key]
            const href = entry?.appUrl ?? entry?.url ?? null
            const live = p.status === 'Live'
            return (
              <article key={p.name} className="tile flex flex-col" data-reveal>
                <div className="p-6 flex-grow">
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 border rounded" style={{ borderColor: live ? 'rgba(194,65,12,.35)' : 'var(--rule-strong)' }}>
                      {live && <span className="inline-block w-1.5 h-1.5 rounded-full bg-hot flex-none" />}
                      <span className="text-micro font-semibold text-ink-muted" style={{ color: live ? 'var(--hot)' : 'var(--ink-muted)' }}>
                        {p.status === 'Confidential' ? 'UNDER NDA' : p.status.toUpperCase()}
                      </span>
                    </span>
                    <span className="text-micro font-semibold text-ink-muted">[PRJ.0{i + 1}]</span>
                  </div>

                  <h3 className="text-lead">{p.name}</h3>
                  <p className="eyebrow mt-1.5">{p.client.toUpperCase()}</p>

                  <p className="mt-4 text-body text-ink-muted">{p.problem}</p>

                  <ul className="mt-4 list-none p-0 m-0 grid gap-1.5">
                    {p.built.map((b) => (
                      <li key={b} className="flex gap-2.5 text-body">
                        <span className="mt-[7px] inline-block w-1.5 h-1.5 rounded-full bg-hot flex-none" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="px-6 py-4 border-t border-rule flex items-center justify-between gap-3">
                  <span className="text-micro font-semibold text-ink-muted">{p.stack.join(' · ').toUpperCase()}</span>
                  {href ? (
                    <a href={href} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('project_link_click', { project: p.name })} className="ln text-small whitespace-nowrap">
                      Open
                    </a>
                  ) : (
                    <span className="text-micro font-semibold text-ink-muted whitespace-nowrap">CONFIDENTIAL</span>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
