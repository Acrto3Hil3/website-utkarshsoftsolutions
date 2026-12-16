import { useEffect, useRef } from 'react'

/**
 * A background clip.
 *
 * Muted, looped, inline, and decorative: nothing on the page can only be read
 * from the footage. Playback is tied to visibility, so a clip below the fold
 * never decodes frames, and the whole element is hidden under
 * prefers-reduced-motion by the rule in globals.css.
 */
export default function Clip({
  src,
  className = '',
  eager = false,
}: {
  src: string
  className?: string
  /** The hero clip starts immediately; the rest wait until they are scrolled to. */
  eager?: boolean
}) {
  const ref = useRef<HTMLVideoElement | null>(null)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) void v.play().catch(() => undefined)
        else v.pause()
      },
      { rootMargin: '150px' },
    )
    io.observe(v)

    const onVis = (): void => {
      if (document.hidden) v.pause()
    }
    document.addEventListener('visibilitychange', onVis)

    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  return (
    <video
      ref={ref}
      className={`clip ${className}`}
      src={src}
      muted
      loop
      playsInline
      preload={eager ? 'auto' : 'metadata'}
      autoPlay={eager}
      aria-hidden="true"
      tabIndex={-1}
    />
  )
}
