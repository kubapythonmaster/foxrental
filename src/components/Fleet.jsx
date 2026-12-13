import { useState } from 'react'
import { BUS_PHOTOS, CAR_PHOTOS } from '../data/gallery'
import CategorySlider from './CategorySlider'

const TABS = [
  {
    id: 'busy',
    label: 'Wynajem busy',
    lead: 'Busy osobowe i dostawcze — tylko zdjęcia busów i vanów.',
    photos: BUS_PHOTOS,
  },
  {
    id: 'osobowe',
    label: 'Wynajem osobowych',
    lead: 'Samochody osobowe — Focus, Škody i inne auta z floty.',
    photos: CAR_PHOTOS,
  },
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
            Osobne slidery: busy osobno, osobowe osobno. Transport na lawecie jest w zakładce
            Transport.
          </p>
        </div>

        <div className="fleet-tabs reveal" role="tablist" aria-label="Kategorie wynajmu">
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

        <p className="fleet-tabs__lead reveal">{active.lead}</p>

        <div className="reveal reveal-delay-1" role="tabpanel" aria-label={active.label}>
          <CategorySlider key={active.id} photos={active.photos} label={active.label} />
        </div>
      </div>
    </section>
  )
}
