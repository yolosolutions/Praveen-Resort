import { filmIsStandIn, standInNote, stills, type StillName } from '../content/film'

/** The three shapes each scene was captured in: phone, tablet and wide. */
export const StillSources = ({ name }: { name: StillName }) => (
  <>
    <source media="(max-aspect-ratio: 13/20)" srcSet={`/media/stills/${name}-tall.webp`} />
    <source media="(max-aspect-ratio: 1/1)" srcSet={`/media/stills/${name}-mid.webp`} />
  </>
)

/** A photograph of the scene for visitors without motion or 3D. Not downloaded in the film version. */
export const Still = ({ name, eager = false, className = '', drawn = false }: { name: StillName; eager?: boolean; className?: string; /** Generated, so it shows no real place. */ drawn?: boolean }) => (
  <div className={`still ${className}`}>
    <picture>
      <StillSources name={name} />
      <img src={`/media/stills/${name}-wide.webp`} alt={stills[name]} loading={eager ? 'eager' : 'lazy'} decoding="async" />
    </picture>
    {filmIsStandIn && !drawn && <p className="stand-in-note">{standInNote}</p>}
  </div>
)
