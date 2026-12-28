import { entrance } from '../content/gallery'
import { facilities, property, staying, visiting } from '../content/property'
import { information } from '../content/stay'
import { FactList } from '../ui/FactValue'
import { Caption, Photo } from '../ui/Photo'

/** The practical page of the stay. Everything factual comes from content/property. */
export function Information() {
  return (
    <section id="information" tabIndex={-1} data-page-tone="page-dark" data-still-tone="page-dark" className="information" aria-labelledby="information-title">
      <figure className="entrance"><Photo photo={entrance} sizes="(min-aspect-ratio: 1/1) 84vw, 100vw" /><figcaption><Caption photo={entrance} /></figcaption></figure>
      <h2 id="information-title" data-anchor className="display display-page">{information.title[0]} <em>{information.title[1]}</em></h2>
      <div className="info-columns">
        <div className="info-name">
          <p className="quiet">{property.name}</p>
          {!property.nameConfirmed && <p className="note">Working title. The property’s name is <span className="pending">to be confirmed</span></p>}
          <h3>Here for you</h3>
          <ul className="here">
            {facilities.map((f) => <li key={f.label}><span>{f.label}</span><small>{f.value ?? <span className="pending">Details to be confirmed</span>}</small></li>)}
          </ul>
        </div>
        <div className="info-facts">
          <h3>Finding and reaching us</h3>
          <FactList facts={visiting} />
          <h3>Your stay</h3>
          <FactList facts={staying} />
        </div>
      </div>
    </section>
  )
}
