import { useRef, type MouseEvent } from 'react'
import { property } from '../content/property'
import { places } from '../content/stay'
import { scrollToId } from '../motion/clock'

export const goTo = (id: string) => (e: MouseEvent) => { e.preventDefault(); scrollToId(id) }

export function Nav() {
  const menu = useRef<HTMLDialogElement>(null)
  const pick = (id: string) => (e: MouseEvent) => { e.preventDefault(); menu.current!.close(); scrollToId(id) }
  return (
    <header className="nav">
      <a href="#afternoon" onClick={goTo('afternoon')} className="wordmark">{property.name}</a>
      <nav aria-label="Main">
        {places.filter((p) => p.short).map((p) => <a key={p.id} href={`#${p.id}`} onClick={goTo(p.id)} className="link bar-link">{p.label}</a>)}
        <a href="#enquiry" onClick={goTo('enquiry')} className="btn nav-ask">Enquire</a>
        <button type="button" className="menu-open" aria-haspopup="dialog" onClick={() => menu.current!.showModal()}>
          <span className="sr-only">Menu</span>
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M3 9h18M3 15.5h18" /></svg>
        </button>
      </nav>
      <dialog ref={menu} className="menu" aria-label="Menu" onClick={(e) => { if (e.target === e.currentTarget) menu.current!.close() }}>
        <button type="button" className="btn btn-paper menu-close" onClick={() => menu.current!.close()}>Close</button>
        <ul>{places.map((p) => <li key={p.id}><a href={`#${p.id}`} onClick={pick(p.id)}>{p.label}</a></li>)}</ul>
      </dialog>
    </header>
  )
}
