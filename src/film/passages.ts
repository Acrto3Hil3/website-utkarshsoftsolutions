import { clamp, ease } from '../story'
import monogramMask from '../assets/preview/us-mask.txt?raw'

// The plates share a 1536 × 1024 coordinate system. Only the visible shot is
// composited, with the scroll position controlling the camera in both directions.
type Painter = (ctx: CanvasRenderingContext2D, image: HTMLImageElement, time: number, progress: number, efficient: boolean) => void
const tau = 2 * Math.PI
const W = 1536, H = 1024

function bloom(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, color: string) {
  ctx.save()
  ctx.globalCompositeOperation = 'lighter'
  ctx.translate(x, y)
  ctx.scale(w, h)
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1)
  g.addColorStop(0, '#fff4d6')
  g.addColorStop(0.12, color + 'b8')
  g.addColorStop(0.45, color + '48')
  g.addColorStop(1, color + '00')
  ctx.fillStyle = g
  ctx.fillRect(-1, -1, 2, 2)
  ctx.restore()
}

const ignition: Painter = (ctx, image, t, p, efficient) => {
  const light = 0.5 + 0.5 * Math.sin(t * 2.2)
  const lift = 4 + 17 * light + 50 * (1 - ease(clamp(p * 2)))
  // A drop comes to rest over the water. Refract the reflection independently.
  ctx.drawImage(image, 0, 0)
  const shade = ctx.createRadialGradient(767, 516, 104, 767, 516, 149)
  shade.addColorStop(0, '#0a111c')
  shade.addColorStop(1, '#0a111c00')
  ctx.fillStyle = shade
  ctx.fillRect(615, 364, 304, 268)
  ctx.save()
  ctx.translate(767, 516 - lift)
  ctx.rotate(0.12 * Math.sin(t * 1.45) + (p - 0.5) * 1.3)
  ctx.beginPath()
  ctx.arc(0, 0, 105, 0, tau)
  ctx.clip()
  ctx.drawImage(image, -767, -516)
  ctx.restore()
  for (let y = 632; !efficient && y < H; y += 4) {
    const depth = (y - 632) / 392
    const shift = (2 + 20 * depth) * Math.sin(t * 2.6 - y * 0.044)
    ctx.drawImage(image, 0, y, W, 4, -shift, y, W + 2 * shift, 4)
  }
  bloom(ctx, 767, 516 - lift, 70 + light * 95, 30 + light * 32, '#ff7922')
  for (let i = 0; i < 3; i++) {
    const r = (t * 0.3 + i / 3 + p * 0.45) % 1
    ctx.globalAlpha = Math.sin(r * Math.PI) * 0.5
    ctx.strokeStyle = i === 1 ? '#ffb778' : '#b7dbff'
    ctx.lineWidth = 1.4
    ctx.beginPath()
    ctx.ellipse(767, 696 + r * 27, 54 + 808 * r, 6 + r * 79, 0, 0, tau)
    ctx.stroke()
  }
}

const vault: Painter = (ctx, image, t, p) => {
  const center = 768, horizon = 696
  ctx.translate(center, horizon)
  const zoom = 1.04 + 0.46 * p * p + 0.032 * Math.sin(t * 0.79)
  ctx.scale(zoom, zoom)
  ctx.drawImage(image, -center, -horizon)
  ctx.globalCompositeOperation = 'lighter'
  // Project light along the edges and reflections of the glass columns.
  for (let i = 0; i < 42; i++) {
    const side = i % 2 ? -1 : 1
    const u = (t * (0.22 + 0.01 * (i % 5)) + i * 0.382 + p * 0.43) % 1
    const z = 0.025 / (1.02 - u)
    const x = side * 1100 * z
    const y = (i % 7 + 0.5) * 93 * z
    const trail = i % 3 === 0 ? 0.38 : 0.18
    ctx.globalAlpha = Math.min(0.8, 3 * z)
    ctx.lineWidth = 0.6 + 2 * z
    ctx.strokeStyle = i % 4 < 2 ? '#ffad69' : '#8bcaff'
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(x * (1 - trail), y * (1 - trail))
    ctx.stroke()
  }
}

const relay: Painter = (ctx, image, t, p, efficient) => {
  // Travelling phase offset through the woven fibres; highlights follow the wave.
  const bend = (x: number) => 44 * Math.sin(x / 216 - t * 1.3 + p * 3) + 22 * Math.cos(x / 134 + t * 1.67)
  // On a software renderer use a single affine wave instead of hundreds
  // of full-height resampling operations. Keep the travelling highlights.
  if (efficient) {
    ctx.save()
    ctx.translate(W / 2, H * 0.66 + Math.cos(t * 1.26) * 23)
    ctx.transform(1.07, 0.045 * Math.sin(t), 0.035 * Math.cos(t), 1.06, 0, 0)
    ctx.drawImage(image, -W / 2, -H * 0.66)
    ctx.restore()
  } else for (let x = 0; x < W; x += 4) {
    const offset = bend(x)
    ctx.drawImage(image, x, 0, 4, H, x, offset * 1.6 - 76, 4, H + 152 - offset)
  }
  for (let i = 0; i < 12; i++) {
    const x = W * ((t * (0.13 + i * 0.018) + i * 0.36 + p * 0.44) % 1)
    const y = 694 + (i % 2 ? 98 : -98) * Math.sin((x - 543) / 195) + bend(x)
    bloom(ctx, x, y, i % 4 ? 13 : 28, i % 4 ? 7 : 14, x > 780 ? '#ff7717' : '#528fff')
  }
}

const ascent: Painter = (ctx, image, t, p, efficient) => {
  // Shift nearer ridges much faster than the vanishing point for a low fly-over.
  const height = 440
  const move = 0.11 + 0.46 * p + Math.sin(t * 0.82) * 0.045
  if (efficient) {
    const delta = move * 0.21
    ctx.drawImage(image, -W / 2 * delta, -height * delta, W * (1 + delta), H * (1 + delta))
  } else ctx.drawImage(image, 0, 0)
  for (let y = height; !efficient && y < H; y += 4) {
    const depth = (y - height) / (H - height)
    const width = W / (1 + depth * move)
    const oldY = height + (y - height) / (1 + depth * move * 0.5)
    ctx.drawImage(image, (W - width) / 2, oldY, width, 4 / (1 + depth * move * 0.5) ** 2, 0, y, W, 4)
  }
  const power = 0.48 + 0.21 * Math.sin(t * 1.5) + 0.5 * p
  ctx.globalAlpha = clamp(power)
  bloom(ctx, 769, height, 145, 62, '#fc7e37')
  bloom(ctx, 769, height, 635 * power, 3, '#ff935c')
}

const turbine: Painter = (ctx, image, t, p) => {
  ctx.translate(768, 490)
  // Counter-rotating nested glass rings.
  for (let layer = 0; layer < 3; layer++) {
    ctx.save()
    const angle = t * 0.12 + p * 1.25
    if (layer) {
      ctx.beginPath()
      ctx.arc(0, 0, layer === 1 ? 504 : 348, 0, tau)
      ctx.clip()
    }
    const scale = layer ? 1.04 : 1.32 + 0.25 * p
    ctx.scale(scale, scale)
    ctx.rotate(layer === 1 ? -angle : layer ? angle * 1.35 : Math.sin(angle) * 0.23)
    ctx.drawImage(image, -768, -490)
    ctx.restore()
  }
  ctx.globalCompositeOperation = 'lighter'
  for (let i = 0; i < 100; i++) {
    const a = i * 2.4 + 0.08 * Math.sin(t * 0.5)
    const phase = (i * 0.283 + t * 0.46 + p * 2.7) % 1
    const r = 226 + phase * phase * 760
    const tail = 5 + 0.26 * r * phase
    ctx.globalAlpha = phase * 0.63
    ctx.strokeStyle = Math.cos(a) > 0 ? '#ffa86a' : '#8ec5ff'
    ctx.beginPath()
    ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r)
    ctx.lineTo(Math.cos(a) * (r + tail), Math.sin(a) * (r + tail))
    ctx.stroke()
  }
}

function signature(): Painter {
  // 128×128 highlight mask sampled from the US monogram and name. Keeping it local
  // lets the particles start even before image decode or with canvas reads disabled.
  const pixels = monogramMask.replace(/\s/g, '')
  const sparks: { x: number; y: number; seed: number; warm: boolean }[] = []
  for (let i = 0; i < pixels.length; i++) {
    if (pixels[i] === '.') continue
    sparks.push({ x: (i % 128 - 63.5) * 4, y: (Math.floor(i / 128) - 63.5) * 4,
      seed: (i * 2.47213596) % 1, warm: pixels[i] === 'W' })
  }
  return (ctx, image, t, formation) => {
    // Converge on the lettering before dissolving into the supplied artwork.
    const spread = 0.72 * (1 - clamp(formation / 0.68)) ** 2
    const resolved = ease(clamp((formation - 0.6) / 0.4))
    image.parentElement!.style.setProperty('--seal', resolved.toFixed(3))
    if (resolved === 1) return
    ctx.translate(W / 2, H / 2)
    ctx.globalCompositeOperation = 'lighter'
    for (const dot of sparks) {
      const a = dot.seed * tau + t * 0.26 + spread * 2.2
      const r = spread * (0.6 + dot.seed) * 490 + 0.73 * Math.sin(3 * t + a)
      const x = dot.x + Math.cos(a * 2) * r * 1.7
      const y = dot.y + Math.sin(a * 3) * r
      const side = 1.8 + 1.6 * dot.seed
      ctx.fillStyle = dot.warm ? '#ff872f' : '#cde4ff'
      ctx.globalAlpha = (1 - resolved) * (0.76 + 0.24 * Math.sin(a * 13 + t))
      ctx.fillRect(x, y, side, side)
      if (dot.seed > 0.994) bloom(ctx, x, y, 16, 10, dot.warm ? '#ff6417' : '#438bff')
    }
  }
}

export function preparePlates(root: HTMLElement) {
  const painters: Record<string, Painter> = { ignition, vault, relay, ascent, turbine, signature: signature() }
  const plates = Array.from(root.querySelectorAll<HTMLElement>('[data-plate]'), node => {
    const shot = node.closest<HTMLElement>('[data-scene]')!
    return { shot, name: node.dataset.plate!, image: node.querySelector('img')!, canvas: node.querySelector('canvas')!, start: null as number | null }
  })
  let last = -1
  return (t: number, changed: boolean) => {
    if (!changed && t - last < 1 / 32) return
    last = t
    for (const plate of plates) {
      const { shot, image, canvas, name } = plate
      if (!shot.hasAttribute('data-visible')) {
        plate.start = null
        if (canvas.width) {
          canvas.width = 0
          canvas.style.opacity = '0'
          if (name === 'signature') image.parentElement!.style.removeProperty('--seal')
        }
        continue
      }
      // On narrow screens scale down the drawing buffer, not the layout.
      // Keep the original still visible if only the preview is available.
      if (name !== 'signature' && (!image.complete || image.naturalWidth !== W)) continue
      if (name === 'signature' && image.parentElement!.style.getPropertyValue('--seal') === '1.000') continue
      const efficient = root.hasAttribute('data-efficient')
      // These are supporting backdrops. On a software renderer keep the
      // camera and the service sculpture in motion, but rasterise just once.
      if (efficient && shot.classList.contains('service') && canvas.style.opacity === '1') continue
      const width = innerWidth < 800 ? (efficient ? 768 : 1152) : efficient ? 1152 : W
      if (canvas.width !== width) { canvas.width = width; canvas.height = width * H / W }
      const ctx = canvas.getContext('2d')
      if (!ctx) continue
      // Restart the assembly on each entry from either scroll direction.
      if (plate.start === null) plate.start = t
      // On a cold connection hold the assembled particles, never a blank frame.
      if (name === 'signature' && (!image.complete || !image.naturalWidth)) {
        plate.start = Math.max(plate.start, t - 1)
      }
      const local = t - plate.start
      const progress = name === 'signature' ? clamp(local / 1.68) : 0.5
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.save()
      ctx.scale(width / W, width / W)
      painters[name](ctx, image, t, progress, efficient)
      ctx.restore()
      if (canvas.style.opacity !== '1') canvas.style.opacity = '1'
      if (name === 'turbine') {
        const step = clamp(local / 1.14 - 0.44, 0, 4)
        const phase = Math.floor(step) + ease(clamp((step % 1 - 0.27) / 0.46))
        shot.style.setProperty('--phase', String(phase))
      }
    }
  }
}
