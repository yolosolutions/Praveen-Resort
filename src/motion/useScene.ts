import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import type { RefObject } from 'react'
import { onFrame } from './clock'
import { stay } from './stay'

gsap.registerPlugin(useGSAP)

/**
 * Words follow the same damped progress as the light, so they can never drift apart.
 * The timeline is one unit long and is scrubbed, never played.
 */
export function useScene(ref: RefObject<HTMLElement | null>, key: 'hero' | 'water' | 'fire', enabled: boolean, build: (tl: gsap.core.Timeline, q: gsap.utils.SelectorFunc) => void) {
  useGSAP(() => {
    if (!enabled || !ref.current) return
    const tl = gsap.timeline({ paused: true, defaults: { ease: 'none' } })
    build(tl, gsap.utils.selector(ref.current))
    tl.set({}, {}, 1) // exactly one unit
    let last = -1
    const off = onFrame(() => { if (stay[key] !== last) tl.progress((last = stay[key])) })
    return off
  }, { scope: ref, dependencies: [enabled] })
}
