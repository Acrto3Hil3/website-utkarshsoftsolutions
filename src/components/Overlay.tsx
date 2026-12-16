import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Minus, Plus, X } from 'lucide-react'
import { projects, two, workflow, type Panel } from '../story'
import { GarageScreen } from './Scenes'

function Workflow() {
  const [step, setStep] = useState(0)
  const turn = (by: number) => setStep(s => (s + by + workflow.length) % workflow.length)
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') turn(1)
      if (e.key === 'ArrowLeft') turn(-1)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [])
  return (
    <div className="workflow">
      <div className="garage-frame"><GarageScreen step={step} /></div>
      <div className="relative">
        <div className="eyebrow" id="popup-title">Gupta Garage &nbsp; / &nbsp; App workflow</div>
        <div key={step} className="workflow-text" aria-live="polite">
          <span>{two(step + 1)} / 06</span>
          <h2 className="display">{workflow[step][0]}</h2>
          <p>{workflow[step][1]}</p>
        </div>
        <div className="steps flex items-center">
          <button className="round" aria-label="Previous step" onClick={() => turn(-1)}><ArrowLeft /></button>
          <button className="round" aria-label="Next step" onClick={() => turn(1)}><ArrowRight /></button>
          <div className="step-bars flex items-center">{workflow.map(([title], i) => <button key={title} title={title} aria-label={title} onClick={() => setStep(i)} aria-current={step === i ? 'step' : undefined} />)}</div>
        </div>
      </div>
    </div>
  )
}

function Viewer({ index, alternate }: { index: number, alternate?: boolean }) {
  const [zoom, setZoom] = useState(false)
  const [second, setSecond] = useState(!!alternate)
  const p = projects[index]
  return (
    <div className="viewer">
      <div className="viewer-title flex items-center"><h2 id="popup-title">{p.image === 'gear' ? 'Gupta Garage' : p.name}</h2>{p.url && <><span> / </span><a href={p.url} target="_blank" rel="noreferrer">Visit project <ArrowUpRight size={16} /></a></>}</div>
      <div className={`viewer-inner ${zoom ? 'zoom' : ''}`}>
        <button aria-label={zoom ? 'Zoom out' : 'Zoom in'} onClick={() => setZoom(!zoom)}><img src={second ? p.alternate : p.preview ?? `/film/${p.image}.webp`} alt={second ? `${p.name}: ${p.alternateLabel}` : p.alt} /></button>
      </div>
      <div className="viewer-tools flex items-center">
        {p.alternate && <button className="switch-shot" onClick={() => { setZoom(false); setSecond(!second) }}>
          {second ? 'Platform overview' : p.alternateLabel} <ArrowRight size={15} />
        </button>}
        <button className="round zoom-btn" onClick={() => setZoom(!zoom)} aria-label={zoom ? 'Fit image' : 'Enlarge image'}>{zoom ? <Minus /> : <Plus />}</button>
      </div>
    </div>
  )
}

type Props = { panel: Panel; close: () => void }
export function Overlay({ panel, close }: Props) {
  const element = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const modal = element.current!
    modal.showModal()
    return () => modal.close()
  }, [])
  return (
    <dialog className={`overlay overlay-${panel.type}`} ref={element} aria-labelledby="popup-title" onCancel={e => { e.preventDefault(); close() }} onClick={e => { if (e.target === e.currentTarget) close() }}>
      <div className="overlay-content">
        <button className="round close" aria-label="Close" onClick={close}><X /></button>
        {panel.type === 'workflow' && <Workflow />}
        {panel.type === 'project' && <Viewer index={panel.index} alternate={panel.alternate} />}
      </div>
    </dialog>
  )
}
