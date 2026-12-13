import { CAR_PHOTOS, DOSTAWCZE_PHOTOS } from '../data/gallery'
import CategorySlider from './CategorySlider'

const BLOCKS = [
  {
    id: 'dostawcze',
    tag: '01 · Dostawcze',
    title: 'Wynajem dostawczych',
    lead: 'Busy i vany dostawcze — Crafter, Sprinter, Kangoo.',
    photos: DOSTAWCZE_PHOTOS,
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
          <h2 className="section-title">Dostawcze, potem osobowe</h2>
          <p className="section-lead">
            Najpierw jeden slider z dostawczymi. Zaraz pod nim — osobny slider tylko z osobowymi.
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
              <CategorySlider key={block.id} photos={block.photos} label={block.title} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
