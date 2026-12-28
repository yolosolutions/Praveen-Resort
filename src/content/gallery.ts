/**
 * The gallery, in reading order. To replace a photograph:
 *   1. export it as WebP in the widths listed, named `<file>-<width>.webp`, into public/media/gallery
 *   2. update `file`, `widths`, `ratio`, `alt` and `caption` here, and set `standIn` to false
 * No component needs to change. Add or remove entries freely.
 */
export type Photograph = {
  file: string
  widths: number[]
  /** Width divided by height. Reserves the space before the picture loads. */
  ratio: number
  alt: string
  caption: string
  /** True while the picture shows another property. The page then says so. */
  standIn: boolean
  /** Where it sits on the spread. Pairs that share a row are written one after the other. */
  place: 'lead' | 'aside' | 'inset' | 'step' | 'full' | 'right' | 'close'
}

export const photographs: Photograph[] = [
  { file: 'garden', widths: [640, 1120, 1760], ratio: 2400 / 1440, place: 'lead', standIn: true, caption: 'The garden', alt: 'A low white house behind a gravel garden of round shrubs and tall desert plants, with the end of a pool to the right.' },
  { file: 'planting', widths: [640, 1120, 1296], ratio: 1296 / 864, place: 'aside', standIn: true, caption: 'Late sun on gravel', alt: 'Flowering cactus and clipped shrubs in red gravel.' },
  { file: 'terrace-shade', widths: [640, 1120, 1760], ratio: 1728 / 1440, place: 'inset', standIn: true, caption: 'Shade, in stripes', alt: 'Slatted shadows falling across a long outdoor table and teal chairs.' },
  { file: 'pool-light', widths: [640, 1044], ratio: 1044 / 468, place: 'step', standIn: true, caption: 'Water, mid-afternoon', alt: 'Sunlight rippling on a bright pool, with tree shadows on its stone edge.' },
  { file: 'drive-above', widths: [640, 1120, 1760], ratio: 2400 / 1184, place: 'full', standIn: true, caption: 'The way in', alt: 'A wide pale driveway leading up to a white house below bare hills, seen from above.' },
  { file: 'flames', widths: [640, 954], ratio: 954 / 960, place: 'close', standIn: true, caption: 'The same fire, closer', alt: 'Flames in a low concrete fire pit beside a lit pool.' },
  { file: 'fireside-day', widths: [640, 1120, 1760], ratio: 2400 / 1568, place: 'right', standIn: true, caption: 'Two chairs, before anyone sits down', alt: 'Two chairs facing an unlit fire pit and a long pool, in dappled shade.' },
]

/** Sits across the join between the gallery and the information below it. */
export const entrance: Omit<Photograph, 'place'> = {
  file: 'entrance-night', widths: [640, 1120, 1760], ratio: 2400 / 1287, standIn: true, caption: 'The entrance at night', alt: 'A house front at night with warm lamps along the wall and an empty driveway.',
}
