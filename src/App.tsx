import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { chapters, CONTACT, type Panel } from './story'
import { Director } from './film/director'
import { Opening, Scenes } from './components/Scenes'
import { Transport } from './components/Transport'
import { Overlay } from './components/Overlay'
import { SiteHeader } from './components/SiteHeader'
import { SitePages } from './site/Pages'
import './site/film.css'
import './site/pages.css'

function Film() {
  const stage = useRef<HTMLDivElement>(null)
  const [director] = useState(() => new Director())
  const [current, setCurrent] = useState(0)
  const [panel, setPanel] = useState<Panel | null>(null)

  useLayoutEffect(() => {
    // Keep the homepage head in sync with index.html after visiting other routes.
    document.title = 'Utkarsh Soft Solutions | Software Development Company in Ludhiana'
    document.querySelector('meta[name=description]')?.setAttribute('content', 'Software development company in Ludhiana, Punjab. Website development, custom software, ERP, billing and GST software, mobile apps, AI, business and WhatsApp automation, SEO for businesses across India.')
    document.querySelector('link[rel=canonical]')?.setAttribute('href', 'https://utkarshsoftsolutions.vercel.app/')
    document.querySelector('meta[name=robots]')?.setAttribute('content', 'index, follow, max-image-preview:large')
    if (!location.hash) window.scrollTo(0, 0)
    return director.mount(stage.current!, { current: setCurrent })
  }, [director])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (panel || document.querySelector('dialog[open], .more-links') || e.altKey || e.ctrlKey || e.metaKey || e.defaultPrevented) return
      const target = e.target instanceof Element ? e.target : null
      if (target?.matches('input, select, textarea, [contenteditable]')) return
      const keys: Record<string, number> = {
        ArrowRight: 1, ArrowDown: 1, PageDown: 1,
        ArrowLeft: -1, ArrowUp: -1, PageUp: -1,
      }
      if (keys[e.key]) {
        e.preventDefault()
        director.advance(keys[e.key])
      } else if (e.key === 'Home' || e.key === 'End') {
        e.preventDefault()
        director.go(e.key === 'Home' ? 0 : CONTACT)
      } else if (e.key === ' ' && !target?.closest('button, a')) {
        e.preventDefault()
        director.advance(e.shiftKey ? -1 : 1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [director, panel])

  const open = useCallback((value: Panel) => {
    director.lock(true)
    setPanel(value)
  }, [director])
  const shots = useMemo(() => <Scenes go={index => director.go(index)} open={open} />, [director, open])
  const close = () => {
    director.lock(false)
    setPanel(null)
  }

  return (
    <>
      <div className="scroll-track" aria-hidden="true" style={{ height: `calc(${(chapters.length - 1) * 100}svh + 100dvh)` }} />
      <div className="cinema fixed inset-0 isolate overflow-hidden" ref={stage}>
        <SiteHeader home={() => director.go(0)} onMenu={active => director.lock(active)} />
        <main className="h-full" aria-label="Utkarsh Soft Solutions film">
          <p className="sr-only" aria-live="polite">Scene {current + 1} of {chapters.length}: {chapters[current].title}. Use the arrow keys to change scenes.</p>
          {shots}
        </main>
        <canvas className="particles absolute inset-0 size-full pointer-events-none" aria-hidden="true" />
        <Transport director={director} current={current} />
      </div>
      {panel && <Overlay panel={panel} close={close} />}
    </>
  )
}

export default function App() {
  return <BrowserRouter>
    <Routes>
      <Route path="/" element={<Opening><Film /></Opening>} />
      <Route path="*" element={<SitePages />} />
    </Routes>
  </BrowserRouter>
}
