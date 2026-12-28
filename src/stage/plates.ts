import * as THREE from 'three'
import { film } from '../content/film'
import type { Tier } from '../motion/tier'

export type Plate = { photo: THREE.Texture; mask: THREE.Texture }
const loader = new THREE.TextureLoader()

async function texture(gl: THREE.WebGLRenderer, url: string, colour: boolean) {
  const t = await loader.loadAsync(url)
  t.colorSpace = colour ? THREE.SRGBColorSpace : THREE.NoColorSpace
  t.flipY = false // the scenes measure photographs from the top left
  t.generateMipmaps = false
  t.minFilter = t.magFilter = THREE.LinearFilter
  await (t.image as HTMLImageElement).decode?.().catch(() => {})
  gl.initTexture(t) // upload now, not on the frame the scene first appears
  return t
}

const DIR = '/media/plates/'
export async function loadPlate(gl: THREE.WebGLRenderer, scene: keyof typeof film, tier: Tier): Promise<Plate> {
  const big = tier !== 'light', { photo: picture, mask: lights } = film[scene]
  const [photo, mask] = await Promise.all([
    texture(gl, `${DIR}${picture}-${big ? 2560 : 1440}.webp`, true),
    texture(gl, `${DIR}${lights}-${big ? 2048 : 1200}.webp`, false),
  ])
  return { photo, mask }
}
export const loadFlame = (gl: THREE.WebGLRenderer) => texture(gl, `${DIR}${film.hearth.flame}.webp`, true)
