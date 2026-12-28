import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { clamp, stay, timeFor } from './stay'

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
  // Fire is a held scene: land once the flames have caught, not on the dark beat before it.
  const into = film ? Number(el.dataset.land ?? 0) * (el.offsetHeight - el.querySelector<HTMLElement>('.hold')!.offsetHeight) : 0
  const y = el.getBoundingClientRect().top + scrollY + into
  if (lenis) lenis.scrollTo(y, { duration: 2.4, easing: (t) => 1 - Math.pow(1 - t, 4) })
  else window.scrollTo({ top: y, behavior: film ? 'smooth' : 'auto' })
}

/**
 * One loop, one order: Lenis, ScrollTrigger, shared time, then everything that draws.
 * Section travel is measured from the DOM, so scene lengths are set in CSS alone.
 */
export function startClock(main: HTMLElement) {
  const fine = matchMedia('(pointer: fine)').matches
  if (fine) {
    lenis = new Lenis({ autoRaf: false, lerp: 0.12 })
    lenis.on('scroll', ScrollTrigger.update)
  }

  const [hero, water, fire] = ['afternoon', 'water', 'fire'].map((id) => document.getElementById(id)!)
  let seg = { hero: [0, 1], toWater: [0, 1], water: [0, 1], toFire: [0, 1], fire: [0, 1] }
  let target = 0
  let travel = -1
  const measure = () => {
    const vh = hero.querySelector<HTMLElement>('.hold')!.offsetHeight
    stay.h = document.querySelector<HTMLElement>('.poster')!.offsetHeight
    const top = (el: HTMLElement) => el.offsetTop + main.offsetTop
    const held = (el: HTMLElement) => [top(el), top(el) + el.offsetHeight - vh]
    const h = held(hero), w = held(water), f = held(fire)
    seg = { hero: h, toWater: [h[1], w[0]], water: w, toFire: [w[1], f[0]], fire: f }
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
    travel = travel < 0 ? target : Math.abs(target - travel) < 0.3 ? target : travel + (target - travel) * k
    stay.hero = p(seg.hero); stay.toWater = p(seg.toWater); stay.water = p(seg.water); stay.toFire = p(seg.toFire); stay.fire = p(seg.fire)
    stay.px += (tx - stay.px) * (1 - Math.exp(-dt * 4))
    stay.py += (ty - stay.py) * (1 - Math.exp(-dt * 4))
    stay.time = timeFor(stay)
    listeners.forEach((fn) => fn(time, dt))
  }
  gsap.ticker.lagSmoothing(0)
  gsap.ticker.add(tick)

  return () => {
    gsap.ticker.remove(tick)
    removeEventListener('pointermove', move)
    st.kill()
    lenis?.destroy()
    lenis = null
  }
}
