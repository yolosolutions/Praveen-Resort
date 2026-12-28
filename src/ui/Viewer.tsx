import { useEffect, useRef } from 'react'
import { photographs } from '../content/gallery'
import { Caption, Photo } from './Photo'

const Arrow = ({ back = false }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={back ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} /></svg>
)

/** One photograph at full size. Arrow keys, swipe and Escape all work. */
export function Viewer({ index, onMove, onClose }: { index: number | null; onMove: (i: number) => void; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null), start = useRef<[number, number] | null>(null)
  const n = photographs.length
  useEffect(() => {
    const d = ref.current!
    if (index !== null && !d.open) d.showModal()
    if (index === null && d.open) d.close()
  }, [index])
  const move = (by: number) => { if (index !== null) onMove((index + by + n) % n) }
  const photo = index === null ? null : photographs[index]
  return (
    <dialog ref={ref} className="viewer" aria-label="Photograph" onCancel={(e) => { e.preventDefault(); onClose() }}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1) }}
      onPointerDown={(e) => { start.current = [e.clientX, e.clientY] }}
      onPointerUp={(e) => {
        if (!start.current) return
        const dx = e.clientX - start.current[0], dy = e.clientY - start.current[1]
        start.current = null
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) move(dx < 0 ? 1 : -1)
      }}>
      {photo && <>
        <div className="viewer-frame" onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
          <Photo key={photo.file} photo={photo} sizes="100vw" />
        </div>
        <div className="viewer-bar">
          <p aria-live="polite"><Caption photo={photo} /></p>
          <div>
            <button type="button" className="round" aria-label="Previous photograph" onClick={() => move(-1)}><Arrow back /></button>
            <button type="button" className="round" aria-label="Next photograph" onClick={() => move(1)}><Arrow /></button>
            <button type="button" className="btn btn-ink" onClick={onClose}>Close</button>
          </div>
        </div>
      </>}
    </dialog>
  )
}
