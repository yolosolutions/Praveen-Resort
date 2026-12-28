/**
 * Every word and fact on the page lives here.
 *
 * `pending` lists facts the client has not supplied. They are deliberately NOT shown on the page
 * and must never be guessed. Add them here once confirmed in writing.
 */
export const property = {
  /** Working title from the approved concept. Replace with the property's real name. */
  name: 'One Light',
  nameIsPlaceholder: true,
}

export const hero = {
  title: ['The day ends', 'slowly', 'here.'] as const,
  lead: 'A pool, an open fire and plenty of ground around them.',
  enquire: 'Enquire about dates',
  evening: 'See the evening',
}

export const pool = {
  title: ['Stay in until', 'the sky', 'changes.'] as const,
  below: 'It is quieter down here.',
}

export const campfire = {
  title: ['Then someone', 'lights the', 'fire.'] as const,
  lead: 'Pull a chair in. Nobody is going anywhere.',
}

export const closing = {
  note: 'Prototype. The photographs are stand-ins and do not show the actual property.',
}

export const enquiry = {
  title: 'Enquiries open in a later stage.',
  body: 'This prototype covers three moments: the afternoon, the water and the fire. The enquiry form has not been built yet, so nothing can be sent from here.',
  close: 'Back to the page',
}

export const moments = [
  { id: 'afternoon', label: 'Afternoon' },
  { id: 'water', label: 'Water' },
  { id: 'fire', label: 'Fire' },
] as const

export const pending = [
  'Property name, logo and location',
  'Pool: dimensions, depth, opening hours, supervision',
  'Fire: nightly or on request, seasonal limits, charges',
  'Real sunset, pool and fire times (the clock on the page is narrative)',
  'Contact details and where enquiries should go',
]
