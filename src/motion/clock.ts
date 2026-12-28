import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type Lenis from 'lenis'
import { clamp, SCENES, stay, timeFor } from './stay'

gsap.registerPlugin(ScrollTrigger)

type Tick = (seconds: number, delta: number) => void
const listeners = new Set<Tick>()
/** Subscribe to the single frame loop. Runs after scroll and time are settled for the frame. */
export const onFrame = (fn: Tick) => {
  listeners.add(fn)
  return () => void listeners.delete(fn)
}

let lenis: Lenis | null = null
export const scrollToId = (id: string) => {
  const el = document.getElementById(id)
  if (!el) return
  const film = document.documentElement.dataset.mode === 'film'
  // Held scenes can name the moment to land on: the fire once it has caught, not the dark beat before it.
  const hold = el.querySelector<HTMLElement>('.hold')
  const into = film && hold ? Number(el.dataset.land ?? 0) * (el.offsetHeight - hold.offsetHeight) : 0
  const anchor = el.querySelector<HTMLElement>('[data-anchor]') // below a picture, say, with room for the bar
  const y = (anchor ? anchor.getBoundingClientRect().top - 110 : el.getBoundingClientRect().top) + scrollY + into
  const arrive = () => el.focus({ preventScroll: true }) // keyboard and screen readers continue from here
  if (!film) { window.scrollTo({ top: y }); arrive(); return }
  if (Math.abs(y - scrollY) > innerHeight * 3) { cut(y, arrive); return }
  if (lenis) lenis.scrollTo(y, { duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4), onComplete: arrive })
  else { window.scrollTo({ top: y, behavior: 'smooth' }); arrive() }
}

let snap = false
/** A long jump is a cut, not a ride: racing through every sunrise and sunset would strobe. */
function cut(y: number, then: () => void) {
  const veil = document.querySelector<HTMLElement>('.veil')!
  gsap.killTweensOf(veil)
  gsap.timeline()
    .to(veil, { autoAlpha: 1, duration: 0.24, ease: 'power1.in' })
    .add(() => {
      if (lenis) lenis.scrollTo(y, { immediate: true, force: true })
      else window.scrollTo({ top: y, behavior: 'instant' })
      ScrollTrigger.update()
      snap = true
      then()
    })
    .to(veil, { autoAlpha: 0, duration: 0.6, ease: 'power1.out' }, '+=0.08')
}

/**
 * One loop, one order: Lenis, ScrollTrigger, shared time, then everything that draws.
 * Section travel is measured from the DOM, so scene lengths are set in CSS alone.
 */
export function startClock(main: HTMLElement) {
  // Wheel smoothing is for mice only, so touch devices never download it.
  let running = true
  if (matchMedia('(pointer: fine)').matches) {
    import('lenis').then(({ default: Smooth }) => {
      if (!running) return
      lenis = new Smooth({ autoRaf: false, lerp: 0.12 })
      lenis.on('scroll', ScrollTrigger.update)
    }).catch(() => {}) // without it the page simply scrolls as the browser does
  }

  const els = SCENES.map((s) => document.getElementById(s.id)!)
  const seg: Partial<Record<(typeof SCENES)[number]['held'] | NonNullable<(typeof SCENES)[number]['join']>, [number, number]>> = {}
  let target = 0
  let travel = -1
  const measure = () => {
    const vh = els[0].querySelector<HTMLElement>('.hold')!.offsetHeight
    stay.h = document.querySelector<HTMLElement>('.poster')!.offsetHeight
    let end = 0
    SCENES.forEach((s, i) => {
      const top = els[i].offsetTop + main.offsetTop
      if (s.join) seg[s.join] = [end, top]
      end = top + els[i].offsetHeight - vh
      seg[s.held] = [top, end]
    })
  }
  const st = ScrollTrigger.create({
    trigger: main, start: 'top top', end: 'bottom bottom',
    onRefresh: (self) => { measure(); target = self.scroll() },
    onUpdate: (self) => { target = self.scroll() },
  })
  measure()
  target = scrollY

  let tx = 0, ty = 0
  const move = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    tx = (e.clientX / innerWidth) * 2 - 1
    ty = (e.clientY / innerHeight) * 2 - 1
  }
  addEventListener('pointermove', move, { passive: true })

  const p = ([a, b]: number[]) => clamp((travel - a) / Math.max(1, b - a))
  const tick = (time: number, dtMs: number) => {
    lenis?.raf(time * 1000)
    const dt = Math.min(dtMs / 1000, 0.1)
    const k = 1 - Math.exp(-dt * 10) // about 0.1 s behind the finger
    travel = travel < 0 || snap ? target : Math.abs(target - travel) < 0.3 ? target : travel + (target - travel) * k
    snap = false
    for (const s of SCENES) {
      stay[s.held] = p(seg[s.held]!)
      if (s.join) stay[s.join] = p(seg[s.join]!)
    }
    stay.late = stay.toNight * 0.35 + stay.night * 0.65
    stay.px += (tx - stay.px) * (1 - Math.exp(-dt * 4))
    stay.py += (ty - stay.py) * (1 - Math.exp(-dt * 4))
    stay.time = timeFor(stay)
    listeners.forEach((fn) => fn(time, dt))
  }
  gsap.ticker.lagSmoothing(0)
  gsap.ticker.add(tick)

  return () => {
    running = false
    gsap.ticker.remove(tick)
    removeEventListener('pointermove', move)
    st.kill()
    lenis?.destroy()
    lenis = null
  }
}
