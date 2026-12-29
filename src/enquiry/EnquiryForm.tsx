import { useEffect, useId, useRef, useState, type ComponentProps, type FormEvent } from 'react'
import { visiting } from '../content/property'
import { Button } from '../ui/Button'
import { blank, check, connected, dayAfter, early, isoDay, readiness, submitEnquiry, type Enquiry, type Outcome, type Problems } from './enquiry'

type FieldProps = { name: keyof Enquiry; label: string; hint?: string; problem?: string; className?: string }

const wiring = (id: string, hint?: string, problem?: string) => ({
  id, 'aria-invalid': problem ? true : undefined,
  'aria-describedby': [hint && `${id}-hint`, problem && `${id}-problem`].filter(Boolean).join(' ') || undefined,
})

function Shell({ id, label, hint, problem, className = '', children }: Omit<FieldProps, 'name'> & { id: string; children: React.ReactNode }) {
  return (
    <div className={`field ${className}`} data-problem={problem ? '' : undefined}>
      <label htmlFor={id}>{label}</label>
      {children}
      {hint && <p id={`${id}-hint`} className="field-hint">{hint}</p>}
      {problem && <p id={`${id}-problem`} className="field-problem">{problem}</p>}
    </div>
  )
}

function Field({ name, label, hint, problem, className, ...input }: FieldProps & Omit<ComponentProps<'input'>, 'name'>) {
  const id = useId()
  return <Shell {...{ id, label, hint, problem, className }}><input data-field={name} {...wiring(id, hint, problem)} {...input} /></Shell>
}

const phone = visiting.find((f) => f.link === 'tel')?.value

/** Asks for dates. Honest about what happens next: until a backend is connected, nothing is sent. */
export function EnquiryForm() {
  const form = useRef<HTMLFormElement>(null)
  const result = useRef<HTMLParagraphElement>(null)
  const messageId = useId()
  const [values, setValues] = useState<Enquiry>(blank)
  const [today, setToday] = useState('') // set after mount: the page is written at build time, on another day
  const [tried, setTried] = useState(false)
  const [busy, setBusy] = useState(false)
  const [outcome, setOutcome] = useState<Outcome | null>(null)
  useEffect(() => {
    setToday(isoDay(new Date()))
    setValues((v) => ({ ...v, ...early }))
  }, [])

  const problems: Problems = tried ? check(values, today) : {}
  const bind = (name: keyof Enquiry) => ({
    name, value: values[name], problem: problems[name],
    onChange: (e: { currentTarget: { value: string } }) => {
      const value = e.currentTarget.value
      setOutcome(null)
      setValues((v) => ({ ...v, [name]: value }))
    },
  })

  const send = async (e: FormEvent) => {
    e.preventDefault()
    if (busy) return
    setTried(true)
    const wrong = Object.keys(check(values, today))
    if (wrong.length) {
      setOutcome(null)
      form.current?.querySelector<HTMLElement>(`[data-field="${wrong[0]}"]`)?.focus()
      return
    }
    setBusy(true)
    const next = await submitEnquiry(values).catch((): Outcome => ({ status: 'failed' }))
    setBusy(false)
    setOutcome(next)
    if (next.status === 'sent') { setValues(blank); setTried(false) }
    requestAnimationFrame(() => result.current?.focus())
  }

  // Pressing Send before the script has loaded, or without it, must never put guest details in the web address.
  // Guards: method="dialog" outside a dialog does nothing; index.html forbids forms from submitting at all; and the
  // fields use data-field, not name, so even a browser that ignores both has nothing to send. Do not add names here.
  // autoComplete="off" stops the browser saving the message and dates. Name, phone and email still offer autofill.
  return (
    <form ref={form} className="enquiry-form" method="dialog" autoComplete="off" noValidate onSubmit={send} aria-describedby={connected ? undefined : 'form-status'}>
      <div className="form-sun" aria-hidden="true"><span style={{ left: `${readiness(values, today) * 100}%` }} /></div>
      {!connected && <p id="form-status" className="form-status">This form is not connected yet. You can fill it in, but nothing will be sent.</p>}
      <div className="fields">
        <Field label="Your name" autoComplete="name" className="wide" {...bind('name')} />
        <Field label="Phone" type="tel" autoComplete="tel" inputMode="tel" {...bind('phone')} />
        <Field label="Email" type="email" autoComplete="email" inputMode="email" hint="Phone or email. One is enough." {...bind('email')} />
        <Field label="Arriving" type="date" min={today || undefined} {...bind('arrive')} />
        <Field label="Leaving" type="date" min={values.arrive ? dayAfter(values.arrive) : today || undefined} {...bind('leave')} />
        <Field label="Guests" type="number" inputMode="numeric" min={1} step={1} {...bind('guests')} />
        <Shell id={messageId} label="Anything we should know (optional)" className="wide">
          <textarea id={messageId} rows={3} data-field="message" value={values.message} onChange={bind('message').onChange} />
        </Shell>
      </div>
      <div className="form-end">
        <Button type="submit" aria-disabled={busy}>{busy ? 'Sending…' : 'Send enquiry'}</Button>
        <p ref={result} role="status" tabIndex={-1} className="form-result" data-status={outcome?.status}>
          {outcome?.status === 'not-connected' && 'Not sent. Everything is filled in correctly, but this form is not connected to the property yet, so nothing has left this page.'}
          {outcome?.status === 'failed' && `That did not go through. Your details are still here, so you can try again${phone ? `, or call ${phone}` : ''}.`}
          {outcome?.status === 'sent' && 'Your enquiry has been sent. This is not a booking until we reply.'}
        </p>
      </div>
    </form>
  )
}
