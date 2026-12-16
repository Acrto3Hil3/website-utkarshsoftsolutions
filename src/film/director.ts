import { chapters, clamp, ease, CONTACT, VISION } from '../story'
import { preparePlates } from './passages'
import { warmFrame } from './media'
import { Optics } from './optics'
import { Particles } from './particles'

type Callbacks = { current: (index: number) => void }
type Cut = { from: number; to: number; progress: number; duration: number }

// Wheel, swipe, keyboard and chapter links use the same reversible transition.
export class Director {
  private stage!: HTMLElement
  private shots: HTMLElement[] = []
  private callbacks!: Callbacks
  private optics?: Optics
  private stars!: Particles
  private plates!: ReturnType<typeof preparePlates>
  private raf = 0
  private last = 0
  private lastDraw = -1
  private wheelDistance = 0
  private lastWheel = 0
  private lastTurn = -Infinity
  private turnDirection = 0
  private swipe?: { x: number; y: number }
  private pending: number | null = null
  private bridge = 0
  private sunrise?: HTMLElement | null
  private entered = 0
  private step = 1
  private frame = 0
  private target = 0
  private current = -1
  private frozen = false
  private reduced = false
  private slowFrames = 0
  private cut: Cut | null = null
  private motionTime = 0
  private x = 0
  private y = 0
  private mouseX = 0
  private mouseY = 0
  private dirty = true

  mount(stage: HTMLElement, callbacks: Callbacks) {
    this.stage = stage
    this.callbacks = callbacks
    this.shots = Array.from(stage.querySelectorAll('[data-scene]'))
    this.current = -1
    this.shots.forEach(shot => { shot.inert = true; shot.removeAttribute('data-visible') })
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    this.reduced = media.matches
    this.stars = new Particles(stage)
    this.plates = preparePlates(stage)
    if (!this.reduced) this.optics = new Optics(stage)
    this.measure()
    const initial = this.hashIndex()
    this.frame = this.target = initial < 0 ? clamp(Math.round(scrollY / this.step), 0, CONTACT) : initial
    warmFrame(stage.querySelector<HTMLElement>('.masthead') ?? undefined)
    this.syncScroll()
    this.last = performance.now()
    this.paint()
    this.raf = requestAnimationFrame(this.tick)
    const events: [string, EventListener][] = [
      ['resize', this.resize], ['scroll', this.scroll],
      ['touchstart', this.touchStart as EventListener], ['touchmove', this.touchMove as EventListener],
      ['touchend', this.touchEnd], ['touchcancel', this.touchEnd],
      ['pointermove', this.pointer as EventListener], ['hashchange', this.hashChange],
    ]
    for (const [name, fn] of events) window.addEventListener(name, fn, { passive: true })
    window.addEventListener('wheel', this.wheel, { passive: false })
    document.addEventListener('visibilitychange', this.visibility)
    media.addEventListener('change', this.motionPreference)
    return () => {
      cancelAnimationFrame(this.raf)
      for (const [name, fn] of events) window.removeEventListener(name, fn)
      window.removeEventListener('wheel', this.wheel)
      document.removeEventListener('visibilitychange', this.visibility)
      media.removeEventListener('change', this.motionPreference)
      this.optics?.dispose()
    }
  }

  private get opening() { return this.stage.hasAttribute('data-opening') }
  private hashIndex = () => chapters.findIndex(c => `#${c.id}` === location.hash)
  private hashChange = () => this.go(Math.max(0, this.hashIndex()))
  private setAddress(index: number) {
    const hash = index === 0 ? '' : `#${chapters[index].id}`
    if (location.hash !== hash) history.replaceState(history.state, '', location.pathname + location.search + hash)
  }
  private measure() {
    this.step = Math.max(1, (document.documentElement.scrollHeight - innerHeight) / CONTACT)
  }
  private resize = () => {
    const oldStep = this.step
    this.measure()
    if (Math.abs(this.step - oldStep) > 1) this.syncScroll()
    this.stars.resize()
    this.dirty = true
    this.lastDraw = -1
  }
  private motionPreference = (e: MediaQueryListEvent) => {
    this.reduced = e.matches
    this.dirty = true
    if (this.reduced) { this.optics?.dispose(); this.optics = undefined }
    else this.optics = new Optics(this.stage)
  }
  private pointer = (event: PointerEvent) => {
    if (event.pointerType === 'touch' || this.reduced) return
    this.mouseX = event.clientX / innerWidth - 0.5
    this.mouseY = event.clientY / innerHeight - 0.5
  }
  private syncScroll() {
    const destination = this.target * this.step
    if (Math.abs(scrollY - destination) > 0.5) window.scrollTo(0, destination)
  }
  private scroll = () => {
    if (this.opening) { this.syncScroll(); return }
    if (this.frozen) return
    const next = clamp(scrollY / this.step, 0, CONTACT)
    if (Math.abs(next - this.target) < 0.0015) return
    // Direct scroll-to and accessibility commands may span the entire film.
    // Dissolve directly to their destination rather than racing through it.
    const to = Math.round(next)
    if (to !== Math.round(this.target)) this.go(to)
  }
  private wheel = (event: WheelEvent) => {
    if (this.frozen || event.ctrlKey || event.metaKey || event.defaultPrevented || !event.deltaY) return
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return
    if (event.cancelable) event.preventDefault()
    if (this.opening) return
    const now = performance.now()
    const direction = Math.sign(event.deltaY)
    const delta = event.deltaY * (event.deltaMode === 1 ? 18 : event.deltaMode === 2 ? this.step : 1)
    const fresh = now - this.lastWheel > 175 || direction !== this.turnDirection
    this.lastWheel = now
    this.turnDirection = direction
    if (fresh) {
      this.wheelDistance = 0
      this.lastTurn = -Infinity
    }
    // Consume a trackpad's inertial tail without accumulating a queue of cuts.
    if (now - this.lastTurn < 810) return
    this.wheelDistance += delta
    if (Math.abs(this.wheelDistance) < (this.lastTurn < 0 ? 32 : 92)) return
    this.wheelDistance = 0
    this.lastTurn = now
    this.advance(direction)
  }
  private touchStart = (e: TouchEvent) => {
    this.swipe = undefined
    if (this.opening || this.frozen || e.touches.length !== 1 || (e.target as Element).closest('input,dialog')) return
    this.swipe = { x: e.touches[0].clientX, y: e.touches[0].clientY }
  }
  private touchEnd = () => { this.swipe = undefined }
  private touchMove = (e: TouchEvent) => {
    if (!this.swipe || e.touches.length !== 1) return
    const dy = this.swipe.y - e.touches[0].clientY
    if (Math.abs(dy) < 35 || Math.abs(dy) < Math.abs(this.swipe.x - e.touches[0].clientX)) return
    this.swipe = undefined
    this.advance(Math.sign(dy))
  }
  advance(direction: number) {
    if (this.cut) {
      if (direction !== Math.sign(this.cut.to - this.cut.from)) this.go(this.cut.from)
      else if (this.cut.progress > 0.48) this.go(this.cut.to + direction)
    } else {
      this.go(this.current + direction)
    }
  }
  private visibility = () => {
    this.last = performance.now()
  }
  lock(frozen: boolean) {
    this.frozen = frozen
    this.pending = null
    this.wheelDistance = 0
    this.stage.toggleAttribute('data-held', frozen)
    this.last = performance.now()
  }
  go(requested: number) {
    if (this.opening) return
    const to = clamp(requested, 0, CONTACT)
    const from = this.current
    this.pending = null
    warmFrame(this.shots[to])
    if (this.cut && !this.reduced) {
      // Reverse along the exact same curve, or keep only the last request.
      if (to === this.cut.to) return
      if (to !== this.cut.from) { this.pending = to; return }
      this.cut = { ...this.cut, from: this.cut.to, to, progress: 1 - this.cut.progress }
    } else if (from !== to && !this.reduced) {
      this.cut = { from, to, progress: 0, duration: Math.abs(to - from) > 1 ? 1020 : 890 }
    } else {
      this.cut = null
      this.frame = to
    }
    this.target = to
    this.syncScroll()
    this.dirty = true
    this.setAddress(to)
  }

  private updateShot(delta: number) {
    const el = this.shots[this.current]
    const d = this.reduced ? 0 : delta
    const sweep = clamp(1 - (0.5 - Math.abs(d)) / 0.46)
    const fade = ease(sweep)
    this.bridge = sweep === 0 ? 0 : d > 0 ? sweep * 0.5 : 1 - sweep * 0.5
    const dolly = d * (0.25 + 0.5 * fade)
    el.style.opacity = (1 - fade).toFixed(3)
    el.style.setProperty('--d', dolly.toFixed(4))
    el.style.setProperty('--text', (1 - fade * 0.56).toFixed(3))
    el.style.setProperty('--lift', `${(-dolly * 78).toFixed(2)}px`)
    this.stage.style.setProperty('--seam', fade.toFixed(3))
  }

  private paint() {
    const closest = this.cut ? (this.cut.progress < 0.5 ? this.cut.from : this.cut.to) : Math.round(this.frame)
    if (closest !== this.current) {
      if (this.current !== -1 && !this.cut) this.setAddress(closest)
      const previous = this.shots[this.current]
      if (previous) {
        previous.inert = true
        previous.removeAttribute('data-visible')
      }
      this.current = closest
      this.lastDraw = -1
      const next = this.shots[closest]
      next.setAttribute('data-visible', '')
      next.inert = false
      this.sunrise = next.querySelector<HTMLElement>('.sunrise')
      this.entered = this.motionTime
      warmFrame(next)
      warmFrame(this.shots[closest + 1])
      warmFrame(this.shots[closest - 1])
      this.callbacks.current(this.current)
    }
    const delta = this.cut ? (this.cut.progress - Number(closest === this.cut.to)) * Math.sign(this.cut.to - this.cut.from) : this.frame - closest
    this.updateShot(delta)
  }

  private tick = (now: number) => {
    this.raf = requestAnimationFrame(this.tick)
    const elapsed = Math.max(0, now - this.last)
    const dt = Math.min(elapsed, 100)
    this.last = now
    // Don't render a second, hidden scene underneath the sunrise.
    if (this.frozen || document.hidden || this.opening) return
    const before = this.frame
    if (this.cut) {
      const { from, to, duration } = this.cut
      this.cut.progress = this.reduced ? 1 : Math.min(1, this.cut.progress + Math.min(dt, 50) / duration)
      const mix = ease(this.cut.progress)
      this.frame = from + (to - from) * mix
      if (mix >= 1) {
        this.frame = this.target
        this.cut = null
        this.dirty = true
        if (this.pending !== null) this.go(this.pending)
      }
    }
    const changed = before !== this.frame || this.dirty
    if (changed) { this.paint(); this.dirty = false }
    if (!this.reduced) this.motionTime += dt / 1000
    if (this.sunrise) {
      const rise = this.reduced ? 1 : (this.motionTime - this.entered) / 2.85
      this.sunrise.style.setProperty('--rise', ease(clamp(rise)).toFixed(3))
    }
    if (this.reduced && !changed && this.lastDraw >= 0) return
    if (!this.reduced && this.slowFrames < 10) {
      this.slowFrames = Math.max(0, this.slowFrames + (dt > 36 ? 1 : -1))
      if (this.slowFrames === 10) this.stage.setAttribute('data-efficient', '')
    }
    if (now - this.lastDraw < 30 && !this.reduced && this.lastDraw >= 0 && !this.bridge) return
    const gap = Math.min(now - this.lastDraw, 100)
    this.lastDraw = now
    const factor = 1 - Math.exp(-gap / 350)
    this.x += (this.mouseX - this.x) * factor
    this.y += (this.mouseY - this.y) * factor
    if (Math.abs(this.mouseX - this.x) + Math.abs(this.mouseY - this.y) > 0.0005) {
      this.stage.style.setProperty('--mx', this.x.toFixed(4))
      this.stage.style.setProperty('--my', this.y.toFixed(4))
    }
    if (this.current === 0 && !this.stage.hasAttribute('data-efficient')) this.optics?.draw(this.motionTime, this.cut ? 0 : this.frame, this.x, this.y)
    this.stars.draw(this.motionTime, this.frame, this.x, this.y, this.reduced, this.bridge)
    if (this.current === VISION) this.stars.orbit(this.motionTime, this.cut || this.reduced ? 0 : this.frame - VISION, this.x, this.y)
    if (!this.reduced) this.plates(this.motionTime, changed)
  }
}
