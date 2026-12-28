import { Canvas, useThree } from '@react-three/fiber'
import { useEffect, useRef, useState } from 'react'
import type * as THREE from 'three'
import { onFrame } from '../motion/clock'
import { stay } from '../motion/stay'
import { DPR, type Tier } from '../motion/tier'
import { ArrivalScene } from './modules/ArrivalScene'
import { Embers } from './modules/Embers'
import { FireScene } from './modules/FireScene'
import { PropertyScene } from './modules/PropertyScene'
import { WaterScene } from './modules/WaterScene'
import { loadFlame, loadPlate, type Plate } from './plates'

/** The canvas has no loop of its own. The page clock advances it. */
function Driver({ tier }: { tier: Tier }) {
  const advance = useThree((s) => s.advance)
  const setDpr = useThree((s) => s.setDpr)
  const gl = useThree((s) => s.gl)
  useEffect(() => {
    let sum = 0, n = 0, dpr = gl.getPixelRatio()
    const slow = tier === 'light' ? 0.034 : 0.024
    return onFrame((t, dt) => {
      if (stay.night >= 1) return // the page covers the canvas from here on, so it rests
      advance(t)
      if (dt >= 0.1) return // tab was hidden or a one-off hitch
      sum += dt
      if (++n < 50) return
      // Step resolution down when frames run long. Never back up: that would flicker.
      if (sum / n > slow && dpr > 0.8) setDpr((dpr = Math.max(0.8, dpr * 0.8)))
      sum = n = 0
    })
  }, [advance, setDpr, gl, tier])
  return null
}

function Scenes({ tier, onReady, onFail }: { tier: Tier; onReady: () => void; onFail: () => void }) {
  const gl = useThree((s) => s.gl)
  const [property, setProperty] = useState<Plate | null>(null)
  const [arrival, setArrival] = useState<Plate | null>(null)
  const [water, setWater] = useState<Plate | null>(null)
  const [hearth, setHearth] = useState<{ plate: Plate; flame: THREE.Texture } | null>(null)
  const [arrivalReady, setArrivalReady] = useState(false)
  const [waterReady, setWaterReady] = useState(false)
  const [fireReady, setFireReady] = useState(false)
  const [signal] = useState(() => ({
    property: () => requestAnimationFrame(() => requestAnimationFrame(onReady)),
    arrival: () => setArrivalReady(true),
    water: () => setWaterReady(true),
    fire: () => setFireReady(true),
  }))
  useEffect(() => {
    let live = true
    ;(async () => {
      const a = await loadPlate(gl, 'property', tier)
      if (!live) return
      setProperty(a)
      const n = await loadPlate(gl, 'arrival', tier)
      if (!live) return
      setArrival(n)
      const b = await loadPlate(gl, 'water', tier)
      if (!live) return
      setWater(b)
      const [c, f] = await Promise.all([loadPlate(gl, 'hearth', tier), loadFlame(gl)])
      if (live) setHearth({ plate: c, flame: f })
    })().catch(onFail)
    return () => { live = false }
  }, [gl, tier, onFail])
  return (
    <>
      {hearth && <FireScene {...hearth} onReady={signal.fire} />}
      {water && <WaterScene plate={water} nextReady={fireReady} onReady={signal.water} />}
      {arrival && <ArrivalScene plate={arrival} nextReady={waterReady} onReady={signal.arrival} />}
      {property && <PropertyScene plate={property} nextReady={arrivalReady} onReady={signal.property} />}
      {hearth && <Embers count={tier === 'light' ? 80 : tier === 'balanced' ? 180 : 300} />}
    </>
  )
}

export default function Stage({ tier, onLost }: { tier: Tier; onLost: () => void }) {
  const box = useRef<HTMLDivElement>(null)
  const [ready] = useState(() => () => { if (box.current) box.current.dataset.ready = '' })
  return (
    <div ref={box} className="stage" aria-hidden="true">
      <Canvas
        frameloop="never" dpr={Math.min(devicePixelRatio, DPR[tier])} flat
        gl={{ antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance' }}
        resize={{ scroll: false, debounce: 80 }}
        onCreated={({ gl }) => {
          gl.setClearColor('#10130F')
          gl.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); onLost() }, { once: true })
        }}
      >
        <Driver tier={tier} />
        <Scenes tier={tier} onReady={ready} onFail={onLost} />
      </Canvas>
    </div>
  )
}
