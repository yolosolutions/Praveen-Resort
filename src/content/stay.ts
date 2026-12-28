/**
 * Every word and fact on the page lives in src/content.
 *
 * This file: words. `property.ts`: facts about the place. `gallery.ts`: photographs.
 */
export const hero = {
  title: ['The day ends', 'slowly', 'here.'] as const,
  lead: 'A pool, an open fire and plenty of ground around them.',
  enquire: 'Enquire about dates',
  evening: 'See the evening',
}

export const arrival = {
  title: ['Come in.', 'There’s', 'room.'] as const,
  lead: 'Park once, and forget about the car.',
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

/** `confirmed` is the approved wording. It makes a claim, so it appears only once every security topic is confirmed. */
export const night = {
  confirmed: {
    title: ['The night is', 'looked after.'] as const,
    lead: 'No place can promise perfect safety. What we can do is tell you plainly what is arranged.',
  },
  pending: {
    title: ['And after', 'dark?'] as const,
    lead: 'No place can promise perfect safety. These are the arrangements still being confirmed with the property.',
  },
}

export const gallery = {
  title: ['Take your', 'time.'] as const,
  lead: 'The grounds, the water, the fire.',
  note: 'These are stand-in photographs of another house. Pictures of the property itself will replace them.',
}

export const information = {
  title: ['Good to', 'know.'] as const,
}

export const enquiry = {
  title: ['Which evening', 'is', 'yours?'] as const,
  lead: 'Tell us roughly when, and how many of you there are.',
}

export const footer = {
  photographs: 'Stand-in photographs by Cesar Cid, via Unsplash. They do not show the property.',
  times: 'The clock in the film tells a story. Its times are not opening hours.',
}

/** Shown along the clock at the foot of the film. */
export const moments = [
  { id: 'afternoon', label: 'Sun' },
  { id: 'arrival', label: 'Arrival' },
  { id: 'water', label: 'Water' },
  { id: 'fire', label: 'Fire' },
  { id: 'night', label: 'Night' },
] as const

/** Everything the menu lists. `short` marks the few that also sit in the bar on wide screens. */
export const places = [
  { id: 'arrival', label: 'Arrival' },
  { id: 'water', label: 'The water', short: true },
  { id: 'fire', label: 'The fire', short: true },
  { id: 'night', label: 'The night' },
  { id: 'gallery', label: 'Gallery', short: true },
  { id: 'information', label: 'Good to know', short: true },
  { id: 'enquiry', label: 'Enquire' },
]
