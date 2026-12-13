import { TRANSPORT_PHOTOS } from '../data/gallery'
import CategorySlider from './CategorySlider'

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
  return (
    <section id="transport" className="section transport pattern-dots pattern-dots--tr">
      <div className="container">
        <div className="transport__intro reveal">
          <p className="eyebrow">Transport</p>
          <h2 className="section-title">Auta na lawecie</h2>
          <p className="section-lead">
            Slider tylko ze zdjęć transportu — pojazdy i maszyny na lawecie. Busy i osobowe są w
            Flocie.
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

        <div className="reveal reveal-delay-2">
          <CategorySlider photos={TRANSPORT_PHOTOS} label="Transport — auta na lawecie" />
        </div>

        <div className="transport__cta reveal">
          <a className="btn btn-primary" href={phoneHref}>
            Zadzwoń i zamów transport
          </a>
        </div>
      </div>
    </section>
  )
}
