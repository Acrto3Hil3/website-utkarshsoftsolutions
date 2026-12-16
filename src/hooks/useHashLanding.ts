import { useEffect } from 'react'

/**
 * Scrolls to the `#anchor` in the URL on first load.
 *
 * Needed because the below-the-fold sections are code-split: on a direct hit to
 * `/#contact` the browser performs its hash scroll before that chunk has
 * mounted, and lands in empty space. This waits for the element to exist rather
 * than guessing with a timeout, which is what the previous version did.
 *
 * Ordinary in-page scrolling is left to the browser (`scroll-behavior: smooth`
 * in globals.css). No scroll library.
 */
export function useHashLanding(): void {
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (!id) return

    const jump = (): boolean => {
      const el = document.getElementById(id)
      if (!el) return false
      el.scrollIntoView()
      return true
    }
    if (jump()) return

    const observer = new MutationObserver(() => {
      if (jump()) observer.disconnect()
    })
    observer.observe(document.body, { childList: true, subtree: true })
    const giveUp = window.setTimeout(() => observer.disconnect(), 8000)

    return () => {
      observer.disconnect()
      clearTimeout(giveUp)
    }
  }, [])
}
