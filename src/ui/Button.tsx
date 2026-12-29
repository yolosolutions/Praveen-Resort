import type { ComponentProps, PointerEvent } from 'react'
import { scrollToId } from '../motion/clock'

/** Warmth spreads from wherever the pointer enters. */
const warm = (e: PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}
type Kind = { kind?: 'light' | 'quiet' }
export const Button = ({ kind = 'light', className = '', ...p }: ComponentProps<'button'> & Kind) => (
  <button type="button" className={`btn btn-${kind} ${className}`} onPointerEnter={warm} {...p} />
)
/** Goes somewhere on the page, so it is a link: it still works when scripts do not. */
export const ButtonLink = ({ to, kind = 'light', className = '', ...p }: Omit<ComponentProps<'a'>, 'href' | 'onClick'> & Kind & { to: string }) => (
  <a href={`#${to}`} className={`btn btn-${kind} ${className}`} onPointerEnter={warm} onClick={(e) => { e.preventDefault(); scrollToId(to) }} {...p} />
)
