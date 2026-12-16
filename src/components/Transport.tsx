import { useEffect, useState } from 'react'
import { ArrowDown, ArrowUp, Maximize, Minimize } from 'lucide-react'
import { CONTACT } from '../story'
import type { Director } from '../film/director'

type Props = { director: Director; current: number }
export function Transport({ director, current }: Props) {
  const [full, setFull] = useState(false)
  useEffect(() => {
    const changed = () => setFull(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', changed)
    return () => document.removeEventListener('fullscreenchange', changed)
  }, [])
  const fullscreen = () => {
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => {})
    else void document.documentElement.requestFullscreen().catch(() => {})
  }
  const end = current === CONTACT
  return (
    <div className="transport flex items-center justify-end" role="group" aria-label="Scene navigation">
      <button className={`scroll-cue flex items-center ${current > 0 && !end ? 'small-cue' : ''}`} onClick={() => end ? director.go(0) : director.advance(1)}>
        {end ? <ArrowUp /> : <ArrowDown />}<span>{end ? 'Back to top' : current === 0 ? 'Scroll to explore' : 'Scroll'}</span>
      </button>
      {document.fullscreenEnabled && <button type="button" onClick={fullscreen} className="fullscreen" aria-label={full ? 'Exit full screen' : 'Full screen'} title={full ? 'Exit full screen' : 'Full screen'}>{full ? <Minimize /> : <Maximize />}</button>}
    </div>
  )
}
