/**
 * The photographs behind the moving scenes. Everything that depends on a particular picture is here, in
 * four parts that can be changed one at a time:
 *
 *   photo      the picture:            public/media/plates/<photo>-2560.webp and <photo>-1440.webp
 *   mask       which parts are lit:    public/media/plates/<mask>-2048.webp and <mask>-1200.webp
 *              (red = sky, green = lamps and windows, blue = pool)
 *   landmarks  where things are, as fractions of the picture from its top left corner
 *   framing    how each screen shape crops it: `cover` zooms in as it falls below 1, `x` is the centre,
 *              `bottom` is where the lower edge of the screen sits
 *
 * Pictures must be 3:2. After changing one, recapture the still versions listed at the end.
 */
export type Crop = { cover: number; x: number; bottom: number }
type Point = readonly [number, number]

/** Set to false only when every photograph in the film shows the client's own property. */
export const filmIsStandIn = true
export const standInNote = 'Stand-in photographs, not the actual property.'

export const film = {
  /** The hero in the afternoon, and the same view again late at night. */
  property: {
    photo: 'property', mask: 'property-mask',
    landmarks: {
      horizon: 0.46,
      firePit: [0.707, 0.603] as Point,
      /** Where one stretch of night lamps ends and the next begins, left to right. */
      lampCuts: { tall: [0.4, 0.5, 0.72], wide: [0.235, 0.43, 0.74] } as Record<'tall' | 'wide', [number, number, number]>,
      /** The sun from afternoon to sunset, as fractions of the screen on a phone (9:16) and a laptop (16:10). */
      sunPath: { tall: { from: [0.28, 0.45], to: [0.78, 0.63] }, wide: { from: [0.66, 0.18], to: [0.8, 0.52] } } as Record<'tall' | 'wide', { from: Point; to: Point }>,
    },
    framing: {
      hero: { tall: { cover: 0.66, x: 0.6, bottom: 0.985 }, wide: { cover: 1, x: 0.5, bottom: 0.94 }, ultrawideBottom: 0.73 },
      night: { tall: { cover: 0.62, x: 0.6, bottom: 1.31 }, wide: { cover: 1, x: 0.5, bottom: 0.975 }, ultrawideBottom: 0.8 },
    },
  },
  /** From the road. The camera starts on the sky and tilts down to the ground. */
  arrival: {
    photo: 'arrival', mask: 'arrival-mask',
    landmarks: { horizon: 0.42, entrance: [0.535, 0.62] as Point, /** Dims a midday picture to late afternoon. */ exposure: 0.6 },
    framing: {
      start: { tall: { cover: 0.6, x: 0.54, bottom: 0.94 }, wide: { cover: 1, x: 0.5, bottom: 0.87 }, ultrawideBottom: 0.62 },
      endBottom: { tall: 1.285, wide: 1.045, ultrawide: 1.01 },
    },
  },
  /** Square on to the pool. Everything below its far edge is replaced by moving water. */
  water: {
    photo: 'water', mask: 'water-mask',
    landmarks: {
      horizon: 0.46,
      poolEdge: 0.7315,
      /** A clean run of the stone lip: its top, then where it starts and ends. Repeated across the whole width. */
      coping: { top: 0.7175, from: 0.405, to: 0.625 },
      /** The shaded wall the headline stands in front of. */
      porch: [0.44, 0.66] as Point,
    },
    framing: { tall: { cover: 0.62, x: 0.42, waterline: 0.6 }, wide: { cover: 0.86, x: 0.5, waterline: 0.62 } },
  },
  /** The fire pit, photographed unlit. The flame is a separate picture laid over it. */
  hearth: {
    photo: 'hearth', mask: 'hearth-mask', flame: 'flame',
    landmarks: {
      horizon: 0.4,
      firePit: [0.532, 0.728] as Point,
      /** Where the sun goes down, and where its last glint starts on the pool. */
      sunset: { from: [0.56, 0.2] as Point, to: [0.532, 0.47] as Point }, glintY: 0.575,
      /** The flame picture's box in the photograph, and the slope of the burner inside that box. */
      flameBox: { x: 0.45, y: 0.5788, width: 0.1643, height: 0.2465 }, burner: { y: 0.82, x: 0.139, slope: 0.349 },
    },
    framing: { tall: { cover: 0.76, x: 0.525, bottom: 0.985 }, wide: { cover: 1, x: 0.5, bottom: 0.955 } },
  },
} as const

/**
 * Finished pictures for visitors without motion or 3D, and for the first moment of the page.
 * Each exists in three shapes in public/media/stills: `-tall`, `-mid` and `-wide`.
 */
export const stills = {
  afternoon: 'A low modern house and its pool in warm late-afternoon light.',
  dusk: 'The same house at dusk with its windows lit.',
  night: 'The same house at night, the pool glowing and a small fire burning.',
  arrival: 'A house seen from the road, with a wide empty driveway and open ground in front of it.',
  water: 'Eye level with the pool: the house and a golden sky reflected in still water.',
  under: 'Below the surface: slanting light in deep green water.',
  ember: 'Dusk by the pool. Chairs are drawn up around a stone fire pit, not yet lit.',
  fire: 'Night. The fire is burning and lights the stone and the chairs around it.',
  security: 'The same house late at night, every lamp on.',
} as const
export type StillName = keyof typeof stills
