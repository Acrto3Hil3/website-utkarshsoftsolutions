import { clamp } from '../story'

const TAU = Math.PI * 2

export class Particles {
  private dust: CanvasRenderingContext2D
  private sphere: CanvasRenderingContext2D
  private w = 0
  private h = 0
  private previous = 0
  private velocity = 0
  private dots: { x: number; y: number; phase: number; depth: number; scale: number }[] = []
  private points: [number, number, number][] = []
  private sprite: HTMLCanvasElement

  constructor(root: HTMLElement) {
    this.dust = root.querySelector<HTMLCanvasElement>('.particles')!.getContext('2d')!
    this.sphere = root.querySelector<HTMLCanvasElement>('.constellation')!.getContext('2d')!
    this.sprite = document.createElement('canvas')
    this.sprite.width = this.sprite.height = 44
    const ctx = this.sprite.getContext('2d')!
    const gradient = ctx.createRadialGradient(22, 22, 0, 22, 22, 22)
    gradient.addColorStop(0, '#fff')
    gradient.addColorStop(0.15, '#c0dcff')
    gradient.addColorStop(0.32, '#87baff82')
    gradient.addColorStop(1, '#406dff00')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 44, 44)
    // A fixed seed keeps the composition consistent when reversing the film.
    let seed = 51363
    const random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
    for (let i = 0; i < 360; i++) {
      this.dots.push({ x: random() - 0.5, y: random() - 0.5, phase: random() * TAU, depth: random(), scale: random() ** 3 })
    }
    this.resize()
  }

  resize() {
    const w = this.w = this.dust.canvas.clientWidth
    const h = this.h = this.dust.canvas.clientHeight
    const dpr = Math.min(1.4, devicePixelRatio, 1520 / Math.max(w,h))
    for (const ctx of [this.dust, this.sphere]) {
      ctx.canvas.width = w * dpr
      ctx.canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const count = Math.min(2550, Math.round(w * 3.3))
    this.points = []
    for (let i = 0; i < count; i++) {
      const y = i / count * 2 - 1
      const r = Math.sqrt(1 - y * y)
      const a = i * 2.3999632
      this.points.push([Math.cos(a) * r, y, Math.sin(a) * r])
    }
  }

  draw(t: number, frame: number, mx: number, my: number, still: boolean, bridge: number) {
    const { w, h, dust: ctx } = this
    const travel = frame - this.previous
    this.previous = frame
    this.velocity = still || Math.abs(travel) > 1 ? 0 : this.velocity * 0.62 + clamp(travel, -0.18, 0.18) * 0.38
    ctx.clearRect(0, 0, w, h)
    if (bridge) this.reflection(bridge)
    ctx.strokeStyle = '#9cbfff'
    ctx.lineCap = 'round'
    const n = Math.min(this.dots.length, 64 + w * 0.21)
    for (let i = 0; i < n; i++) {
      const d = this.dots[i]
      const z = (d.depth + frame * 0.43 + t * 0.011) % 1
      const p = 0.77 + z * z * 0.93
      const x = (0.5 + d.x * p) * w + 15 * Math.sin(t * 0.19 + d.phase) + mx * (9 + 32 * z)
      const y = (0.5 + d.y * p) * h + 19 * Math.cos(t * 0.27 + d.phase) + my * (9 + 40 * z) - 38 * (z - 0.5)
      if (x < 0 || x > w || y < 0 || y > h) continue
      const intensity = Math.min(1, z * 7, (1 - z) * 7) * (0.47 + 0.28 * Math.sin(t * 0.97 + d.phase) + d.scale * 0.21)
      const shade = frame < 0.9 && x < w * 0.455 ? 0.55 : 0.86
      if (Math.abs(this.velocity) > 0.003 && z > 0.27) {
        const tail = this.velocity * z * 0.92
        ctx.globalAlpha = clamp(intensity * shade * 0.31)
        ctx.lineWidth = 0.48 + 0.8 * d.scale
        ctx.beginPath()
        ctx.moveTo(x, y)
        ctx.lineTo(x - (x - 0.5 * w) * tail, y - (y - 0.5 * h) * tail)
        ctx.stroke()
      }
      ctx.globalAlpha = clamp(intensity * shade)
      if (d.scale > 0.52) {
        const size = (3.4 + d.scale * 6.1) * p
        ctx.drawImage(this.sprite, x - size / 2, y - size / 2, size, size)
      } else {
        ctx.fillStyle = i % 7 === 0 ? '#ff9651' : i % 3 ? '#bbe0ff' : '#688eff'
        const r = (0.8 + d.scale * 1.15) * p
        ctx.fillRect(x, y, r, r)
      }
    }
  }

  // A continuous band of optical fibres catches the light between chapters.
  // It follows the cut itself, so reversing a gesture unwinds the same wave.
  private reflection(progress: number) {
    const { dust: ctx, w, h } = this
    const energy = Math.sin(progress * Math.PI) ** 2
    const tilt = (progress - 0.5) * 0.76
    const height = Math.min(w * 0.27, h * 0.42)
    ctx.save()
    const g = ctx.createLinearGradient(0, 0, w, 0)
    g.addColorStop(0, '#4e7fff00')
    g.addColorStop(0.29, '#75afff')
    g.addColorStop(0.5, '#fff4db')
    g.addColorStop(0.72, '#ff974f')
    g.addColorStop(1, '#ff814300')
    ctx.strokeStyle = g
    ctx.translate(0, h * 0.5)
    ctx.globalCompositeOperation = 'lighter'
    for (let i = 0; i < 36; i++) {
      const a = tilt * 4 + i * 0.069
      const y = height * (tilt + 0.46 * Math.sin(a))
      const offset = height * (Math.sin(a * 0.83) - 0.7) * 0.23
      ctx.beginPath()
      ctx.moveTo(-0.03 * w, -y + offset)
      ctx.bezierCurveTo(w * 0.26, 1.6 * y, w * 0.4, -y * 0.35, w * 0.5, offset * 0.22)
      ctx.bezierCurveTo(w * 0.65, y * 0.6, w * 0.78, -y * 1.58, w * 1.03, y + offset)
      ctx.lineWidth = i % 6 ? 0.9 : 3.4
      ctx.globalAlpha = energy * (i % 6 ? 0.12 + i % 5 * 0.047 : 0.05)
      ctx.stroke()
    }
    ctx.restore()
  }

  orbit(t: number, delta: number, mx: number, my: number) {
    const { w, h, sphere: ctx } = this
    ctx.clearRect(0, 0, w, h)
    const radius = Math.min(w * 0.475, h * 0.413) * (1 + delta * 0.34)
    const a = t * 0.18 + delta * 1.39 + mx * 0.35
    const b = 0.16 * Math.cos(t * 0.3) + my * 0.25
    const s = Math.sin(a), c = Math.cos(a), sin = Math.sin(b), cos = Math.cos(b)
    ctx.globalCompositeOperation = 'lighter'
    for (let i = 0; i < this.points.length; i++) {
      const [x, y, z] = this.points[i]
      const z1 = z * c + x * s
      const z2 = z1 * cos - y * sin
      const k = 1 + Math.sin(7 * x - 3 * y + t) * 0.047 + 0.052 * Math.cos(5 * z - 9 * y + t * 1.1)
      const p = radius * k * 3.6 / (3.6 - z2)
      const u = (x * c - z * s) * p + w / 2
      const v = (y * cos + z1 * sin) * p + h / 2
      ctx.globalAlpha = clamp((0.27 + 0.13 * Math.cos(i * 5 + t) + z2 * 0.18) * (1 - Math.abs(z2) * 0.59))
      const size = 0.76 + (i % 11) * 0.083 + (w > 840 ? 0.29 : 0)
      if (i % 6 === 0) ctx.drawImage(this.sprite, u - 5, v - 5, 10, 10)
      else {
        ctx.fillStyle = u + v > (w + h) * 0.54 && i % 3 ? '#ff8e3f' : i % 3 ? '#b3e1ff' : '#5f95ff'
        ctx.fillRect(u, v, size, size)
      }
    }
    ctx.lineWidth = 0.64
    for (let i = 0; i < 9; i++) {
      const rx = radius * (1.06 + i * 0.033)
      const ry = radius * (0.36 + 0.25 * Math.sin(i * 0.085 + t * 0.21))
      const angle = -0.4 + 0.035 * i + a / 7
      const end = t * 0.4 + i * 0.05 + Math.PI * 1.66
      ctx.strokeStyle = i < 5 ? '#98c6ff' : '#ff9050'
      ctx.globalAlpha = 0.15 + 0.085 * Math.cos(i * 0.56 + t * 0.45)
      ctx.beginPath()
      ctx.ellipse(w / 2, h / 2, rx, ry, angle, t * 0.4 + i * 0.07, end)
      ctx.stroke()
      if (i % 4 === 0) {
        const x = rx * Math.cos(end), y = ry * Math.sin(end)
        ctx.globalAlpha = 0.88
        ctx.drawImage(this.sprite, w / 2 + x * Math.cos(angle) - y * Math.sin(angle) - 8, h / 2 + x * Math.sin(angle) + y * Math.cos(angle) - 8, 16, 16)
      }
    }
  }
}
