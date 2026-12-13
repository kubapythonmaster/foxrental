import { useEffect, useState } from 'react'
import { asset } from '../asset'

const PHOTOS = [
  {
    src: asset('images/fleet-snow.jpg'),
    alt: 'Flota Foxrental zimą — autolaweta i busy',
    caption: 'Flota · autolaweta i dostawcze',
  },
  {
    src: asset('images/autolaweta-berlingo.jpg'),
    alt: 'Autolaweta i van Foxrental',
    caption: 'Autolaweta · wynajem',
  },
  {
    src: asset('images/bus-blue.jpg'),
    alt: 'Bus osobowy Foxrental 8–9 miejsc',
    caption: 'Busy 8–9 osobowe',
  },
  {
    src: asset('images/kangoo-sunset.jpg'),
    alt: 'Renault Kangoo Foxrental',
    caption: 'Dostawcze · osobowe',
  },
  {
    src: asset('images/cars-field.jpg'),
    alt: 'Samochody osobowe i dostawcze Foxrental',
    caption: 'Osobowe i dostawcze',
  },
  {
    src: asset('images/focus-winter.jpg'),
    alt: 'Ford Focus na wynajem',
    caption: 'Samochody osobowe',
  },
]

export default function Fleet() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % PHOTOS.length)
    }, 4500)
    return () => window.clearInterval(id)
  }, [])

  const active = PHOTOS[index]

  return (
    <section id="flota" className="section gallery pattern-dots pattern-dots--bl">
      <div className="container">
        <div className="gallery__intro reveal">
          <p className="eyebrow">Flota</p>
          <h2 className="section-title">Pojazdy gotowe do drogi</h2>
          <p className="section-lead">
            Busy, dostawcze, osobowe i autolawety. Wybrane kadry z floty Foxrental.
          </p>
        </div>

        <div className="gallery-slider reveal reveal-delay-1">
          <div className="gallery-slider__stage">
            {PHOTOS.map((photo, i) => (
              <figure
                key={photo.src}
                className={`gallery-slider__slide ${i === index ? 'is-active' : ''}`}
              >
                <img src={photo.src} alt={photo.alt} />
              </figure>
            ))}
            <button
              className="gallery-slider__arrow is-prev"
              type="button"
              aria-label="Poprzednie"
              onClick={() => setIndex((i) => (i + PHOTOS.length - 1) % PHOTOS.length)}
            >
              ‹
            </button>
            <button
              className="gallery-slider__arrow is-next"
              type="button"
              aria-label="Następne"
              onClick={() => setIndex((i) => (i + 1) % PHOTOS.length)}
            >
              ›
            </button>
          </div>

          <div className="gallery-slider__bar">
            <div className="gallery-slider__caption">
              <strong>
                {String(index + 1).padStart(2, '0')} / {String(PHOTOS.length).padStart(2, '0')}
              </strong>
              <span>{active.caption}</span>
            </div>
            <div className="gallery-slider__dots">
              {PHOTOS.map((photo, i) => (
                <button
                  key={photo.src}
                  type="button"
                  aria-label={`Zdjęcie ${i + 1}`}
                  className={i === index ? 'is-active' : ''}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
