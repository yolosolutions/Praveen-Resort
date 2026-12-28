export type Tier = 'full' | 'balanced' | 'light'

/** A starting guess. The stage then measures real frame times and only ever steps down. */
export function guessTier(): Tier {
  const coarse = matchMedia('(pointer: coarse)').matches
  if (coarse || innerWidth < 820) return 'light'
  const mem = (navigator as { deviceMemory?: number }).deviceMemory ?? 8
  return mem <= 4 || navigator.hardwareConcurrency <= 4 ? 'balanced' : 'full'
}

export const DPR: Record<Tier, number> = { full: 2, balanced: 1.5, light: 1.5 }
