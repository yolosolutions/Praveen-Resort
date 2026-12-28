import { clamp, lerp, smooth, type Stay } from '../motion/stay'

/** The rectangle of a photograph that fills the screen: x, y, width, height in photo units, origin top left. */
export type View = [number, number, number, number]
const PHOTO = 1.5

/**
 * Landscape screens crop the photograph. Portrait screens show more of its width and let the
 * painted sky continue above it, so phones get a tall sky instead of a narrow slice of house.
 */
export function frame(aspect: number, o: { cover: number; x: number; bottom: number }): View {
  const w = Math.min(0.984, aspect / PHOTO / o.cover) // the margin hides the photograph's edge when the pointer shifts it
  const h = (w * PHOTO) / aspect
  return [Math.min(1 - w, Math.max(0, o.x - w / 2)), o.bottom - h, w, h]
}

export function zoom(v: View, k: number, cx: number, cy: number): View {
  const w = v[2] / k, h = v[3] / k
  const fx = (cx - v[0]) / v[2], fy = (cy - v[1]) / v[3]
  return [cx - fx * w, cy - fy * h, w, h]
}

const isTall = (a: number) => a < 1
export const toScreen = (v: View, x: number, y: number): [number, number] => [(x - v[0]) / v[2], (y - v[1]) / v[3]]

/* Hero ------------------------------------------------------------------ */
export const heroBase = (a: number) => (isTall(a) ? frame(a, { cover: 0.66, x: 0.6, bottom: 0.985 }) : frame(a, { cover: 1, x: 0.5, bottom: lerp(0.94, 0.73, clamp((a - 1.6) / 0.8)) })) // wider screens tilt up to keep the sky
export function heroView(a: number, s: Stay): View {
  const push = lerp(1, 1.045, s.hero) + smooth(0, 1, s.toArrival) * 0.16
  return zoom(heroBase(a), push, 0.6, 0.5)
}
/** The sun's path across the hero, as screen fractions. It is fixed to the photograph, so every screen shape sees the same sky, then kept within reach. */
export function heroSun(a: number, t: number): [number, number] {
  const [ax, ay, bx, by] = isTall(a) ? [0.28, 0.45, 0.78, 0.63] : [0.66, 0.18, 0.8, 0.52]
  const k = t / 0.72
  const ref = heroBase(isTall(a) ? 0.5625 : 1.6)
  const [x, y] = toScreen(heroBase(a), ref[0] + lerp(ax, bx, k) * ref[2], ref[1] + lerp(ay, by, k * k * 0.55 + k * 0.45) * ref[3])
  return [Math.min(0.86, Math.max(0.14, x)), Math.max(lerp(0.14, 0.25, clamp((a - 1.7) / 0.4)), y)]
}

/* Arrival --------------------------------------------------------------- */
/** Looks up at the house under open sky, then tilts down to the open ground, then drives in. */
export function arrivalView(a: number, s: Stay): View {
  const tall = isTall(a), wide = clamp((a - 1.6) / 0.8)
  const tilt = smooth(0.22, 0.72, s.arrival)
  const bottom = tall ? lerp(0.94, 1.285, tilt) : lerp(lerp(0.87, 0.62, wide), lerp(1.045, 1.01, wide), tilt)
  const base = frame(a, { cover: tall ? 0.6 : 1, x: tall ? 0.54 : 0.5, bottom })
  return zoom(base, lerp(1, 1.09, s.arrival) + smooth(0, 1, s.toWater) * 1.5, 0.535, 0.62)
}

/* Water ----------------------------------------------------------------- */
export const POOL_EDGE = 0.7315 // far edge of the pool in the photograph
export function waterView(a: number, s: Stay): View {
  const tall = isTall(a)
  const edge = waterEdge(a, s)
  const w = Math.min(1, aspectWidth(a, tall ? 0.62 : 0.86)) / lerp(1.06, 1.16, s.water)
  const h = (w * PHOTO) / a
  const x = tall ? 0.42 : 0.5
  return [Math.min(1 - w, Math.max(0, x - w / 2)), POOL_EDGE - edge * h, w, h]
}
const aspectWidth = (a: number, cover: number) => a / PHOTO / cover
export const waterEdge = (a: number, s: Stay) => (isTall(a) ? 0.6 : 0.62) - s.water * 0.08

/* Fire ------------------------------------------------------------------ */
export const PIT = [0.532, 0.728] as const
export function fireView(a: number, s: Stay, rise = 1): View {
  const base = isTall(a) ? frame(a, { cover: 0.76, x: 0.525, bottom: 0.985 }) : frame(a, { cover: 1, x: 0.5, bottom: 0.955 })
  const v = zoom(base, lerp(1, 1.13, smooth(0.1, 0.95, s.fire)), PIT[0], PIT[1])
  v[1] -= rise * smooth(0, 0.56, s.toNight) * (v[3] + 0.06) // follow the embers up until only sky is left
  return v
}

/* Night ----------------------------------------------------------------- */
/** The hero's house again, hours later. The camera comes down to it out of the same dark sky. */
export function nightView(a: number, s: Stay): View {
  const tall = isTall(a), wide = clamp((a - 1.6) / 0.8)
  const v = zoom(frame(a, { cover: tall ? 0.62 : 1, x: tall ? 0.6 : 0.5, bottom: tall ? 1.31 : lerp(0.975, 0.8, wide) }), lerp(1, 1.05, s.night), 0.55, 0.45)
  v[1] -= (1 - smooth(0.44, 1, s.toNight)) * (v[3] + 0.06)
  return v
}
/** Where one lamp's stretch of the house ends and the next begins, left to right. */
export const nightCuts = (a: number): [number, number, number] => (isTall(a) ? [0.4, 0.5, 0.72] : [0.235, 0.43, 0.74])
