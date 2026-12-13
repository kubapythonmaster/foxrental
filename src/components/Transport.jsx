import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { asset } from '../asset'

const POINTS = [
  {
    num: '01',
    title: 'Transport pojazdów',
    text: 'Autolaweta i platforma — osobówki, busy i dostawcze pod wskazany adres.',
  },
  {
    num: '02',
    title: 'Maszyny i sprzęt',
    text: 'Mini koparki, wózki i ładunki specjalne. Dobór zestawu ustalimy przy telefonie.',
  },
  {
    num: '03',
    title: 'Przeprowadzki',
    text: 'Busy i dostawcze na przeprowadzkę lokalną albo w trasę. Prosto i bez zbędnych formalności.',
  },
  {
    num: '04',
    title: 'Pomoc drogowa',
    text: 'Holowanie i transport po awarii. A2, S3, S5, S11 i okolice.',
  },
]

const PHOTOS = [
  { src: asset('images/transport/transport-06.jpg'), alt: 'Van Foxrental — transport i wynajem', caption: 'Busy dostawcze' },
  { src: asset('images/transport/transport-05.jpg'), alt: 'Transport minikoparki na lawecie', caption: 'Transport maszyn' },
  { src: asset('images/transport/transport-08.jpg'), alt: 'Autolaweta z autem na platformie', caption: 'Autolaweta' },
  { src: asset('images/transport/transport-10.jpg'), alt: 'Transport przyczepą Foxrental', caption: 'Transport specjalny' },
  { src: asset('images/transport/transport-12.jpg'), alt: 'Laweta z przyczepą i ładunkiem', caption: 'Zestawy transportowe' },
  { src: asset('images/transport/transport-13.jpg'), alt: 'Autolaweta Foxrental w trasie', caption: 'Transport aut' },
  { src: asset('images/transport/transport-17.jpg'), alt: 'Autolaweta z vanem na platformie', caption: 'Wynajem i transport' },
  { src: asset('images/transport/transport-01.jpg'), alt: 'Transport Audi na lawecie', caption: 'Holowanie i transport' },
  { src: asset('images/transport/transport-09.jpg'), alt: 'Flota vanów Foxrental', caption: 'Flota dostawcza' },
  { src: asset('images/transport/transport-03.jpg'), alt: 'Samochód osobowy Foxrental', caption: 'Osobowe' },
  { src: asset('images/transport/transport-19.jpg'), alt: 'Autolaweta z samochodem', caption: 'Pomoc drogowa' },
  { src: asset('images/transport/transport-15.jpg'), alt: 'Skoda Fabia Foxrental', caption: 'Wynajem osobowych' },
]

export default function Transport({ phoneHref }) {
  const [active, setActive] = useState(null)

  useEffect(() => {
    if (active === null) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setActive(null)
      if (event.key === 'ArrowRight') setActive((i) => (i + 1) % PHOTOS.length)
      if (event.key === 'ArrowLeft') setActive((i) => (i + PHOTOS.length - 1) % PHOTOS.length)
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [active])

  const lightbox =
    active !== null
      ? createPortal(
          <div className="lightbox" role="dialog" aria-modal="true" aria-label="Podgląd transportu">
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
              onClick={() => setActive((i) => (i + PHOTOS.length - 1) % PHOTOS.length)}
            >
              ‹
            </button>
            <figure className="lightbox__figure">
              <img
                key={PHOTOS[active].src}
                src={PHOTOS[active].src}
                alt={PHOTOS[active].alt}
                decoding="async"
              />
              <figcaption>
                {String(active + 1).padStart(2, '0')} / {String(PHOTOS.length).padStart(2, '0')} —{' '}
                {PHOTOS[active].caption}
              </figcaption>
            </figure>
            <button
              className="lightbox-nav next"
              type="button"
              aria-label="Następne"
              onClick={() => setActive((i) => (i + 1) % PHOTOS.length)}
            >
              ›
            </button>
          </div>,
          document.body,
        )
      : null

  return (
    <section id="transport" className="section transport pattern-dots pattern-dots--tr">
      <div className="container">
        <div className="transport__intro reveal">
          <p className="eyebrow">Transport</p>
          <h2 className="section-title">Transport, laweta i przeprowadzki</h2>
          <p className="section-lead">
            Foxrental.pl — transport pojazdów, maszyn i ładunków. Autolawety, busy, dostawcze.
            Zadzwoń, ustalamy dojazd i warunki.
          </p>
        </div>

        <div className="transport__points reveal reveal-delay-1">
          {POINTS.map((item) => (
            <article key={item.num} className="transport__point">
              <span>{item.num}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>

        <div className="transport__grid reveal reveal-delay-2">
          {PHOTOS.map((photo, index) => (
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

        <div className="transport__cta reveal">
          <a className="btn btn-primary" href={phoneHref}>
            Zadzwoń i zamów transport
          </a>
        </div>
      </div>
      {lightbox}
    </section>
  )
}
