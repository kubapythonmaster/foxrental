import { asset } from '../asset'

export default function MidCta({ phone, phoneHref }) {
  return (
    <section className="midcta" aria-labelledby="midcta-title">
      <div className="midcta__bg" aria-hidden="true">
        <img
          src={asset('images/fleet-snow.jpg')}
          alt=""
          loading="lazy"
          decoding="async"
          width="1600"
          height="900"
        />
      </div>
      <div className="container midcta__panel reveal">
        <p className="eyebrow">Rezerwacja</p>
        <h2 id="midcta-title">Potrzebujesz auta albo lawety?</h2>
        <p className="midcta__text">
          Jarosław Lisek. Wynajem, autolaweta i pomoc drogowa. Zadzwoń, ustalimy termin i warunki.
        </p>
        <div className="midcta__actions">
          <a className="btn btn-primary" href={phoneHref}>
            Zadzwoń: {phone}
          </a>
          <a className="btn btn-ghost" href="#faq">
            Pytania
          </a>
        </div>
      </div>
    </section>
  )
}
