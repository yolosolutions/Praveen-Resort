import { useMemo } from 'react'
import * as THREE from 'three'
import { film } from '../../content/film'
import { lampAt } from '../../motion/lamps'
import { lerp, smooth, stay } from '../../motion/stay'
import type { Plate } from '../plates'
import { LIVING_PHOTO } from '../shaders/livingPhoto'
import { heroBase, heroSun, heroView, nightCuts, nightView } from '../view'
import { lightUniforms, Screen, type Uniforms } from './Screen'

export const livingUniforms = (plate: Plate, flame: THREE.Texture | null): Uniforms => ({
  ...lightUniforms(),
  uPhoto: { value: plate.photo }, uMask: { value: plate.mask }, uFlame: { value: flame }, uHasFlame: { value: flame ? 1 : 0 },
  uView: { value: new THREE.Vector4() }, uHorizon: { value: 0.44 },
  uLamps: { value: 0 }, uPool: { value: 0 }, uFire: { value: 0 }, uLevel: { value: 1 }, uSpark: { value: 0 }, uBeat: { value: 0 },
  uAlpha: { value: 1 }, uGlint: { value: 0 }, uShade: { value: 0 }, uHush: { value: 0 },
  uExpose: { value: 1 }, uFloor: { value: 0 }, uSweep: { value: 0 }, uSide: { value: 0 }, uDapple: { value: 0 }, uHaze: { value: 0 },
  uFlameBox: { value: new THREE.Vector4(0, 0, 1, 1) }, uBurner: { value: new THREE.Vector3() },
  uLit: { value: new THREE.Vector4(1, 1, 1, 1) }, uCuts: { value: new THREE.Vector3(0.25, 0.5, 0.75) },
  uShift: { value: new THREE.Vector2() }, uPit: { value: new THREE.Vector2() }, uSeed: { value: new THREE.Vector2() },
})

/** Late afternoon. Holding the sun takes it through to night. */
function afternoon(u: Uniforms, a: number, nextReady: boolean) {
  const t = stay.time, b = heroBase(a)
  const [sx, sy] = heroSun(a, t)
  u.uT.value = t
  u.uView.value.set(...heroView(a, stay))
  u.uSun.value.set(b[0] + sx * b[2], b[1] + sy * b[3])
  u.uLamps.value = lerp(0.05, 1.5, smooth(0.35, 0.95, t))
  u.uPool.value = 0.34 * smooth(0.45, 0.95, t)
  u.uFire.value = 0.55 * smooth(0.7, 0.92, t)
  u.uShade.value = a < 1 ? 1.5 : 1
  u.uGlare.value = stay.glare
  u.uAlpha.value = 1
  u.uHush.value = 0
  u.uFloor.value = 0
  u.uLit.value.set(1, 1, 1, 1)
  // Leaving: a shadow passes close to the lens and the arrival is behind it.
  u.uSide.value = nextReady && stay.toArrival > 0 ? 1 : 0
  u.uSweep.value = stay.toArrival
}

/** The same house, half past eleven. One stretch of lamps at a time, until all of it is looked after. */
function lateNight(u: Uniforms, a: number) {
  const n = stay.night
  u.uT.value = 1
  u.uView.value.set(...nightView(a, stay))
  u.uSun.value.set(0, 2)
  u.uLamps.value = 1.55
  u.uPool.value = 0.07
  u.uFire.value = 0
  u.uShade.value = 0.75
  u.uGlare.value = 0
  u.uAlpha.value = smooth(0.42, 0.56, stay.toNight)
  u.uHush.value = 0.5
  u.uFloor.value = smooth(0.3, 0.9, stay.toNight)
  u.uLit.value.set(lampAt(0, n), lampAt(1, n), lampAt(2, n), lampAt(3, n))
  u.uSide.value = 0
}

/** One photograph, two visits: where the stay begins, and where it ends. */
export function PropertyScene({ plate, nextReady, onReady }: { plate: Plate; nextReady: boolean; onReady: () => void }) {
  const uniforms = useMemo(() => livingUniforms(plate, null), [plate])
  return (
    <Screen onReady={onReady} fragment={LIVING_PHOTO} uniforms={uniforms} order={3} update={(_, a) => {
      const u = uniforms
      u.uHorizon.value = film.property.landmarks.horizon
      u.uPit.value.set(...film.property.landmarks.firePit)
      u.uLevel.value = 0.42
      u.uCuts.value.set(...nightCuts(a))
      u.uShift.value.set(stay.px * 0.0055, stay.py * 0.003)
      if (stay.toNight > 0.4) lateNight(u, a)
      else if (stay.toArrival < 1 || !nextReady) afternoon(u, a, nextReady)
      else return false
      return true
    }} />
  )
}
