import { asset } from '../asset'

export default function Contact({ phone, phoneHref, address, addressHref }) {
  return (
    <section id="kontakt" className="section contact">
      <div className="contact__bg" aria-hidden="true">
        <img src={asset('images/vans-sunset.jpg')} alt="" loading="lazy" decoding="async" />
      </div>
      <div className="container contact__inner">
        <div className="contact__copy reveal">
          <p className="eyebrow">Kontakt</p>
          <h2 className="section-title">Zadzwoń, na pewno się dogadamy</h2>
          <p className="section-lead">
            Jarosław Lisek. Wynajem busów, dostawczych, osobowych, autolawet i przyczep. Pomoc
            drogowa i holowanie przy A2, S3, S5, S11.
          </p>

          <ul className="contact__details">
            <li>
              <span>Telefon</span>
              <a href={phoneHref} className="phone-link">
                {phone}
              </a>
            </li>
            <li>
              <span>Osoba kontaktowa</span>
              <p>Jarosław Lisek</p>
            </li>
            <li>
              <span>Adres</span>
              <a href={addressHref} target="_blank" rel="noreferrer">
                {address}
              </a>
            </li>
          </ul>
        </div>

        <div className="contact__aside reveal reveal-delay-1">
          <p className="contact__aside-label">Rezerwacja</p>
          <a className="contact__phone" href={phoneHref}>
            {phone}
          </a>
          <p>Wynajem, autolaweta, holowanie</p>
          <a className="btn btn-primary" href={phoneHref}>
            Zadzwoń teraz
          </a>
        </div>
      </div>
    </section>
  )
}
