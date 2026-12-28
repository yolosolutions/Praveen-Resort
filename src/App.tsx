import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { onFrame, startClock } from './motion/clock'
import { stay } from './motion/stay'
import { guessTier, type Tier } from './motion/tier'
import { Campfire } from './sections/Campfire'
import { Hero } from './sections/Hero'
import { Pool } from './sections/Pool'
import { EnquireDialog } from './ui/EnquireDialog'
import { Nav } from './ui/Nav'
import { TimeMarker } from './ui/TimeMarker'

const Stage = lazy(() => import('./stage/Stage')) // three.js never delays the first view

export default function App() {
  const main = useRef<HTMLElement>(null)
  const [film, setFilm] = useState(false)
  const [tier, setTier] = useState<Tier | null>(null)
  const [asking, setAsking] = useState(false)
  const ask = useCallback(() => setAsking(true), [])
  const stopAsking = useCallback(() => setAsking(false), [])

  const goStill = useCallback(() => {
    document.documentElement.dataset.mode = 'still'
    setFilm(false); setTier(null)
  }, [])

  useEffect(() => {
    const html = document.documentElement
    if (html.dataset.mode !== 'film') return
    setFilm(true)
    const calm = matchMedia('(prefers-reduced-motion: reduce)')
    const change = () => { if (calm.matches) goStill() }
    calm.addEventListener('change', change)
    return () => calm.removeEventListener('change', change)
  }, [goStill])

  useEffect(() => {
    if (!film) return
    const stop = startClock(main.current!)
    let tone = ''
    const off = onFrame(() => {
      const next = stay.toWater > 0.28 && stay.toWater < 0.88 ? 'glare' : (stay.toWater < 0.5 ? stay.time < 0.44 : stay.water < 0.47) ? 'ink' : 'paper'
      if (next !== tone) document.documentElement.dataset.tone = tone = next
    })
    // The photograph and words are already on screen. The canvas joins once the browser is idle.
    const start = () => setTier(guessTier())
    const id = 'requestIdleCallback' in window ? requestIdleCallback(start, { timeout: 600 }) : setTimeout(start, 120)
    return () => { off(); stop(); 'cancelIdleCallback' in window ? cancelIdleCallback(id as number) : clearTimeout(id as number) }
  }, [film])

  return (
    <>
      <a className="skip" href="#water">Skip to the water</a>
      <Nav onEnquire={ask} />
      <picture className="poster film-only" aria-hidden="true">
        <source media="(max-aspect-ratio: 1/1)" srcSet="/media/stills/afternoon-tall.webp" />
        <img src="/media/stills/afternoon-wide.webp" alt="" fetchPriority="high" />
      </picture>
      {film && tier && <Suspense fallback={null}><Stage tier={tier} onLost={goStill} /></Suspense>}
      <main ref={main}>
        <Hero film={film} onEnquire={ask} />
        <Pool film={film} />
        <Campfire film={film} onEnquire={ask} />
      </main>
      <div className="arrival film-only" aria-hidden="true" />
      {film && <TimeMarker />}
      <EnquireDialog open={asking} onClose={stopAsking} />
    </>
  )
}
