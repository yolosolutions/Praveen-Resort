import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { smooth, stay } from '../../motion/stay'
import { EMBERS_FRAG, EMBERS_VERT } from '../shaders/embers'
import { fireView, PIT, toScreen } from '../view'
import { fireLevel } from './FireScene'

export function Embers({ count }: { count: number }) {
  const size = useThree((s) => s.size)
  const gl = useThree((s) => s.gl)
  const points = useMemo(() => {
    const seeds = new Float32Array(count * 4).map(() => Math.random())
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3))
    g.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 4))
    const m = new THREE.ShaderMaterial({
      vertexShader: EMBERS_VERT, fragmentShader: EMBERS_FRAG, transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false,
      uniforms: { uTime: { value: 0 }, uRise: { value: 0 }, uLevel: { value: 0 }, uAspect: { value: 1 }, uDpr: { value: 1 }, uPit: { value: new THREE.Vector2() } },
    })
    const p = new THREE.Points(g, m)
    p.frustumCulled = false
    p.renderOrder = 4
    return p
  }, [count])
  useEffect(() => () => { points.geometry.dispose(); points.material.dispose() }, [points])
  const camera = useThree((s) => s.camera)
  const compiled = useRef(false)
  useEffect(() => {
    let live = true
    gl.compileAsync(points, camera).then(() => { if (live) compiled.current = true })
    return () => { live = false }
  }, [gl, camera, points])
  useFrame(({ clock }) => {
    const level = fireLevel(stay.fire)
    points.visible = compiled.current && level > 0.01 && stay.toFire >= 1 && stay.toNight < 1
    if (!points.visible) return
    const a = size.width / size.height, u = points.material.uniforms
    const [x, y] = toScreen(fireView(a, stay, 0.4), PIT[0], PIT[1] - 0.02)
    u.uTime.value = clock.elapsedTime
    u.uRise.value = smooth(0.72, 1, stay.fire) + smooth(0, 0.6, stay.toNight) * 0.7
    u.uLevel.value = smooth(0.36, 0.46, stay.fire) * (1 - smooth(0.5, 0.96, stay.toNight))
    u.uAspect.value = a
    u.uDpr.value = gl.getPixelRatio()
    u.uPit.value.set(x * 2 - 1, 1 - y * 2)
  })
  return <primitive object={points} />
}
