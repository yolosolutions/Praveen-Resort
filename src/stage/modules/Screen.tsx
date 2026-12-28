import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { VERT } from '../shaders/common'

export type Uniforms = Record<string, THREE.IUniform>

/** A full-screen surface with one shader. Every photographic scene is one of these. */
export function Screen(props: {
  fragment: string
  uniforms: Uniforms
  order: number
  /** Write uniforms for this frame. Return false to skip drawing entirely. */
  update: (u: Uniforms, aspect: number) => boolean
  /** Called once the graphics driver has finished with the shader. The scene stays hidden until then. */
  onReady?: () => void
}) {
  const { fragment, uniforms, order, update, onReady } = props
  const gl = useThree((s) => s.gl)
  const camera = useThree((s) => s.camera)
  const compiled = useRef(false)
  const size = useThree((s) => s.size)
  const { mesh, material } = useMemo(() => {
    const material = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: fragment, uniforms, transparent: true, depthTest: false, depthWrite: false, toneMapped: false })
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material)
    mesh.frustumCulled = false
    mesh.renderOrder = order
    return { mesh, material }
  }, [fragment, uniforms, order])
  useEffect(() => () => { mesh.geometry.dispose(); material.dispose() }, [mesh, material])
  useEffect(() => {
    let live = true
    // Compiled in the background, so a scene's first appearance never freezes the scroll.
    gl.compileAsync(mesh, camera).then(() => {
      if (!live) return
      compiled.current = true
      onReady?.()
    })
    return () => { live = false }
  }, [gl, camera, mesh, onReady])
  useFrame(({ clock }) => {
    const aspect = size.width / size.height
    uniforms.uTime.value = clock.elapsedTime
    uniforms.uAspect.value = aspect
    mesh.visible = update(uniforms, aspect) && compiled.current
  })
  return <primitive object={mesh} />
}

export const lightUniforms = (): Uniforms => ({
  uTime: { value: 0 }, uT: { value: 0 }, uAspect: { value: 1.6 }, uGlare: { value: 0 }, uSun: { value: new THREE.Vector2() },
})
