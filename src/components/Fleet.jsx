import { BUS_PHOTOS, CAR_PHOTOS } from '../data/gallery'
import CategorySlider from './CategorySlider'

const BLOCKS = [
  {
    id: 'busy',
    tag: '01 · Busy',
    title: 'Wynajem busów',
    lead: 'Busy osobowe i dostawcze — Crafter, Sprinter, Kangoo.',
    photos: BUS_PHOTOS,
  },
  {
    id: 'osobowe',
    tag: '02 · Osobowe',
    title: 'Wynajem osobowych',
    lead: 'Samochody osobowe — Focus, Škody i inne auta z floty.',
    photos: CAR_PHOTOS,
  },
]

export default function Fleet() {
  return (
    <section id="flota" className="section gallery pattern-dots pattern-dots--bl">
      <div className="container">
        <div className="gallery__intro reveal">
          <p className="eyebrow">Flota · wynajem</p>
          <h2 className="section-title">Busy i auta osobowe</h2>
          <p className="section-lead">
            Dwa osobne slidery: najpierw busy, potem osobowe. Transport na lawecie jest poniżej, w
            sekcji Transport.
          </p>
        </div>

        <div className="fleet-blocks">
          {BLOCKS.map((block, i) => (
            <div
              key={block.id}
              id={`flota-${block.id}`}
              className={`fleet-block reveal ${i ? `reveal-delay-${i}` : ''}`}
            >
              <div className="fleet-block__head">
                <p className="fleet-block__tag">{block.tag}</p>
                <h3 className="fleet-block__title">{block.title}</h3>
                <p className="fleet-block__lead">{block.lead}</p>
              </div>
              <CategorySlider photos={block.photos} label={block.title} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
