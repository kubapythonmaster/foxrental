import { useState } from 'react'

const ITEMS = [
  {
    q: 'Jakie pojazdy można wynająć?',
    a: 'Busy osobowe 8–9 miejsc, samochody dostawcze i osobowe, autolawety, lawety oraz przyczepy. Dobór ustalimy przy telefonie.',
  },
  {
    q: 'Czy wynajem jest tylko dobowy, czy też długoterminowy?',
    a: 'Oba warianty. Doba, kilka dni, tydzień albo dłużej — warunki dopasujemy do Twojego planu.',
  },
  {
    q: 'Czy zajmujecie się pomocą drogową i holowaniem?',
    a: 'Tak. Pomoc drogowa, holowanie i autolaweta. Stoisz na drodze — dzwoń, ustalamy dojazd i kwotę.',
  },
  {
    q: 'Gdzie dojeżdżacie?',
    a: 'Pracujemy przy trasach A2, S3, S5 i S11 oraz w okolicy. Dalej też da się ustalić — mówimy to przy zgłoszeniu.',
  },
  {
    q: 'Ile kosztuje wynajem lub holowanie?',
    a: 'Zależy od pojazdu, terminu i dystansu. Nie trzymamy sztywnego cennika online — po telefonie podajemy konkretną kwotę.',
  },
  {
    q: 'Jak zarezerwować auto lub lawetę?',
    a: 'Najszybciej zadzwonić: 667 727 863. Jarosław Lisek — powiedz czego potrzebujesz, na pewno się dogadamy.',
  },
]

export default function Faq() {
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" className="section faq pattern-dots pattern-dots--tr">
      <div className="container faq__grid">
        <div className="faq__intro reveal">
          <p className="eyebrow">Pytania</p>
          <h2 className="section-title">Zanim zadzwonisz</h2>
          <p className="section-lead">
            Najczęstsze pytania o wynajem, autolawetę i pomoc drogową. Resztę ustalimy przy numerze
            667 727 863.
          </p>
          <a className="btn btn-primary faq__cta" href="tel:+48667727863">
            Zadzwoń: 667 727 863
          </a>
        </div>

        <div className="faq__list reveal reveal-delay-1">
          {ITEMS.map((item, index) => {
            const isOpen = open === index
            return (
              <article key={item.q} className={`faq__item ${isOpen ? 'is-open' : ''}`}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : index)}
                >
                  <span>{item.q}</span>
                  <em aria-hidden="true">{isOpen ? '−' : '+'}</em>
                </button>
                {isOpen && (
                  <div className="faq__answer">
                    <p>{item.a}</p>
                  </div>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
