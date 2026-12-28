import { useMemo } from 'react'
import * as THREE from 'three'
import { lerp, smooth, stay } from '../../motion/stay'
import type { Plate } from '../plates'
import { LIVING_PHOTO } from '../shaders/livingPhoto'
import { heroSun, heroBase, heroView } from '../view'
import { lightUniforms, Screen } from './Screen'

export const livingUniforms = (plate: Plate, flame: THREE.Texture | null) => ({
  ...lightUniforms(),
  uPhoto: { value: plate.photo }, uMask: { value: plate.mask }, uFlame: { value: flame }, uHasFlame: { value: flame ? 1 : 0 },
  uView: { value: new THREE.Vector4() }, uHorizon: { value: 0.44 },
  uLamps: { value: 0 }, uPool: { value: 0 }, uFire: { value: 0 }, uLevel: { value: 1 }, uSpark: { value: 0 }, uBeat: { value: 0 },
  uAlpha: { value: 1 }, uGlint: { value: 0 }, uShade: { value: 0 }, uHush: { value: 0 },
  uShift: { value: new THREE.Vector2() }, uPit: { value: new THREE.Vector2() }, uSeed: { value: new THREE.Vector2() },
})

/** The property in late afternoon. Holding the sun takes it through to night. */
export function PropertyScene({ plate, nextReady, onReady }: { plate: Plate; nextReady: boolean; onReady: () => void }) {
  const uniforms = useMemo(() => livingUniforms(plate, null), [plate])
  return (
    <Screen onReady={onReady} fragment={LIVING_PHOTO} uniforms={uniforms} order={3} update={(u, a) => {
      if (stay.toWater >= 1 && nextReady) return false
      const t = stay.time, v = heroView(a, stay), b = heroBase(a)
      const [sx, sy] = heroSun(a, t)
      u.uT.value = t
      u.uView.value.set(...v)
      u.uSun.value.set(b[0] + sx * b[2], b[1] + sy * b[3])
      u.uHorizon.value = 0.46
      u.uLamps.value = lerp(0.05, 1.5, smooth(0.35, 0.95, t))
      u.uPool.value = 0.34 * smooth(0.45, 0.95, t)
      u.uPit.value.set(0.707, 0.603)
      u.uFire.value = 0.55 * smooth(0.7, 0.92, t)
      u.uLevel.value = 0.42
      u.uShade.value = a < 1 ? 1.32 : 1
      u.uShift.value.set(stay.px * 0.0055, stay.py * 0.003)
      // Leaving: the camera dives at the pool and the glare off the water opens the next scene.
      const j = stay.toWater
      u.uGlare.value = Math.max(stay.glare, nextReady ? Math.pow(smooth(0.1, 0.64, j), 2) * 0.95 : 0)
      u.uAlpha.value = nextReady ? 1 - smooth(0.52, 0.76, j) : 1
      return true
    }} />
  )
}
