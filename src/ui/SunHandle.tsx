import gsap from 'gsap'
import { useEffect, useRef } from 'react'
import { onFrame } from '../motion/clock'
import { clamp, clockLabel, lightName, smooth, stay, T } from '../motion/stay'
import { heroSun } from '../stage/view'

/** Nearest moment on the sun's path. Touch reads sideways movement only, so vertical swipes still scroll. */
function timeAt(x: number, y: number, touch: boolean) {
  const a = innerWidth / stay.h
  let best = 0, bd = Infinity
  for (let i = 0; i <= 100; i++) {
    const [sx, sy] = heroSun(a, i / 100)
    const d = ((sx - x) * a) ** 2 + (touch ? 0 : (sy - y) ** 2)
    if (d < bd) { bd = d; best = i / 100 }
  }
  return best
}

/** Hold the sun. Pointer users drag the ring, keyboard and screen-reader users get a native slider. */
export function SunHandle() {
  const ring = useRef<HTMLDivElement>(null), input = useRef<HTMLInputElement>(null)
  useEffect(() => {
    const el = ring.current!, range = input.current!
    const state = { v: 0, dragging: false }
    let back: gsap.core.Tween | null = null, off = [0, 0]
    const letGo = () => {
      state.dragging = false
      delete el.dataset.held
      if (stay.hold === null) return
      state.v = stay.hold
      back = gsap.to(state, { v: () => stay.hero * T.heroEnd, duration: 1.9, ease: 'power3.inOut', onUpdate: () => { stay.hold = state.v }, onComplete: () => { stay.hold = null } })
    }
    const set = (v: number) => { back?.kill(); stay.hold = clamp(v) }
    const down = (e: PointerEvent) => {
      if (e.button) return
      el.setPointerCapture(e.pointerId)
      const [sx, sy] = heroSun(innerWidth / stay.h, stay.time)
      off = [sx - e.clientX / innerWidth, sy - e.clientY / stay.h]
      state.dragging = true
      el.dataset.held = ''; el.dataset.known = ''
      set(stay.time)
    }
    const move = (e: PointerEvent) => {
      if (!state.dragging) return
      const goal = timeAt(e.clientX / innerWidth + off[0], e.clientY / stay.h + off[1], e.pointerType !== 'mouse')
      gsap.to(state, { v: goal, duration: 0.25, overwrite: true, onStart: () => { state.v = stay.hold ?? goal }, onUpdate: () => { if (state.dragging) stay.hold = clamp(state.v) } })
    }
    const slide = () => { el.dataset.known = ''; set(Number(range.value) / 100) }
    const blur = () => { if (!state.dragging) letGo() }
    el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', letGo); el.addEventListener('pointercancel', letGo)
    range.addEventListener('input', slide); range.addEventListener('blur', blur)
    let shown = ''
    const stop = onFrame(() => {
      const [x, y] = heroSun(innerWidth / stay.h, stay.time)
      el.style.transform = `translate3d(${x * innerWidth}px,${y * stay.h}px,0)`
      const gone = stay.hold === null ? smooth(0.35, 0.7, stay.hero) : 0
      el.style.opacity = String(1 - gone)
      el.style.pointerEvents = gone > 0.6 ? 'none' : ''
      el.style.visibility = gone === 1 && document.activeElement !== range ? 'hidden' : '' // out of sight, out of the Tab order
      const said = `${clockLabel(stay.time)}, ${lightName(stay.time)}`
      if (said !== shown) { range.setAttribute('aria-valuetext', (shown = said)); if (document.activeElement !== range) range.value = String(Math.round(stay.time * 100)) }
    })
    return () => {
      stop(); back?.kill(); gsap.killTweensOf(state); stay.hold = null
      el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', letGo); el.removeEventListener('pointercancel', letGo)
      range.removeEventListener('input', slide); range.removeEventListener('blur', blur)
    }
  }, [])
  return (
    <div className="sun-layer film-only">
      <div ref={ring} className="sun-ring">
        <input ref={input} type="range" min={0} max={100} defaultValue={0} aria-label="Time of day" aria-valuetext="4:40 pm, afternoon" />
        <span className="sun-hint" aria-hidden="true">drag the sun</span>
      </div>
    </div>
  )
}
