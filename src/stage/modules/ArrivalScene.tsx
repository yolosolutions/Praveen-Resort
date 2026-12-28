import { useMemo } from 'react'
import { film } from '../../content/film'
import { smooth, stay } from '../../motion/stay'
import type { Plate } from '../plates'
import { LIVING_PHOTO } from '../shaders/livingPhoto'
import { arrivalView } from '../view'
import { livingUniforms } from './PropertyScene'
import { Screen } from './Screen'

/** Seen from the road in afternoon sun: sky first, then the open ground, then in. */
export function ArrivalScene({ plate, nextReady, onReady }: { plate: Plate; nextReady: boolean; onReady: () => void }) {
  const uniforms = useMemo(() => livingUniforms(plate, null), [plate])
  return (
    <Screen onReady={onReady} fragment={LIVING_PHOTO} uniforms={uniforms} order={2.5} update={(_, a) => {
      if (stay.toArrival <= 0 || (stay.toWater >= 1 && nextReady)) return false
      const u = uniforms, v = arrivalView(a, stay), j = stay.toWater
      u.uT.value = stay.time
      u.uView.value.set(...v)
      u.uHorizon.value = film.arrival.landmarks.horizon
      // The sun is over your left shoulder here, just out of frame.
      u.uSun.value.set(v[0] - 0.1 * v[2], v[1] + 0.12 * v[3])
      u.uExpose.value = film.arrival.landmarks.exposure
      u.uShade.value = (a < 1 ? 1.15 : 0.9) * smooth(0.3, 0.7, stay.arrival)
      u.uDapple.value = 0.5
      u.uHaze.value = 0.72 * smooth(0.3, 0.7, stay.arrival)
      u.uShift.value.set(stay.px * 0.005, stay.py * 0.0025)
      u.uSide.value = stay.toArrival < 1 ? -1 : 0
      u.uSweep.value = stay.toArrival
      // Leaving: driving in, until light off the water fills the frame.
      u.uGlare.value = nextReady ? Math.pow(smooth(0.1, 0.64, j), 2) * 0.95 : 0
      u.uAlpha.value = nextReady ? 1 - smooth(0.52, 0.76, j) : 1
      return true
    }} />
  )
}
