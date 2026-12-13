import { asset } from '../asset'

export default function Footer({ phone, phoneHref, address, addressHref }) {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#top" className="footer__logo-wrap">
            <img src={asset('images/logo-full.png')} alt="Foxrental" className="footer__logo" />
          </a>
          <p>
            foxrental.pl — wynajem busów, autolawet, dostawczych i osobowych. Transport, pomoc
            drogowa i holowanie.
          </p>
        </div>

        <div>
          <h3>Na stronie</h3>
          <a href="#uslugi">Usługi</a>
          <a href="#flota">Flota</a>
          <a href="#transport">Transport</a>
          <a href="#faq">FAQ</a>
          <a href="#kontakt">Kontakt</a>
        </div>

        <div>
          <h3>Oferta</h3>
          <p>Busy osobowe</p>
          <p>Dostawcze i osobowe</p>
          <p>Autolawety i transport</p>
          <p>Pomoc drogowa</p>
        </div>

        <div className="footer__contact">
          <h3>Kontakt</h3>
          <a href={phoneHref} className="phone-link">
            {phone}
          </a>
          <p>Jarosław Lisek</p>
          <a href={addressHref} target="_blank" rel="noreferrer">
            {address}
          </a>
          <p>A2, S3, S5, S11</p>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>© {new Date().getFullYear()} Foxrental.pl. Wypożyczalnia, transport i pomoc drogowa.</p>
        <a
          className="footer__credit"
          href="https://nocturagency.pl"
          target="_blank"
          rel="noreferrer"
        >
          Strona stworzona przez <strong>Noctura</strong>
        </a>
      </div>
    </footer>
  )
}
