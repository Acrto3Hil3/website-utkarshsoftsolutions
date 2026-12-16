import garage from '../assets/originals/gupta-garage.png'
import quantaraOverview from '../assets/originals/quantara-overview.png'
import quantaraIntelligence from '../assets/originals/quantara-news.png'

export { garage, quantaraOverview, quantaraIntelligence }

// Tiny copies of the real artwork ship inside the bundle, independently of the
// /film requests. They're also usable on browsers without a WebP decoder.
const previews = import.meta.glob<string>('../assets/preview/*.{jpg,png}', { eager: true, import: 'default', query: '?inline' })
// The original PNGs are the primary images. The lossless WebPs are backups,
// not substitutes for a missing import. The same retry covers supporting art.
const publicFiles = new Map<string, string>([
  [garage, '/film/ref_1.webp'],
  [quantaraOverview, '/film/ref_2.webp'],
  [quantaraIntelligence, '/film/ref_3.webp'],
])
const copies = import.meta.glob<string>('../../public/film/*.webp', { eager: true, import: 'default', query: '?url' })
for (const [file, url] of Object.entries(copies)) publicFiles.set(url, file.slice('../../public'.length))
const retry = new WeakMap<HTMLImageElement, string>()
export function posterURL(key: string) {
  return previews[`../assets/preview/${key}.jpg`] ?? previews[`../assets/preview/${key}.png`] ?? previews['../assets/preview/ether.jpg']
}
function previewFor(img: HTMLImageElement) {
  const src = img.getAttribute('src') ?? ''
  const key = (publicFiles.get(src) ?? src).match(/^\/(?:film\/)?([\w-]+)\.(?:webp|svg)(?:\?|$)/)?.[1]
  if (key) return posterURL(key)
}

function poster(img: HTMLImageElement, preview: string) {
  img.style.backgroundImage = `url('${preview}')`
  img.style.backgroundSize = '100% 100%'
  img.addEventListener('load', () => {
    img.style.removeProperty('background-image')
    img.style.removeProperty('background-size')
  }, { once: true })
}

export function recoverImage(event: Event) {
  const img = event.target
  if (!(img instanceof HTMLImageElement)) return
  const preview = previewFor(img)
  const src = img.getAttribute('src') ?? ''
  const copy = publicFiles.get(src) ?? copies[`../../public${src}`]
  if (copy && copy !== src && retry.get(img) !== src) {
    if (preview && !img.style.backgroundImage) poster(img, preview)
    retry.set(img, copy)
    img.addEventListener('load', () => retry.delete(img), { once: true })
    img.src = copy
  } else if (preview) img.src = preview
}

// Decode offscreen, before a scroll, jump or chapter cut needs the pixels.
export function warmFrame(shot?: HTMLElement) {
  shot?.querySelectorAll<HTMLImageElement>('img:not([loading="lazy"])').forEach(img => {
    if (!img.complete && !img.style.backgroundImage && !img.closest('.service-art')) {
      const preview = previewFor(img)
      if (preview) poster(img, preview)
    }
    if (!img.complete) img.fetchPriority = 'high'
    img.decode?.().catch(() => { /* Native error events handle the retry. */ })
  })
}
