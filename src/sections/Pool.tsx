import { useRef } from 'react'
import { pool } from '../content/stay'
import { stay } from '../motion/stay'
import { useScene } from '../motion/useScene'
import { Still } from '../ui/Still'

export function Pool({ film }: { film: boolean }) {
  const ref = useRef<HTMLElement>(null)
  useScene(ref, 'water', film, (tl, q) => {
    tl.to(q('.on-water'), { y: () => -0.08 * stay.h * 0.4, duration: 0.4 }, 0)
    tl.to(q('.on-water'), { autoAlpha: 0, duration: 0.09 }, 0.31)
    tl.fromTo(q('.under'), { autoAlpha: 0, '--dim': 1 }, { autoAlpha: 1, '--dim': 0, duration: 0.12 }, 0.5)
    tl.to(q('.under'), { autoAlpha: 0, duration: 0.1 }, 0.84)
  })
  return (
    <section id="water" ref={ref} tabIndex={-1} data-still-tone="ink" className="scene scene-water" aria-labelledby="water-title">
      <div className="hold">
        <Still name="water" alt="Eye level with the pool: the house and a golden sky reflected in still water." />
        <h2 id="water-title" className="display display-water on-water">
          <span data-run>{pool.title[0]}</span>{' '}<span data-run>{pool.title[1]}</span>{' '}<em data-run>{pool.title[2]}</em>
        </h2>
      </div>
      <div className="hold hold-under" data-still-tone="paper">
        <Still name="under" alt="Below the surface: slanting light in deep green water." />
        <p className="quiet under">{pool.below}</p>
      </div>
    </section>
  )
}
