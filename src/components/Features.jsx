import { asset } from '../asset'

const FEATURES = [
  {
    num: '01',
    title: 'Krótko i długoterminowo',
    text: 'Doba, tydzień, miesiąc — ustalimy warunki pod Twój plan.',
  },
  {
    num: '02',
    title: 'Pewne i sprawdzone auta',
    text: 'Sprawne, ubezpieczone pojazdy — gotowe do drogi od razu.',
  },
  {
    num: '03',
    title: 'Proste zasady',
    text: 'Zadzwoń, powiedz czego potrzebujesz — na pewno się dogadamy.',
  },
  {
    num: '04',
    title: 'Przy kluczowych trasach',
    text: 'A2 · S3 · S5 · S11 — wynajem i pomoc drogowa w zasięgu.',
  },
]

export default function Features() {
  return (
    <section id="dlaczego" className="why">
      <div className="why__media">
        <img src={asset('images/autolaweta-berlingo.jpg')} alt="" loading="lazy" decoding="async" />
        <div className="why__media-copy reveal">
          <p className="eyebrow">Dlaczego Foxrental</p>
          <h2>Szybko. Prosto. Bez zbędnych formalności.</h2>
          <p>Twoja droga, nasze auta. Wynajem pod Ciebie i Twoją firmę — oraz laweta, gdy coś stanie.</p>
          <a className="btn btn-primary" href="tel:+48667727863">
            Zadzwoń i zarezerwuj
          </a>
        </div>
      </div>

      <div className="why__panel">
        <div className="why__grid reveal reveal-delay-1">
          {FEATURES.map((item) => (
            <article key={item.num}>
              <span>{item.num}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
