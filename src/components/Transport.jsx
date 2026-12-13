import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { TRANSPORT_PHOTOS } from '../data/gallery'

const POINTS = [
  {
    num: '01',
    title: 'Auta na lawecie',
    text: 'Transport osobówek, busów i dostawczych na platformie pod wskazany adres.',
  },
  {
    num: '02',
    title: 'Maszyny i ładunki',
    text: 'Mini koparki, konstrukcje i ładunki specjalne — dobór zestawu przy telefonie.',
  },
  {
    num: '03',
    title: 'Holowanie',
    text: 'Pomoc drogowa i holowanie. A2, S3, S5, S11 i okolice.',
  },
  {
    num: '04',
    title: 'Trasy krajowe',
    text: 'Transport lokalny i dalej w trasę. Kwotę i termin ustalamy od razu.',
  },
]

export default function Transport({ phoneHref }) {
  const [active, setActive] = useState(null)
  const total = TRANSPORT_PHOTOS.length

  useEffect(() => {
    if (active === null) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setActive(null)
      if (event.key === 'ArrowRight') setActive((i) => (i + 1) % total)
      if (event.key === 'ArrowLeft') setActive((i) => (i + total - 1) % total)
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [active, total])

  const photo = active !== null ? TRANSPORT_PHOTOS[active] : null

  const lightbox = photo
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
            onClick={() => setActive((i) => (i + total - 1) % total)}
          >
            ‹
          </button>
          <figure className="lightbox__figure">
            <img key={photo.src} src={photo.src} alt={photo.alt} decoding="async" />
            <figcaption>
              {String(active + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} —{' '}
              {photo.caption}
            </figcaption>
          </figure>
          <button
            className="lightbox-nav next"
            type="button"
            aria-label="Następne"
            onClick={() => setActive((i) => (i + 1) % total)}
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
          <h2 className="section-title">Auta na lawecie</h2>
          <p className="section-lead">
            Galeria transportu — pojazdy i maszyny na lawecie. Wynajem busów i osobowych jest wyżej,
            we Flocie.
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
          {TRANSPORT_PHOTOS.map((item, index) => (
            <button
              key={item.src}
              type="button"
              className={`transport__card transport__card--${(index % 6) + 1}`}
              onClick={() => setActive(index)}
            >
              <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
              <span>{item.caption}</span>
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
