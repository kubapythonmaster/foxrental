import { useEffect, useState } from 'react'
import { asset } from '../asset'

const SLIDES = [
  {
    src: asset('images/transport/transport-09.jpg'),
    alt: 'Flota Foxrental — busy dostawcze',
    position: 'center 55%',
  },
  {
    src: asset('images/transport/transport-08.jpg'),
    alt: 'Autolaweta Foxrental z transportem',
    position: 'center 50%',
  },
  {
    src: asset('images/transport/transport-06.jpg'),
    alt: 'Van Foxrental na wynajem',
    position: 'center 48%',
  },
  {
    src: asset('images/transport/transport-12.jpg'),
    alt: 'Transport zestawem Foxrental',
    position: 'center 52%',
  },
  {
    src: asset('images/hero/hero-bus.jpg'),
    alt: 'Bus osobowy 8–9 miejsc Foxrental',
    position: 'center 55%',
  },
]

export default function Hero({ phone, phoneHref }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % SLIDES.length)
    }, 5200)
    return () => window.clearInterval(id)
  }, [])

  return (
    <section id="top" className="hero" aria-label="Foxrental — wynajem">
      <div className="hero__slides" aria-hidden="true">
        {SLIDES.map((slide, i) => (
          <div key={slide.src} className={`hero-slide ${i === index ? 'is-active' : ''}`}>
            <div className="hero-slide__media">
              <img
                src={slide.src}
                alt=""
                style={{ objectPosition: slide.position }}
                decoding={i === 0 ? 'sync' : 'async'}
                fetchPriority={i === 0 ? 'high' : 'low'}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="hero__veil" />

      <div className="hero__shell">
        <div className="hero__content">
          <p className="hero__brand">
            <span />
            Foxrental · wypożyczalnia
            <span />
          </p>
          <h1 className="hero__title">Wynajem busów, autolawet i aut</h1>
          <p className="hero__text">
            Busy osobowe i dostawcze, autolawety, lawety i przyczepy. Krótko- lub długoterminowo.
            Pomoc drogowa i holowanie przy A2, S3, S5, S11 — zadzwoń, na pewno się dogadamy.
          </p>
          <div className="hero__cta">
            <a className="btn btn-primary" href={phoneHref}>
              Zadzwoń: {phone}
            </a>
            <a className="btn btn-ghost" href="#uslugi">
              Zobacz ofertę
            </a>
          </div>
        </div>
      </div>

      <div className="hero__controls">
        <div className="hero__dots" role="tablist" aria-label="Slajdy">
          {SLIDES.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Slajd ${i + 1}`}
              className={i === index ? 'is-active' : ''}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
        <p className="hero__pager">
          {String(index + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
        </p>
      </div>
    </section>
  )
}
