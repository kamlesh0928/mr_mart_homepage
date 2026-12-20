import { useState } from 'react'
import { srcFor, srcSet } from '../utils'
interface Props {
  id?: string
  alt: string
  w: number
  h: number
  emoji: string
  tint: string
  eager?: boolean
  sizes?: string
}
/** Responsive WebP image with fixed dimensions and an emoji tile fallback. */
export default function SmartImage({
  id,
  alt,
  w,
  h,
  emoji,
  tint,
  eager,
  sizes = '(max-width:600px) 45vw, 240px',
}: Props) {
  const [failed, setFailed] = useState(!id)
  if (failed)
    return (
      <div
        className="img-fallback"
        role="img"
        aria-label={alt}
        style={{ background: tint, aspectRatio: `${w}/${h}` }}
      >
        <span>{emoji}</span>
      </div>
    )
  return (
    <img
      src={srcFor(id!, 400)}
      srcSet={srcSet(id!)}
      sizes={sizes}
      width={w}
      height={h}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      {...(eager ? { fetchPriority: 'high' as const } : {})}
      style={{ background: tint }}
      onError={() => setFailed(true)}
    />
  )
}
