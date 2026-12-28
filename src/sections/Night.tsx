import { useEffect, useRef } from 'react'
import { security, securityConfirmed } from '../content/property'
import { night } from '../content/stay'
import { onFrame } from '../motion/clock'
import { stay } from '../motion/stay'
import { useScene } from '../motion/useScene'
import { lampStart } from '../motion/lamps'
import { FactValue } from '../ui/FactValue'
import { Still } from '../ui/Still'

/** Lamps come on one at a time and stay on. By the end, all of the house is lit. */
export function Night({ film }: { film: boolean }) {
  const words = securityConfirmed() ? night.confirmed : night.pending
  const ref = useRef<HTMLElement>(null), list = useRef<HTMLOListElement>(null)
  useScene(ref, 'night', film, (tl, q) => {
    tl.fromTo(q('.night-words'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.05 }, 0)
    tl.fromTo(q('.paper'), { scale: 0, autoAlpha: 1 }, { scale: 1, duration: 0.12, ease: 'power2.in' }, 0.87)
    tl.to(q('.night-words'), { autoAlpha: 0, duration: 0.05 }, 0.92)
  })
  useEffect(() => {
    if (!film) return
    const items = [...list.current!.children] as HTMLElement[]
    let last = -2
    return onFrame(() => {
      let now = -1
      items.forEach((_, i) => { if (stay.night >= lampStart(i)) now = i })
      if (now === last) return
      last = now
      items.forEach((el, i) => { el.toggleAttribute('data-lit', i <= now); el.toggleAttribute('data-now', i === Math.max(now, 0)) })
    })
  }, [film])
  return (
    <section id="night" ref={ref} tabIndex={-1} data-still-tone="paper" data-land="0.78" className="scene scene-night" aria-labelledby="night-title">
      <div className="hold">
        <Still name="security" />
        <div className="night-words">
          <h2 id="night-title" className="display display-night"><span>{words.title[0]}</span> <em>{words.title[1]}</em></h2>
          <p className="lead night-lead">{words.lead}</p>
          <ol ref={list} className="lamps">
            {security.map((s) => (
              <li key={s.label}>
                <h3>{s.label}</h3>
                <div className="lamp-more">{s.value === null && <p>{s.topic}</p>}<p><FactValue fact={s} /></p></div>
              </li>
            ))}
          </ol>
        </div>
        <div className="paper film-only" aria-hidden="true" />
      </div>
    </section>
  )
}
