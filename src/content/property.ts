/**
 * Facts about the property.
 *
 * `value: null` means the client has not confirmed it. The page then shows a marked placeholder.
 * Never guess: fill in `value` only once it is confirmed in writing. Nothing else needs to change.
 */
export type Fact = {
  label: string
  /** The confirmed text, or null. */
  value: string | null
  /** Turns a confirmed value into a link. */
  link?: 'tel' | 'mailto' | 'whatsapp' | 'map'
  /** For the client: exactly what is needed. Never shown on the page. */
  ask: string
}

export const property = {
  /** Working title from the approved concept. Replace with the property's real name. */
  name: 'One Light',
  nameConfirmed: false,
  legalName: null as string | null,
}

export const parking: Fact[] = [
  { label: 'Spaces', value: null, ask: 'How many cars can park at once?' },
  { label: 'Cover', value: null, ask: 'Is parking covered, open or both? What is the surface?' },
  { label: 'Larger vehicles', value: null, ask: 'Can vans, coaches or caravans get in and turn round?' },
]

/**
 * Each topic waits for the client's written confirmation. Until then the page only says what is being
 * asked. It must not suggest that any of this is in place. Once `value` is set it replaces `topic`.
 * Do not publish camera positions, patrol times or gate procedures here, even once confirmed.
 */
export const security: (Fact & { topic: string })[] = [
  { label: 'CCTV', topic: 'Whether it is used here, and what it covers.', value: null, ask: 'Is there CCTV? In which kinds of shared area, in general terms? Confirm private areas are excluded.' },
  { label: 'Security staff', topic: 'Whether anyone is on site, and when.', value: null, ask: 'Are there security staff? During which hours?' },
  { label: 'Coming and going', topic: 'Whether access is controlled, and how.', value: null, ask: 'Is access to the property controlled? How, in general terms?' },
  { label: 'Police and local authorities', topic: 'What is arranged with them, if anything.', value: null, ask: 'What exactly is arranged with local authorities, and may it be mentioned? Do not imply police are based on site.' },
]

/** True only when every security topic has been confirmed. The approved security headline waits for this. */
export const securityConfirmed = () => security.every((s) => s.value !== null)

/** Named in the client's brief. Details are still open. */
export const facilities: Fact[] = [
  { label: 'Swimming pool', value: null, ask: 'Size, depth, opening hours, supervision, rules for children.' },
  { label: 'Outdoor campfire', value: null, ask: 'Nightly or on request? Seasonal limits? Any charge?' },
  { label: 'Parking', value: null, ask: 'See the parking questions above.' },
]

export const visiting: Fact[] = [
  { label: 'Address', value: null, link: 'map', ask: 'Full postal address and exact map location.' },
  { label: 'Phone', value: null, link: 'tel', ask: 'Number for guests, with country code.' },
  { label: 'WhatsApp', value: null, link: 'whatsapp', ask: 'WhatsApp number, if used.' },
  { label: 'Email', value: null, link: 'mailto', ask: 'Address that receives enquiries.' },
]

export const staying: Fact[] = [
  { label: 'Check-in', value: null, ask: 'Earliest arrival time.' },
  { label: 'Check-out', value: null, ask: 'Latest departure time.' },
  { label: 'House rules', value: null, ask: 'Children, pets, smoking, quiet hours, visitors.' },
]

/** Printed at build time so nobody publishes without seeing what is still open. */
export const openQuestions = () => [
  ...(property.nameConfirmed ? [] : ['Property name']),
  ...(property.legalName ? [] : ['Legal name']),
  ...[...parking, ...security, ...facilities, ...visiting, ...staying].filter((f) => f.value === null).map((f) => f.label),
]
