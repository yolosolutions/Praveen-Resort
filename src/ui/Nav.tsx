import { property } from '../content/stay'
import { scrollToId } from '../motion/clock'

export function Nav({ onEnquire }: { onEnquire: () => void }) {
  const go = (id: string) => (e: React.MouseEvent) => { e.preventDefault(); scrollToId(id) }
  return (
    <header className="nav">
      <a href="#afternoon" onClick={go('afternoon')} className="wordmark">{property.name}</a>
      <nav aria-label="Main" className="flex items-center gap-8">
        <a href="#water" onClick={go('water')} className="link max-sm:hidden">The water</a>
        <a href="#fire" onClick={go('fire')} className="link max-sm:hidden">The fire</a>
        <button type="button" className="btn nav-ask" onClick={onEnquire}>Enquire</button>
      </nav>
    </header>
  )
}
