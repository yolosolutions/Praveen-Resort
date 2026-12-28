import { useEffect, useRef } from 'react'
import { enquiry } from '../content/stay'

export function EnquireDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current!
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])
  return (
    <dialog ref={ref} className="enquire" aria-labelledby="enquire-title" onClose={onClose} onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="enquire-body">
        <h2 id="enquire-title">{enquiry.title}</h2>
        <p>{enquiry.body}</p>
        <button type="button" className="btn btn-ink" onClick={onClose}>{enquiry.close}</button>
      </div>
    </dialog>
  )
}
