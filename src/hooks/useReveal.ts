import { useEffect } from 'react'

/**
 * Entrance for the parts of each section: they fade up once as they arrive.
 *
 * This is not scroll-linked choreography. Nothing is tied to scroll position,
 * nothing moves while you scroll, and each element animates once and then stays
 * put. Under prefers-reduced-motion the observer never runs and everything is
 * visible from the start.
 */
export function useReveal(): void {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const items = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    for (const el of items) el.classList.add('pre-reveal')

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          const el = e.target as HTMLElement
          el.classList.add('revealed')
          io.unobserve(el)
        }
      },
      { rootMargin: '0px 0px -12% 0px' },
    )
    for (const el of items) io.observe(el)

    // Sections mount lazily, so pick up the ones that arrive later.
    const mo = new MutationObserver(() => {
      for (const el of document.querySelectorAll<HTMLElement>('[data-reveal]:not(.pre-reveal):not(.revealed)')) {
        el.classList.add('pre-reveal')
        io.observe(el)
      }
    })
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [])
}
