import { useState } from 'react'
import { BUS_PHOTOS, CAR_PHOTOS } from '../data/gallery'
import PhotoGallery from './PhotoGallery'

const TABS = [
  { id: 'busy', label: 'Busy i dostawcze', photos: BUS_PHOTOS },
  { id: 'osobowe', label: 'Auta osobowe', photos: CAR_PHOTOS },
]

export default function Fleet() {
  const [tab, setTab] = useState('busy')
  const active = TABS.find((item) => item.id === tab) ?? TABS[0]

  return (
    <section id="flota" className="section gallery pattern-dots pattern-dots--bl">
      <div className="container">
        <div className="gallery__intro reveal">
          <p className="eyebrow">Flota · wynajem</p>
          <h2 className="section-title">Busy i auta osobowe</h2>
          <p className="section-lead">
            Osobno busy i dostawcze, osobno samochody osobowe. Kliknij kategorię, potem zdjęcie.
          </p>
        </div>

        <div className="fleet-tabs reveal" role="tablist" aria-label="Kategorie floty">
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              className={`fleet-tabs__btn ${tab === item.id ? 'is-active' : ''}`}
              onClick={() => setTab(item.id)}
            >
              {item.label}
              <em>{item.photos.length}</em>
            </button>
          ))}
        </div>

        <div className="reveal reveal-delay-1" role="tabpanel">
          <PhotoGallery key={active.id} photos={active.photos} />
        </div>
      </div>
    </section>
  )
}
