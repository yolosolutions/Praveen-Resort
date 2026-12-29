/**
 * The one door between this website and whatever receives enquiries.
 *
 * Nothing is connected yet, so `submitEnquiry` sends nothing and says so. To connect a backend later,
 * replace its body with a real request and return `sent` or `failed`, then set `connected` to true.
 * The form already handles every outcome. The server must validate again: these checks only help people type.
 */
export type Enquiry = {
  name: string
  phone: string
  email: string
  arrive: string
  leave: string
  guests: string
  message: string
}

export type Outcome =
  | { status: 'sent' }
  | { status: 'failed' }
  | { status: 'not-connected' }

export const connected = false

export async function submitEnquiry(_enquiry: Enquiry): Promise<Outcome> {
  return { status: 'not-connected' }
}

export const blank: Enquiry = { name: '', phone: '', email: '', arrive: '', leave: '', guests: '', message: '' }

/** Whatever was typed before the page's script was ready. Kept in memory only, so the form can pick it up. */
export const early: Partial<Enquiry> = {}
export function rememberEarlyAnswers(root: HTMLElement) {
  root.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('.enquiry-form [data-field]').forEach((f) => {
    if (f.value) early[f.dataset.field as keyof Enquiry] = f.value
  })
}

export type Problems = Partial<Record<keyof Enquiry, string>>

/** Local calendar date as yyyy-mm-dd, which is what date fields use. */
export const isoDay = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
export const dayAfter = (day: string) => {
  const [y, m, d] = day.split('-').map(Number)
  return isoDay(new Date(y, m - 1, d + 1))
}

/** Each message says how to put it right. */
export function check(e: Enquiry, today: string): Problems {
  const p: Problems = {}
  const digits = e.phone.replace(/\D/g, '')
  if (!e.name.trim()) p.name = 'Add your name, so we know who to reply to.'
  if (!e.phone.trim() && !e.email.trim()) p.phone = 'Add a phone number or an email address. One is enough.'
  if (e.phone.trim() && (digits.length < 7 || digits.length > 15 || /[^\d\s()+.-]/.test(e.phone))) p.phone = 'Check the number. It should have 7 to 15 digits.'
  if (e.email.trim() && !/^\S+@\S+\.\S{2,}$/.test(e.email.trim())) p.email = 'Check the address. It should look like name@example.com.'
  if (!e.arrive) p.arrive = 'Choose the day you would arrive.'
  else if (e.arrive < today) p.arrive = 'Choose today or a later day.'
  if (!e.leave) p.leave = 'Choose the day you would leave.'
  else if (e.arrive && e.leave <= e.arrive) p.leave = 'Choose a day after you arrive.'
  const n = Number(e.guests)
  if (!e.guests.trim()) p.guests = 'Add the number of guests.'
  else if (!Number.isInteger(n) || n < 1) p.guests = 'Use a whole number, 1 or more.'
  return p
}

/** How many of the five things we need are in place. Moves the sun along the line above the form. */
export function readiness(e: Enquiry, today: string) {
  const p = check(e, today)
  const done = [!p.name, !p.phone && !p.email, !p.arrive, !p.leave, !p.guests]
  return done.filter(Boolean).length / done.length
}
