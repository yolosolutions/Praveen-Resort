import type { Photograph } from '../content/gallery'

const url = (file: string, w: number) => `/media/gallery/${file}-${w}.webp`

/** A gallery photograph at the right size for the screen, with its space reserved. */
export function Photo({ photo, sizes, className }: { photo: Omit<Photograph, 'place'>; sizes: string; className?: string }) {
  const { file, widths, ratio, alt } = photo, w = widths[widths.length - 1]
  return (
    <img className={className} alt={alt} loading="lazy" decoding="async" width={w} height={Math.round(w / ratio)}
      src={url(file, widths[Math.min(1, widths.length - 1)])} srcSet={widths.map((x) => `${url(file, x)} ${x}w`).join(', ')} sizes={sizes} />
  )
}

export const Caption = ({ photo }: { photo: Pick<Photograph, 'caption' | 'standIn'> }) => (
  <>{photo.caption}{photo.standIn && <span className="stand-in"> Stand-in</span>}</>
)
