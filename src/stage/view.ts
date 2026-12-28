import { film, type Crop } from '../content/film'
import { clamp, lerp, smooth, type Stay } from '../motion/stay'

/** The rectangle of a photograph that fills the screen: x, y, width, height in photo units, origin top left. */
export type View = [number, number, number, number]
const PHOTO = 1.5

/**
 * Landscape screens crop the photograph. Portrait screens show more of its width and let the
 * painted sky continue above it, so phones get a tall sky instead of a narrow slice of house.
 */
export function frame(aspect: number, o: Crop): View {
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
const shape = (a: number) => (isTall(a) ? 'tall' : 'wide')
/** 0 on a laptop, 1 on an ultra-wide screen, which has to tilt up to keep the sky. */
const ultra = (a: number) => clamp((a - 1.6) / 0.8)
export const toScreen = (v: View, x: number, y: number): [number, number] => [(x - v[0]) / v[2], (y - v[1]) / v[3]]

/* Hero ------------------------------------------------------------------ */
export function heroBase(a: number): View {
  const f = film.property.framing.hero
  return isTall(a) ? frame(a, f.tall) : frame(a, { ...f.wide, bottom: lerp(f.wide.bottom, f.ultrawideBottom, ultra(a)) })
}
export function heroView(a: number, s: Stay): View {
  const push = lerp(1, 1.045, s.hero) + smooth(0, 1, s.toArrival) * 0.16
  return zoom(heroBase(a), push, 0.6, 0.5)
}
/** The sun's path across the hero, as screen fractions. It is fixed to the photograph, so every screen shape sees the same sky, then kept within reach. */
export function heroSun(a: number, t: number): [number, number] {
  const { from: [ax, ay], to: [bx, by] } = film.property.landmarks.sunPath[shape(a)]
  const k = t / 0.72
  const ref = heroBase(isTall(a) ? 0.5625 : 1.6)
  const [x, y] = toScreen(heroBase(a), ref[0] + lerp(ax, bx, k) * ref[2], ref[1] + lerp(ay, by, k * k * 0.55 + k * 0.45) * ref[3])
  return [Math.min(0.86, Math.max(0.14, x)), Math.max(lerp(0.14, 0.25, clamp((a - 1.7) / 0.4)), y)]
}

/* Arrival --------------------------------------------------------------- */
/** Looks up at the house under open sky, then tilts down to the open ground, then drives in. */
export function arrivalView(a: number, s: Stay): View {
  const { start, endBottom } = film.arrival.framing, u = ultra(a)
  const tilt = smooth(0.22, 0.72, s.arrival)
  const bottom = isTall(a)
    ? lerp(start.tall.bottom, endBottom.tall, tilt)
    : lerp(lerp(start.wide.bottom, start.ultrawideBottom, u), lerp(endBottom.wide, endBottom.ultrawide, u), tilt)
  const base = frame(a, { ...start[shape(a)], bottom })
  return zoom(base, lerp(1, 1.09, s.arrival) + smooth(0, 1, s.toWater) * 1.5, ...film.arrival.landmarks.entrance)
}

/* Water ----------------------------------------------------------------- */
export function waterView(a: number, s: Stay): View {
  const f = film.water.framing[shape(a)]
  const w = Math.min(1, a / PHOTO / f.cover) / lerp(1.06, 1.16, s.water)
  const h = (w * PHOTO) / a
  return [Math.min(1 - w, Math.max(0, f.x - w / 2)), film.water.landmarks.poolEdge - waterEdge(a, s) * h, w, h]
}
/** Where the waterline sits on the screen, from the top. */
export const waterEdge = (a: number, s: Stay) => film.water.framing[shape(a)].waterline - s.water * 0.08

/* Fire ------------------------------------------------------------------ */
export const PIT = film.hearth.landmarks.firePit
export function fireView(a: number, s: Stay, rise = 1): View {
  const v = zoom(frame(a, film.hearth.framing[shape(a)]), lerp(1, 1.13, smooth(0.1, 0.95, s.fire)), PIT[0], PIT[1])
  v[1] -= rise * smooth(0, 0.56, s.toNight) * (v[3] + 0.06) // follow the embers up until only sky is left
  return v
}

/* Night ----------------------------------------------------------------- */
/** The hero's house again, hours later. The camera comes down to it out of the same dark sky. */
export function nightView(a: number, s: Stay): View {
  const f = film.property.framing.night
  const crop = isTall(a) ? f.tall : { ...f.wide, bottom: lerp(f.wide.bottom, f.ultrawideBottom, ultra(a)) }
  const v = zoom(frame(a, crop), lerp(1, 1.05, s.night), 0.55, 0.45)
  v[1] -= (1 - smooth(0.44, 1, s.toNight)) * (v[3] + 0.06)
  return v
}
/** Where one lamp's stretch of the house ends and the next begins, left to right. */
export const nightCuts = (a: number) => film.property.landmarks.lampCuts[shape(a)]
