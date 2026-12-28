import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { startClock } from './motion/clock'
import { guessTier, type Tier } from './motion/tier'
import { useTone } from './motion/useTone'
import { Arrival } from './sections/Arrival'
import { Campfire } from './sections/Campfire'
import { Enquire } from './sections/Enquire'
import { Footer } from './sections/Footer'
import { Gallery } from './sections/Gallery'
import { Hero } from './sections/Hero'
import { Information } from './sections/Information'
import { Night } from './sections/Night'
import { Pool } from './sections/Pool'
import { goTo, Nav } from './ui/Nav'
import { StillSources } from './ui/Still'
import { TimeMarker } from './ui/TimeMarker'

const Stage = lazy(() => import('./stage/Stage')) // three.js never delays the first view

export default function App() {
  const main = useRef<HTMLElement>(null)
  const [film, setFilm] = useState(false)
  const [tier, setTier] = useState<Tier | null>(null)
  useTone(film)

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
    // The photograph and words are already on screen. The canvas joins once the browser is idle.
    const start = () => setTier(guessTier())
    const id = 'requestIdleCallback' in window ? requestIdleCallback(start, { timeout: 600 }) : setTimeout(start, 120)
    return () => { stop(); 'cancelIdleCallback' in window ? cancelIdleCallback(id as number) : clearTimeout(id as number) }
  }, [film])

  return (
    <>
      <a className="skip" href="#information" onClick={goTo('information')}>Skip to the practical details</a>
      <Nav />
      <picture className="poster film-only" aria-hidden="true">
        <StillSources name="afternoon" />
        <img src="/media/stills/afternoon-wide.webp" alt="" fetchPriority="high" />
      </picture>
      {film && tier && <Suspense fallback={null}><Stage tier={tier} onLost={goStill} /></Suspense>}
      <main ref={main}>
        <Hero film={film} />
        <Arrival film={film} />
        <Pool film={film} />
        <Campfire film={film} />
        <Night film={film} />
        <Gallery film={film} />
        <Information />
        <Enquire />
      </main>
      <Footer />
      <div className="glare film-only" aria-hidden="true" />
      <div className="veil film-only" aria-hidden="true" />
      {film && <TimeMarker />}
    </>
  )
}
