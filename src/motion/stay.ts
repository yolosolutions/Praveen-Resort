/**
 * The one shared object. Scroll writes it, the canvas and the page read it.
 * Plain data on purpose: scrolling never re-renders React.
 */
export const stay = {
  /** 0 = 4:40 pm, 1 = full night. Everything follows this. */
  time: 0,
  /** Progress through each held scene, and through the joins between them. */
  hero: 0,
  toArrival: 0,
  arrival: 0,
  toWater: 0,
  water: 0,
  toFire: 0,
  fire: 0,
  toNight: 0,
  night: 0,
  /** 0..1 after `time` has reached full dark: half past eight to half past eleven. */
  late: 0,
  /** Set while the visitor holds the sun. Overrides hero time. */
  hold: null as number | null,
  /** 1 = overexposed on arrival, settles to 0. */
  glare: 0,
  /** Canvas height in pixels. Steady while a phone's address bar comes and goes. */
  h: 1,
  /** Pointer, -1..1, damped. */
  px: 0,
  py: 0,
}

export type Stay = typeof stay

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
export const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a))
  return t * t * (3 - 2 * t)
}

/** Time at the seams between scenes. Shared by scroll, clock label and still images. */
export const T = { heroEnd: 0.14, arrivalStart: 0.17, arrivalEnd: 0.3, waterStart: 0.36, waterEnd: 0.6, fireStart: 0.66 }

/** The held scenes in order: section id, its progress, and the join that leads into it. */
export const SCENES = [
  { id: 'afternoon', held: 'hero', join: null },
  { id: 'arrival', held: 'arrival', join: 'toArrival' },
  { id: 'water', held: 'water', join: 'toWater' },
  { id: 'fire', held: 'fire', join: 'toFire' },
  { id: 'night', held: 'night', join: 'toNight' },
] as const
export type Held = (typeof SCENES)[number]['held']

export function timeFor(s: Stay) {
  if (s.hold !== null && s.toArrival <= 0) return s.hold
  if (s.toFire >= 1) return lerp(T.fireStart, 1, clamp(s.fire / 0.8))
  if (s.water > 0) return s.toFire > 0 ? lerp(T.waterEnd, T.fireStart, s.toFire) : lerp(T.waterStart, T.waterEnd, s.water)
  if (s.toWater > 0) return lerp(T.arrivalEnd, T.waterStart, s.toWater)
  if (s.arrival > 0) return lerp(T.arrivalStart, T.arrivalEnd, s.arrival)
  if (s.toArrival > 0) return lerp(T.heroEnd, T.arrivalStart, s.toArrival)
  return s.hero * T.heroEnd
}

/** Narrative clock. Replace with real sunset, pool and fire times when the client confirms them. */
const HOURS: [number, number][] = [[0, 16 * 60 + 40], [T.waterStart, 17 * 60 + 45], [T.waterEnd, 18 * 60 + 40], [T.fireStart, 18 * 60 + 50], [0.76, 19 * 60], [1, 20 * 60 + 30]]
export function clockLabel(t: number, late = 0) {
  let m = HOURS[0][1]
  for (let i = 1; i < HOURS.length; i++) {
    const [a, ma] = HOURS[i - 1], [b, mb] = HOURS[i]
    if (t >= a) m = lerp(ma, mb, clamp((t - a) / (b - a)))
  }
  m = Math.round((m + late * 180) / 5) * 5
  const h = Math.floor(m / 60)
  return `${h > 12 ? h - 12 : h}:${String(m % 60).padStart(2, '0')} pm`
}
export const lightName = (t: number) => (t < 0.25 ? 'afternoon' : t < 0.55 ? 'golden hour' : t < 0.78 ? 'dusk' : 'night')
