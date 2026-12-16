import { useEffect, useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { trackEvent } from '../../lib/analytics'

const NAV = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Process', href: '#process' },
  { label: 'FAQ', href: '#faq' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = (): void => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ${
        scrolled ? 'bg-white/90 backdrop-blur-xl shadow-[0_1px_0_var(--rule)]' : ''
      }`}
    >
      <div className="shell h-[76px] flex items-center justify-between gap-6">
        <a href="#home" className="flex items-center gap-2.5 no-underline shrink-0">
          <img src="/logo.webp" alt="" width={32} height={32} className="w-8 h-8 rounded-full" />
          <span className="font-extrabold text-ink tracking-[-0.03em]">Utkarsh</span>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="text-small font-semibold text-ink-muted no-underline hover:text-ink transition-colors">
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href="#contact" onClick={() => trackEvent('cta_click', { cta: 'nav' })} className="hidden sm:inline-flex btn btn-plain !min-h-[44px] !px-5 !text-[15px]">
            Get a quote
          </a>

          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <button aria-label="Open menu" className="lg:hidden grid place-items-center w-11 h-11 rounded-xl bg-paper-soft text-ink">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-[60] bg-ink/30" />
              <Dialog.Content className="fixed inset-y-0 right-0 z-[61] w-full max-w-[320px] bg-white p-6 flex flex-col focus:outline-none">
                <div className="flex items-center justify-between mb-8">
                  <Dialog.Title className="font-extrabold text-ink">Menu</Dialog.Title>
                  <Dialog.Close aria-label="Close menu" className="grid place-items-center w-11 h-11 rounded-xl bg-paper-soft text-ink">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
                  </Dialog.Close>
                </div>
                <ul className="list-none m-0 p-0 grid gap-1">
                  {NAV.map((n) => (
                    <li key={n.href}>
                      <a href={n.href} onClick={() => setOpen(false)} className="block py-3 text-lead font-bold text-ink no-underline">
                        {n.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <a href="#contact" onClick={() => setOpen(false)} className="btn btn-hot mt-auto w-full">Get a quote</a>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  )
}
