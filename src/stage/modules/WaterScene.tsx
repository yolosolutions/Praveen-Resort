import { useThree } from '@react-three/fiber'
import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { film } from '../../content/film'
import { onFrame } from '../../motion/clock'
import { lerp, smooth, stay } from '../../motion/stay'
import type { Plate } from '../plates'
import { WATER } from '../shaders/water'
import { waterEdge, waterView } from '../view'
import { lightUniforms, Screen } from './Screen'

const place = film.water.landmarks

/** Draws the headline exactly where the page has it, so the water can reflect it. */
function useHeadlineTexture() {
  const size = useThree((s) => s.size)
  const canvas = useMemo(() => document.createElement('canvas'), [])
  const tex = useMemo(() => { const t = new THREE.CanvasTexture(canvas); t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; return t }, [canvas])
  useEffect(() => {
    let live = true
    const draw = () => {
      const h = document.querySelector<HTMLElement>('#water h2')
      const box = document.querySelector<HTMLElement>('#water .hold')
      if (!live || !h || !box) return
      const k = Math.min(1, 1024 / size.width)
      canvas.width = Math.round(size.width * k); canvas.height = Math.round(size.height * k)
      const c = canvas.getContext('2d')!
      c.scale(k, k)
      const cs = getComputedStyle(h), o = box.getBoundingClientRect()
      c.fillStyle = '#fff'; c.textBaseline = 'alphabetic'
      h.querySelectorAll<HTMLElement>('[data-run]').forEach((run) => {
        const r = run.getBoundingClientRect()
        c.font = `${getComputedStyle(run).fontStyle} ${cs.fontSize} "Instrument Serif"`
        ;(c as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = cs.letterSpacing
        const m = c.measureText('Hg')
        const mid = (r.top + r.bottom) / 2 - o.top + stay.water * 0.08 * size.height
        c.fillText(run.textContent ?? '', r.left - o.left, mid + (m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2)
      })
      tex.dispose(); tex.needsUpdate = true
    }
    document.fonts.ready.then(draw)
    return () => { live = false }
  }, [canvas, size.width, size.height, tex])
  useEffect(() => () => tex.dispose(), [tex])
  return tex
}

export function WaterScene({ plate, nextReady, onReady }: { plate: Plate; nextReady: boolean; onReady: () => void }) {
  const text = useHeadlineTexture()
  const uniforms = useMemo(() => ({
    ...lightUniforms(),
    uPhoto: { value: plate.photo }, uMask: { value: plate.mask }, uText: { value: text }, uHasText: { value: 1 },
    uView: { value: new THREE.Vector4() }, uHorizon: { value: place.horizon }, uCoping: { value: new THREE.Vector3(place.coping.top, place.coping.from, place.coping.to) }, uPorch: { value: new THREE.Vector2(...place.porch) }, uEdge: { value: 0.6 }, uLens: { value: 1.2 }, uOver: { value: 1 },
    uDepth: { value: 0 }, uWarm: { value: 0 }, uTextShift: { value: 0 },
    uRipple: { value: Array.from({ length: 6 }, () => new THREE.Vector3(0, 0, 9)) },
  }), [plate, text])

  // A finger or pointer on the water leaves a ring.
  useEffect(() => {
    const rings = uniforms.uRipple.value
    let next = 0, lx = 0, ly = 0, last = 0
    const drop = (e: PointerEvent) => {
      const x = e.clientX / innerWidth, y = e.clientY / stay.h, now = performance.now()
      if (stay.water > 0.4 || stay.toWater < 0.5 || y < uniforms.uEdge.value) return
      if (e.type === 'pointermove' && (now - last < 170 || Math.hypot(x - lx, y - ly) < 0.035)) return
      rings[next].set(x, y, 0); next = (next + 1) % rings.length; lx = x; ly = y; last = now
    }
    addEventListener('pointermove', drop, { passive: true })
    addEventListener('pointerdown', drop, { passive: true })
    const off = onFrame((_, dt) => rings.forEach((r) => { if (r.z < 9) r.z += dt }))
    return () => { removeEventListener('pointermove', drop); removeEventListener('pointerdown', drop); off() }
  }, [uniforms])

  return (
    <Screen onReady={onReady} fragment={WATER} uniforms={uniforms} order={2} update={(u, a) => {
      if (stay.toWater < 0.3 || (stay.toFire >= 1 && nextReady)) return false
      const p = stay.water, tall = a < 1
      const v = waterView(a, stay)
      u.uT.value = stay.time
      u.uView.value.set(...v)
      u.uEdge.value = waterEdge(a, stay)
      const sx = tall ? 0.7 : 0.735, sy = lerp(0.2, 0.33, p)
      u.uSun.value.set(v[0] + sx * v[2], v[1] + sy * v[3])
      // The lens: water climbs the glass, then drains to show that evening has arrived.
      const down = smooth(0.34, 0.52, p)
      u.uLens.value = nextReady && stay.toFire > 0 ? lerp(-0.12, 1.14, smooth(0.08, 0.95, stay.toFire)) : lerp(1.12, -0.12, down)
      u.uOver.value = stay.toFire > 0 && nextReady ? 0 : 1
      u.uWarm.value = smooth(0.66, 1, p)
      u.uHasText.value = smooth(0, 0.05, p) * (1 - smooth(0.24, 0.36, p))
      u.uTextShift.value = p * 0.08
      u.uGlare.value = 0.95 * Math.pow(1 - smooth(0.6, 1, stay.toWater), 2)
      return true
    }} />
  )
}
