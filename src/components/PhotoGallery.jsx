import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

export default function PhotoGallery({ photos, className = '' }) {
  const [active, setActive] = useState(null)

  useEffect(() => {
    if (active === null) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setActive(null)
      if (event.key === 'ArrowRight') setActive((i) => (i + 1) % photos.length)
      if (event.key === 'ArrowLeft') setActive((i) => (i + photos.length - 1) % photos.length)
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [active, photos.length])

  const lightbox =
    active !== null
      ? createPortal(
          <div className="lightbox" role="dialog" aria-modal="true" aria-label="Podgląd zdjęcia">
            <button
              className="lightbox-backdrop"
              type="button"
              aria-label="Zamknij"
              onClick={() => setActive(null)}
            />
            <button className="lightbox-close" type="button" onClick={() => setActive(null)}>
              Zamknij
            </button>
            <button
              className="lightbox-nav prev"
              type="button"
              aria-label="Poprzednie"
              onClick={() => setActive((i) => (i + photos.length - 1) % photos.length)}
            >
              ‹
            </button>
            <figure className="lightbox__figure">
              <img key={photos[active].src} src={photos[active].src} alt={photos[active].alt} decoding="async" />
              <figcaption>
                {String(active + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')} —{' '}
                {photos[active].caption}
              </figcaption>
            </figure>
            <button
              className="lightbox-nav next"
              type="button"
              aria-label="Następne"
              onClick={() => setActive((i) => (i + 1) % photos.length)}
            >
              ›
            </button>
          </div>,
          document.body,
        )
      : null

  return (
    <>
      <div className={`transport__grid ${className}`.trim()}>
        {photos.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            className={`transport__card transport__card--${(index % 6) + 1}`}
            onClick={() => setActive(index)}
          >
            <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
            <span>{photo.caption}</span>
          </button>
        ))}
      </div>
      {lightbox}
    </>
  )
}
