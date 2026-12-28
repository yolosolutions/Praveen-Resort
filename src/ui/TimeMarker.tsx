import { useEffect, useRef } from 'react'
import { filmIsStandIn, standInNote } from '../content/film'
import { moments } from '../content/stay'
import { onFrame, scrollToId } from '../motion/clock'
import { clamp, clockLabel, lerp, SCENES, stay } from '../motion/stay'

const AT = [0, 0.17, 0.42, 0.67, 0.88]

/** Where the sun sits on the line: even steps between the moments, whatever the clock says. */
const STEPS: [number, number][] = [[0, 0], [0.2, AT[1]], [0.4, AT[2]], [0.79, AT[3]], [1, 0.83]]
const along = (t: number, late: number) => {
  let x = 0
  for (let i = 1; i < STEPS.length; i++) if (t >= STEPS[i - 1][0]) x = lerp(STEPS[i - 1][1], STEPS[i][1], clamp((t - STEPS[i - 1][0]) / (STEPS[i][0] - STEPS[i - 1][0])))
  return x + late * 0.17
}

/** Where you are in the stay. Does the job of section numbers, but means something. */
export function TimeMarker() {
  const sun = useRef<HTMLSpanElement>(null), clock = useRef<HTMLSpanElement>(null)
  const links = useRef<(HTMLAnchorElement | null)[]>([])
  useEffect(() => {
    let last = '', active = -1
    return onFrame(() => {
      sun.current!.style.transform = `translate3d(${along(stay.time, stay.late) * 100}cqw,0,0)`
      const label = clockLabel(stay.time, stay.late)
      if (label !== last) clock.current!.textContent = last = label
      let now = 0
      SCENES.forEach((s, i) => { if (s.join && stay[s.join] > 0.5) now = i })
      if (now !== active) {
        links.current.forEach((a, i) => (i === now ? a?.setAttribute('aria-current', 'step') : a?.removeAttribute('aria-current')))
        active = now
      }
    })
  }, [])
  return (
    <>
    {filmIsStandIn && <aside className="stand-in-note film-note" aria-label="About the photographs">{standInNote}</aside>}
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
    </>
  )
}
