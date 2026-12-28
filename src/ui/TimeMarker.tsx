import { useEffect, useRef } from 'react'
import { moments } from '../content/stay'
import { onFrame, scrollToId } from '../motion/clock'
import { clockLabel, stay, T } from '../motion/stay'

const AT = [0, T.waterStart + 0.04, 0.79]

/** Where you are in the stay. Does the job of section numbers, but means something. */
export function TimeMarker() {
  const sun = useRef<HTMLSpanElement>(null), clock = useRef<HTMLSpanElement>(null)
  const links = useRef<(HTMLAnchorElement | null)[]>([])
  useEffect(() => {
    let last = '', active = -1
    return onFrame(() => {
      sun.current!.style.transform = `translate3d(${stay.time * 100}cqw,0,0)`
      const label = clockLabel(stay.time)
      if (label !== last) clock.current!.textContent = last = label
      const now = stay.toFire > 0.5 ? 2 : stay.toWater > 0.5 ? 1 : 0
      if (now !== active) {
        links.current.forEach((a, i) => (i === now ? a?.setAttribute('aria-current', 'step') : a?.removeAttribute('aria-current')))
        active = now
      }
    })
  }, [])
  return (
    <nav className="marker" aria-label="Moments of the stay">
      <span ref={clock} className="marker-clock" aria-hidden="true">4:40 pm</span>
      <div className="marker-line">
        <span ref={sun} className="marker-sun" aria-hidden="true" />
        {moments.map((m, i) => (
          <a key={m.id} ref={(el) => { links.current[i] = el }} href={`#${m.id}`} style={{ left: `${AT[i] * 100}%` }}
            onClick={(e) => { e.preventDefault(); scrollToId(m.id) }}>{m.label}</a>
        ))}
      </div>
    </nav>
  )
}
