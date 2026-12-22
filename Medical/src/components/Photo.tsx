import { useState } from 'react'
import type { PhotoInfo } from '../data/photos'
import PhotoArt from './PhotoArt'

type PhotoProps = {
  photo: PhotoInfo
  sizes?: string
  priority?: boolean
  className?: string
  decorative?: boolean
}

const url = (id: string, width: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=75`

export default function Photo({ photo, sizes = '100vw', priority, className = '', decorative }: PhotoProps) {
  const [failed, setFailed] = useState<PhotoInfo | null>(null)
  if (failed === photo) return <PhotoArt name={photo.art} />

  const remote = photo.id && !photo.src
  return (
    <img
      className={`photo ${className}`}
      src={remote ? url(photo.id!, 1400) : photo.src}
      srcSet={remote ? [640, 1000, 1400, 2000, 2600].map((w) => `${url(photo.id!, w)} ${w}w`).join(', ') : undefined}
      sizes={sizes}
      alt={decorative ? '' : photo.alt}
      style={{ objectPosition: photo.focus }}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      onError={() => setFailed(photo)}
    />
  )
}
