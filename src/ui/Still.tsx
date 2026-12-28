/** The three shapes each scene was captured in: phone, tablet and wide. */
export const StillSources = ({ name }: { name: string }) => (
  <>
    <source media="(max-aspect-ratio: 13/20)" srcSet={`/media/stills/${name}-tall.webp`} />
    <source media="(max-aspect-ratio: 1/1)" srcSet={`/media/stills/${name}-mid.webp`} />
  </>
)

/** A photograph of the scene for visitors without motion or 3D. Not downloaded in the film version. */
export const Still = ({ name, alt, eager = false, className = '' }: { name: string; alt: string; eager?: boolean; className?: string }) => (
  <picture className={`still ${className}`}>
    <StillSources name={name} />
    <img src={`/media/stills/${name}-wide.webp`} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
  </picture>
)
