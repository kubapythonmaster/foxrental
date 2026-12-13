const SERVICES = [
  {
    num: '01',
    title: 'Dostawcze',
    text: 'Busy i vany dostawcze — Crafter, Sprinter, Kangoo. Praca, przeprowadzka, trasa.',
    points: ['Busy i vany', 'Dobowo i dłużej', 'Bez zbędnych formalności'],
  },
  {
    num: '02',
    title: 'Osobowe',
    text: 'Samochody osobowe do codziennej jazdy, pracy i wyjazdów. Osobna flota od dostawczych.',
    points: ['Focus, Škody i inne', 'Od 69 zł / doba', 'Elastyczny termin'],
  },
  {
    num: '03',
    title: 'Autolawety i lawety',
    text: 'Wynajem autolawet oraz platform. Transport pojazdów wtedy, kiedy potrzebujesz.',
    points: ['Autolawety', 'Lawety', 'Transport aut'],
  },
  {
    num: '04',
    title: 'Transport',
    text: 'Transport aut, maszyn i ładunków. Przeprowadzki i zestawy pod zlecenie.',
    points: ['Pojazdy', 'Maszyny', 'Przeprowadzki'],
  },
  {
    num: '05',
    title: 'Pomoc drogowa',
    text: 'Stoisz na drodze? Jedziemy. A2, S3, S5, S11 i okolice.',
  },
  {
    num: '06',
    title: 'Holowanie',
    text: 'Holowanie osobówek, busów i dostawczych. Kwotę ustalamy przy telefonie.',
  },
]

export default function Services() {
  return (
    <section id="uslugi" className="section services pattern-dots pattern-dots--tr">
      <div className="container">
        <div className="services__intro reveal">
          <p className="eyebrow">Oferta</p>
          <h2 className="section-title">Wynajem i pomoc na drodze</h2>
          <p className="section-lead">
            Dostawcze osobno, osobowe osobno — potem laweta, transport i pomoc na trasie.
          </p>
        </div>

        <div className="services__grid reveal reveal-delay-1">
          {SERVICES.map((item) => (
            <article key={item.num} className="service-card">
              <span>{item.num}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              {item.points && (
                <ul>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
