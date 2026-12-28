import { useCallback, useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { photographs } from '../content/gallery'
import { gallery } from '../content/stay'
import { Caption, Photo } from '../ui/Photo'
import { Viewer } from '../ui/Viewer'

const SIZES: Record<(typeof photographs)[number]['place'], string> = {
  lead: '(min-aspect-ratio: 1/1) 66vw, 100vw', aside: '(min-aspect-ratio: 1/1) 25vw, 60vw', inset: '(min-aspect-ratio: 1/1) 42vw, 84vw',
  step: '(min-aspect-ratio: 1/1) 42vw, 100vw', full: '100vw', close: '(min-aspect-ratio: 1/1) 33vw, 70vw',
  right: '(min-aspect-ratio: 1/1) 58vw, 100vw',
}

/** Prints under a lamp. Each is exposed once as it is reached, and opens larger from where it lies. */
export function Gallery({ film }: { film: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const [open, setOpen] = useState<number | null>(null)

  useEffect(() => {
    if (!film) return
    const root = ref.current!
    const io = new IntersectionObserver((all) => all.forEach((e) => {
      if (!e.isIntersecting) return
      e.target.setAttribute('data-seen', '')
      io.unobserve(e.target)
    }), { rootMargin: '0px 0px -14% 0px' })
    root.setAttribute('data-developing', '') // only now may pictures start dark: without script they are simply there
    root.querySelectorAll('.print').forEach((el) => io.observe(el))
    return () => { io.disconnect(); root.removeAttribute('data-developing') }
  }, [film])

  const show = useCallback((next: number | null, from: number) => {
    const thumb = ref.current!.querySelectorAll<HTMLElement>('.print img')[from]
    if (!film || !document.startViewTransition) { setOpen(next); return }
    const opening = next !== null
    if (opening) thumb.style.viewTransitionName = 'print'
    const t = document.startViewTransition(() => {
      flushSync(() => setOpen(next))
      thumb.style.viewTransitionName = opening ? '' : 'print'
    })
    t.finished.finally(() => { thumb.style.viewTransitionName = '' })
  }, [film])

  return (
    <section id="gallery" ref={ref} tabIndex={-1} data-page-tone="page-light" data-still-tone="page-light" className="gallery" aria-labelledby="gallery-title">
      <div className="gallery-head">
        <h2 id="gallery-title" className="display display-page">{gallery.title[0]} <em>{gallery.title[1]}</em></h2>
        <div><p className="lead">{gallery.lead}</p>{photographs.some((p) => p.standIn) && <p className="note">{gallery.note}</p>}</div>
      </div>
      <ul className="spread">
        {photographs.map((p, i) => (
          <li key={p.file} className={`print print-${p.place}`}>
            <figure>
              <button type="button" aria-label={`Enlarge: ${p.caption}`} onClick={() => show(i, i)}><Photo photo={p} sizes={SIZES[p.place]} /></button>
              <figcaption><Caption photo={p} /></figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <Viewer index={open} onMove={setOpen} onClose={() => { if (open !== null) show(null, open) }} />
    </section>
  )
}
