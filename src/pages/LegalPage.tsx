import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import type { ReactNode } from 'react'
import { siteConfig } from '../lib/site-config'

/** Shared shell for the privacy and terms pages. */
export default function LegalPage({
  title,
  updated,
  children,
}: {
  title: string
  updated: string
  children: ReactNode
}) {
  useEffect(() => {
    document.title = `${title} | ${siteConfig.company.name}`
    window.scrollTo(0, 0)
  }, [title])

  return (
    <div className="min-h-screen">
      <header className="border-b border-rule">
        <div className="shell py-6">
          <Link to="/" className="link inline-flex items-center gap-2 text-[15.5px]">
            <ArrowLeft size={15} strokeWidth={1.7} />
            Back to site
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-[70ch] px-6 md:px-10 py-16 md:py-24">
        <h1 className="text-head">
          {title}
        </h1>
        <p className="mt-4 text-small text-ink-muted">
          Last updated {updated}
        </p>
        <hr className="rule my-10" />
        <div className="legal-body space-y-6 text-[18px] leading-[1.7] text-ink-body">{children}</div>
      </main>

      <footer className="border-t border-rule band-soft">
        <div className="shell py-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-ink-muted">
          <span>
            &copy; {new Date().getFullYear()} {siteConfig.company.name}
          </span>
          <Link to="/privacy" className="link">
            Privacy policy
          </Link>
          <Link to="/terms" className="link">
            Terms and conditions
          </Link>
        </div>
      </footer>
    </div>
  )
}
