/** A photograph of the scene for visitors without motion or 3D. Not downloaded in the film version. */
export const Still = ({ name, alt, eager = false, className = '' }: { name: string; alt: string; eager?: boolean; className?: string }) => (
  <picture className={`still ${className}`}>
    <source media="(max-aspect-ratio: 1/1)" srcSet={`/media/stills/${name}-tall.webp`} />
    <img src={`/media/stills/${name}-wide.webp`} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
  </picture>
)
