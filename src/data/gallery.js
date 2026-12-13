import { asset } from '../asset'

/** Tylko auta / maszyny na lawecie i zestawy transportowe */
export const TRANSPORT_PHOTOS = [
  {
    src: asset('images/transport/transport-02.jpg'),
    alt: 'Samochód na autolawecie Foxrental',
    caption: 'Transport auta',
  },
  {
    src: asset('images/transport/transport-07.jpg'),
    alt: 'SUV na lawecie Foxrental',
    caption: 'Transport SUV',
  },
  {
    src: asset('images/transport/transport-08.jpg'),
    alt: 'Audi na lawecie Foxrental',
    caption: 'Holowanie i transport',
  },
  {
    src: asset('images/transport/transport-19.jpg'),
    alt: 'Kombi na lawecie Foxrental',
    caption: 'Transport osobowych',
  },
  {
    src: asset('images/transport/transport-18.jpg'),
    alt: 'Autolaweta z autem na platformie',
    caption: 'Autolaweta',
  },
  {
    src: asset('images/transport/transport-12.jpg'),
    alt: 'Van na lawecie Foxrental',
    caption: 'Transport dostawczych',
  },
  {
    src: asset('images/transport/transport-03.jpg'),
    alt: 'Transport minikoparki na lawecie',
    caption: 'Transport maszyn',
  },
  {
    src: asset('images/transport/transport-11.jpg'),
    alt: 'Transport ładunku specjalnego',
    caption: 'Ładunki specjalne',
  },
  {
    src: asset('images/transport/transport-16.jpg'),
    alt: 'Zestaw transportowy Foxrental',
    caption: 'Zestawy transportowe',
  },
  {
    src: asset('images/transport/transport-17.jpg'),
    alt: 'Transport dwóch pojazdów',
    caption: 'Transport floty',
  },
  {
    src: asset('images/transport/transport-01.jpg'),
    alt: 'Autolaweta Foxrental',
    caption: 'Autolaweta',
  },
  {
    src: asset('images/transport/transport-13.jpg'),
    alt: 'Autolaweta Foxrental w trasie',
    caption: 'Transport PL–DE',
  },
  {
    src: asset('images/autolaweta-berlingo.jpg'),
    alt: 'Autolaweta z Berlingo',
    caption: 'Holowanie',
  },
  {
    src: asset('images/autolaweta-sunset.jpg'),
    alt: 'Autolaweta o zachodzie słońca',
    caption: 'Autolaweta',
  },
  {
    src: asset('images/hero/hero-laweta.jpg'),
    alt: 'Autolaweta Foxrental',
    caption: 'Laweta',
  },
]

/** Tylko busy / dostawcze — bez osobowych i lawet */
export const DOSTAWCZE_PHOTOS = [
  {
    src: asset('images/transport/transport-04.jpg'),
    alt: 'Bus dostawczy Volkswagen Crafter Foxrental',
    caption: 'Crafter dostawczy',
  },
  {
    src: asset('images/transport/transport-09.jpg'),
    alt: 'Busy dostawcze Foxrental — czerwony i szary Crafter',
    caption: 'Crafter dostawcze',
  },
  {
    src: asset('images/vans-sunset.jpg'),
    alt: 'Busy dostawcze Foxrental o zachodzie słońca',
    caption: 'Dostawcze',
  },
  {
    src: asset('images/hero/hero-vans.jpg'),
    alt: 'Rząd busów dostawczych Foxrental',
    caption: 'Flota dostawcza',
  },
  {
    src: asset('images/bus-blue.jpg'),
    alt: 'Bus dostawczy / 8–9 miejsc Foxrental',
    caption: 'Bus dostawczy',
  },
  {
    src: asset('images/hero/hero-bus.jpg'),
    alt: 'Bus Foxrental',
    caption: 'Bus',
  },
  {
    src: asset('images/kangoo-branded.jpg'),
    alt: 'Renault Kangoo Foxrental',
    caption: 'Kangoo',
  },
  {
    src: asset('images/kangoo-sunset.jpg'),
    alt: 'Renault Kangoo o zachodzie słońca',
    caption: 'Kangoo',
  },
  {
    src: asset('images/hero/hero-kangoo.jpg'),
    alt: 'Renault Kangoo na wynajem',
    caption: 'Kangoo dostawczy',
  },
]

/** Tylko samochody osobowe — bez dostawczych i lawet */
export const CAR_PHOTOS = [
  {
    src: asset('images/transport/transport-06.jpg'),
    alt: 'Samochody osobowe Foxrental',
    caption: 'Osobowe od 69 zł / doba',
  },
  {
    src: asset('images/transport/transport-10.jpg'),
    alt: 'Škoda Roomster Foxrental',
    caption: 'Škoda Roomster',
  },
  {
    src: asset('images/transport/transport-15.jpg'),
    alt: 'Škoda Fabia Foxrental',
    caption: 'Škoda Fabia',
  },
  {
    src: asset('images/focus-branded.jpg'),
    alt: 'Ford Focus Foxrental',
    caption: 'Ford Focus',
  },
  {
    src: asset('images/focus-winter.jpg'),
    alt: 'Ford Focus zimą',
    caption: 'Ford Focus',
  },
  {
    src: asset('images/hero/hero-focus.jpg'),
    alt: 'Ford Focus na wynajem',
    caption: 'Focus',
  },
  {
    src: asset('images/hero/hero-cars.jpg'),
    alt: 'Samochody osobowe Foxrental',
    caption: 'Osobowe',
  },
  {
    src: asset('images/cars-grass.jpg'),
    alt: 'Flota osobowa Foxrental',
    caption: 'Flota osobowa',
  },
]

/** @deprecated alias — używaj DOSTAWCZE_PHOTOS */
export const BUS_PHOTOS = DOSTAWCZE_PHOTOS
