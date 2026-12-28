import { useEffect, useRef } from 'react'
import { campfire, closing, hero } from '../content/stay'
import { onFrame, scrollToId } from '../motion/clock'
import { smooth, stay } from '../motion/stay'
import { useScene } from '../motion/useScene'
import { Button } from '../ui/Button'
import { Still } from '../ui/Still'

export function Campfire({ film }: { film: boolean }) {
  const ref = useRef<HTMLElement>(null)
  useScene(ref, 'fire', film, (tl, q) => {
    tl.fromTo(q('.fire-title'), { '--lit': 0 }, { '--lit': 1, duration: 0.17 }, 0.37)
    tl.fromTo(q('.fire-lead'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1 }, 0.54)
    tl.fromTo(q('.closing'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1 }, 0.86)
  })
  // The words stay behind as the camera follows the embers up.
  useEffect(() => {
    const words = ref.current!.querySelector<HTMLElement>('.fire-words')!
    if (!film) return
    let last = -1
    const off = onFrame(() => {
      const o = 1 - smooth(0.05, 0.36, stay.toNight)
      if (o === last) return
      words.style.opacity = String((last = o))
      words.style.visibility = o ? '' : 'hidden'
    })
    return () => { off(); words.style.opacity = words.style.visibility = '' }
  }, [film])
  return (
    <section id="fire" ref={ref} tabIndex={-1} data-still-tone="paper" className="scene scene-fire" data-land="0.62" aria-labelledby="fire-title">
      <div className="hold">
        <Still name="ember" className="still-first" alt="Dusk by the pool. Chairs are drawn up around a stone fire pit, not yet lit." />
        <Still name="fire" alt="Night. The fire is burning and lights the stone and the chairs around it." />
        <div className="fire-words">
          <div className="fire-copy">
          <h2 id="fire-title" className="display display-fire fire-title">
            <span className="line">{campfire.title[0]}</span>{' '}
            <span className="line">{campfire.title[1]} <em>{campfire.title[2]}</em></span>
          </h2>
          <p className="lead fire-lead">{campfire.lead}</p>
        </div>
        <div className="closing">
          <Button onClick={() => scrollToId('enquiry')}>{hero.enquire}</Button>
          <p>{closing.note}</p>
        </div>
        </div>
      </div>
    </section>
  )
}
