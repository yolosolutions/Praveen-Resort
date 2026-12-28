import { useMemo } from 'react'
import * as THREE from 'three'
import { clamp, lerp, smooth, stay } from '../../motion/stay'
import type { Plate } from '../plates'
import { LIVING_PHOTO } from '../shaders/livingPhoto'
import { fireView, PIT } from '../view'
import { livingUniforms } from './PropertyScene'
import { Screen } from './Screen'

/** How alight the fire is at scroll position p. Shared with the embers. */
export const fireLevel = (p: number) => smooth(0.33, 0.4, p) * lerp(1, 0.62, smooth(0.8, 1, p))

/**
 * The centrepiece. The sun goes behind the trees, its last light runs down the pool to the stone,
 * everything is dark for a moment, then it catches.
 */
export function FireScene({ plate, flame, onReady }: { plate: Plate; flame: THREE.Texture; onReady: () => void }) {
  const uniforms = useMemo(() => livingUniforms(plate, flame), [plate, flame])
  return (
    <Screen onReady={onReady} fragment={LIVING_PHOTO} uniforms={uniforms} order={1} update={(u, a) => {
      if (stay.toFire <= 0 || stay.toNight >= 0.6) return false
      const p = stay.fire
      const sink = clamp(p / 0.2)
      u.uT.value = stay.time
      u.uView.value.set(...fireView(a, stay))
      u.uHorizon.value = 0.4
      u.uSun.value.set(lerp(0.56, 0.532, sink), lerp(lerp(0.2, 0.245, stay.toFire), 0.47, Math.pow(sink, 1.25)))
      // The light's path once the sun is gone: pool, then stone.
      const fall = smooth(0.14, 0.3, p)
      u.uSeed.value.set(PIT[0] - 0.008 * (1 - fall), lerp(0.575, PIT[1] + 0.012, fall))
      u.uGlint.value = smooth(0.08, 0.15, p) * (1 - smooth(0.2, 0.27, p))
      u.uSpark.value = smooth(0.24, 0.29, p) * (1 - smooth(0.35, 0.41, p)) * 0.8
      u.uBeat.value = smooth(0.2, 0.29, p) * (1 - smooth(0.33, 0.42, p))
      const night = smooth(0.45, 0.85, p)
      u.uLamps.value = lerp(lerp(0.3, 0.62, smooth(0, 0.2, p)), 0.3, night)
      u.uHush.value = night * 0.5 // the house steps back and leaves the evening to the fire
      u.uPool.value = lerp(0.08, 0.24, smooth(0.08, 0.26, p)) * lerp(1, 0.5, smooth(0.4, 0.85, p))
      u.uPit.value.set(PIT[0], PIT[1])
      u.uFire.value = smooth(0.325, 0.36, p)
      u.uLevel.value = fireLevel(p) * lerp(0.75, 1, smooth(0.36, 0.55, p))
      u.uShift.value.set(stay.px * 0.005, stay.py * 0.0025)
      return true
    }} />
  )
}
