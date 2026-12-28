import type { ComponentProps, PointerEvent } from 'react'

/** Warmth spreads from wherever the pointer enters. */
const warm = (e: PointerEvent<HTMLButtonElement>) => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}
export const Button = ({ kind = 'light', className = '', ...p }: ComponentProps<'button'> & { kind?: 'light' | 'quiet' }) => (
  <button type="button" className={`btn btn-${kind} ${className}`} onPointerEnter={warm} {...p} />
)
