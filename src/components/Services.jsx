const SERVICES = [
  {
    num: '01',
    title: 'Busy osobowe',
    text: 'Busy 8–9 osobowe na wyjazd, event, firmę albo rodzinę. Krótko i długoterminowo.',
    points: ['8–9 miejsc', 'Dobowo i dłużej', 'Bez zbędnych formalności'],
  },
  {
    num: '02',
    title: 'Dostawcze i osobowe',
    text: 'Vany, dostawczaki i samochody osobowe do pracy, przeprowadzki i codziennej jazdy.',
    points: ['Dostawcze', 'Osobowe', 'Elastyczny termin'],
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
            Od busa osobowego po autolawetę. Wynajem dobowy albo długoterminowy — oraz holowanie,
            gdy coś stanie na trasie.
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
