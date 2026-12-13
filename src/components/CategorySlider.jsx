import { useEffect, useState } from 'react'

export default function CategorySlider({ photos, label = 'Zdjęcia' }) {
  const [index, setIndex] = useState(0)
  const total = photos.length
  const active = photos[index] ?? photos[0]

  useEffect(() => {
    setIndex(0)
  }, [photos])

  useEffect(() => {
    if (total < 2) return undefined
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % total)
    }, 5000)
    return () => window.clearInterval(id)
  }, [total, photos])

  if (!active) return null

  const prev = () => setIndex((i) => (i + total - 1) % total)
  const next = () => setIndex((i) => (i + 1) % total)

  return (
    <div className="gallery-slider" aria-label={label}>
      <div className="gallery-slider__stage">
        {photos.map((photo, i) => (
          <figure
            key={photo.src}
            className={`gallery-slider__slide ${i === index ? 'is-active' : ''}`}
          >
            <img
              src={photo.src}
              alt={photo.alt}
              loading={i === 0 ? 'eager' : 'lazy'}
              decoding="async"
            />
          </figure>
        ))}
        {total > 1 && (
          <>
            <button
              className="gallery-slider__arrow is-prev"
              type="button"
              aria-label="Poprzednie"
              onClick={prev}
            >
              ‹
            </button>
            <button
              className="gallery-slider__arrow is-next"
              type="button"
              aria-label="Następne"
              onClick={next}
            >
              ›
            </button>
          </>
        )}
      </div>

      <div className="gallery-slider__bar">
        <div className="gallery-slider__caption">
          <strong>
            {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </strong>
          <span>{active.caption}</span>
        </div>
        {total > 1 && (
          <div className="gallery-slider__dots">
            {photos.map((photo, i) => (
              <button
                key={photo.src}
                type="button"
                aria-label={`${label}: zdjęcie ${i + 1}`}
                className={i === index ? 'is-active' : ''}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
