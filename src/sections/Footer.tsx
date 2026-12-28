import { property } from '../content/property'
import { footer, places } from '../content/stay'
import { goTo } from '../ui/Nav'

export function Footer() {
  return (
    <footer className="footer">
      <p className="wordmark">{property.name}</p>
      <nav aria-label="Footer"><ul>{places.map((p) => <li key={p.id}><a className="link" href={`#${p.id}`} onClick={goTo(p.id)}>{p.label}</a></li>)}</ul></nav>
      <div className="small-print">
        <p>Legal name: {property.legalName ?? <span className="pending">To be confirmed</span>}</p>
        <p>Privacy notice: <span className="pending">Needed before enquiries open</span></p>
        <p>{footer.photographs}</p>
        <p>{footer.times}</p>
      </div>
    </footer>
  )
}
