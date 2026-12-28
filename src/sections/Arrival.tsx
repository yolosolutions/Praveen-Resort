import { useRef } from 'react'
import { parking } from '../content/property'
import { arrival } from '../content/stay'
import { useScene } from '../motion/useScene'
import { FactList } from '../ui/FactValue'
import { Still } from '../ui/Still'

/** One sentence in two halves: the first is up in the sky, the second is on the open ground. */
export function Arrival({ film }: { film: boolean }) {
  const ref = useRef<HTMLElement>(null)
  useScene(ref, 'arrival', film, (tl, q) => {
    tl.fromTo(q('.arrival-sky'), { '--sweep': 0 }, { '--sweep': 1, duration: 0.1 }, 0)
    tl.fromTo(q('.arrival-sky'), { '--dim': 0 }, { '--dim': 1, duration: 0.14 }, 0.32)
    tl.fromTo(q('.arrival-ground'), { '--sweep': 0 }, { '--sweep': 1, duration: 0.2 }, 0.5)
    tl.fromTo(q('.arrival-facts'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.12 }, 0.66)
    tl.to(q('.arrival-ground, .arrival-facts'), { autoAlpha: 0, duration: 0.05 }, 0.95)
  })
  return (
    <section id="arrival" ref={ref} tabIndex={-1} data-still-tone="ink" data-land="0.14" className="scene scene-arrival" aria-labelledby="arrival-title">
      <div className="hold">
        <Still name="arrival" alt="A house seen from the road, with a wide empty driveway and open ground in front of it." />
        <h2 id="arrival-title" className="display display-arrival">
          <span className="arrival-sky lit swept">{arrival.title[0]}</span>{' '}
          <span className="arrival-ground swept">{arrival.title[1]} <em>{arrival.title[2]}</em></span>
        </h2>
        <div className="arrival-facts">
          <p className="lead">{arrival.lead}</p>
          <FactList facts={parking} className="facts-row" />
        </div>
      </div>
    </section>
  )
}
