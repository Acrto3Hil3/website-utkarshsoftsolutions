import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import { extraLinks, primaryLinks } from '../site/catalog'
import { logo } from '../story'

export function Brand({ onClick }: { onClick?: (e: MouseEvent<HTMLAnchorElement>) => void }) {
  return <Link className="brand" to="/" aria-label="Utkarsh Soft Solutions — Home" onClick={onClick}>
    <img className="brand-mark" src={logo} width="56" height="46" alt="Utkarsh Soft Solutions" fetchPriority="high" />
    <img className="brand-word" src="/film/utkarsh.webp" width="138" height="29" alt="" />
  </Link>
}

type Props = { home?: () => void; onMenu?: (isOpen: boolean) => void }
export function SiteHeader({ home, onMenu }: Props) {
  const [more, setMore] = useState(false)
  const popup = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const drawer = useRef<HTMLDialogElement>(null)
  const location = useLocation()
  const secondary = extraLinks.some(([, path]) => location.pathname.startsWith(path))

  useEffect(() => {
    if (!more) return
    function outside(e: Event) {
      if (!popup.current?.contains(e.target as Node)) setMore(false)
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') { setMore(false); trigger.current?.focus() }
    }
    document.addEventListener('keydown', escape)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    return () => {
      document.removeEventListener('keydown', escape)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
    }
  }, [more])

  function follow(e: MouseEvent<HTMLAnchorElement>) {
    if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return
    setMore(false)
    if (drawer.current?.open) { drawer.current.close(); onMenu?.(false) }
    if (home && e.currentTarget.pathname === '/') { e.preventDefault(); home() }
  }
  const links = (list: string[][]) => list.map(([label, to]) => (
    <NavLink key={to} to={to} onClick={follow} end={to === '/'}>{label}</NavLink>
  ))
  return <>
    <header className="masthead flex items-center justify-between">
      <Brand onClick={follow} />
      <nav aria-label="Main" className="primary-nav flex items-center">
        {links(primaryLinks)}
        <div className="more-nav" ref={popup}>
          <button ref={trigger} type="button" aria-expanded={more} aria-controls="more-pages" className={secondary ? 'secondary-active' : ''} onClick={() => setMore(!more)}>More <ChevronDown size={14} /></button>
          {more && <div className="more-links" id="more-pages">{links(extraLinks)}</div>}
        </div>
      </nav>
      <div className="flex items-center header-right">
        <Link className="pill outline-pill talk" to="/contact?quote=1" onClick={follow}>Get a Quote <ArrowUpRight aria-hidden="true" /></Link>
        <button aria-label="Open navigation" className="menu-trigger" onClick={() => { setMore(false); drawer.current?.showModal(); onMenu?.(true) }}><Menu strokeWidth={1.6} /></button>
      </div>
    </header>
    <dialog ref={drawer} className="site-drawer" aria-label="Site navigation" onClose={() => onMenu?.(false)} onClick={e => { if (e.target === e.currentTarget) drawer.current?.close() }}>
      <div className="drawer-body">
        <div className="flex items-center justify-between"><Brand onClick={follow} /><button aria-label="Close navigation" className="round" onClick={() => drawer.current?.close()}><X /></button></div>
        <nav aria-label="Mobile navigation">{links(primaryLinks)}<div>{links(extraLinks)}</div></nav>
        <Link to="/contact?quote=1" onClick={follow} className="pill solid-pill">Get a Quote <ArrowUpRight size={18} /></Link>
      </div>
    </dialog>
  </>
}
