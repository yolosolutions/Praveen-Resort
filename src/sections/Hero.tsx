import { useEffect, useRef, useState } from 'react'
import { hero } from '../content/stay'
import { scrollToId } from '../motion/clock'
import { useScene } from '../motion/useScene'
import { Button } from '../ui/Button'
import { Still } from '../ui/Still'
import { SunHandle } from '../ui/SunHandle'

const HOURS = [
  { id: 'afternoon', label: 'Afternoon', alt: 'A low modern house and its pool in warm late-afternoon light.' },
  { id: 'dusk', label: 'Dusk', alt: 'The same house at dusk with its windows lit.' },
  { id: 'night', label: 'Night', alt: 'The same house at night, the pool glowing and a small fire burning.' },
]

export function Hero({ film }: { film: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const [hour, setHour] = useState(HOURS[0])
  const tone = hour.id === 'afternoon' ? 'ink' : 'paper'
  useEffect(() => { if (!film && scrollY < innerHeight / 2) document.documentElement.dataset.tone = tone }, [film, tone])
  useScene(ref, 'hero', film, (tl, q) => {
    tl.fromTo(q('.lit'), { '--dim': 0 }, { '--dim': 1, duration: 0.4 }, 0.55)
    tl.to(q('.scroll-cue'), { opacity: 0, duration: 0.12 }, 0.02)
    tl.to(q('.actions'), { autoAlpha: 0, duration: 0.3 }, 0.55)
  })
  return (
    <section id="afternoon" ref={ref} tabIndex={-1} data-still-tone={tone} className="scene scene-hero" aria-labelledby="hero-title">
      <div className="hold">
        <Still key={hour.id} name={hour.id} alt={hour.alt} eager />
        <SunHandle />
        <div className="hero-copy">
          <h1 id="hero-title" className="display display-hero lit arrive">
            <span className="line">{hero.title[0]}</span>{' '}
            <span className="line"><em>{hero.title[1]}</em> {hero.title[2]}</span>
          </h1>
          <div className="hero-side">
            <p className="lead lit">{hero.lead}</p>
            <div className="actions">
              <Button onClick={() => scrollToId('enquiry')}>{hero.enquire}</Button>
              <Button kind="quiet" onClick={() => scrollToId('fire')}>{hero.evening}</Button>
            </div>
            <fieldset className="hours still-only">
              <legend className="sr-only">Time of day</legend>
              {HOURS.map((h) => (
                <label key={h.id}><input type="radio" name="hour" checked={hour.id === h.id} onChange={() => setHour(h)} /><span>{h.label}</span></label>
              ))}
            </fieldset>
          </div>
        </div>
        <p className="scroll-cue film-only" aria-hidden="true">Scroll to let the evening in</p>
      </div>
    </section>
  )
}
