import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import Features from './components/Features'
import MidCta from './components/MidCta'
import Fleet from './components/Fleet'
import Transport from './components/Transport'
import Faq from './components/Faq'
import Contact from './components/Contact'
import Footer from './components/Footer'
import useReveal from './hooks/useReveal'
import './App.css'

const PHONE = '667 727 863'
const PHONE_HREF = 'tel:+48667727863'
const ADDRESS = 'ul. Stefana Wittmanna 35, Lwówek'
const ADDRESS_HREF =
  'https://maps.google.com/?q=ul.+Stefana+Wittmanna+35,+Lw%C3%B3wek'

export default function App() {
  useReveal()

  return (
    <>
      <a className="skip-link" href="#main">
        Przejdź do treści
      </a>
      <Header phone={PHONE} phoneHref={PHONE_HREF} />
      <main id="main">
        <Hero phone={PHONE} phoneHref={PHONE_HREF} />
        <div className="scroll-down">
          <a href="#uslugi" className="scroll-hint" aria-label="Przewiń niżej">
            <span />
          </a>
        </div>
        <Services />
        <Features />
        <Fleet />
        <Transport phoneHref={PHONE_HREF} />
        <MidCta phone={PHONE} phoneHref={PHONE_HREF} />
        <Faq />
        <Contact
          phone={PHONE}
          phoneHref={PHONE_HREF}
          address={ADDRESS}
          addressHref={ADDRESS_HREF}
        />
      </main>
      <Footer
        phone={PHONE}
        phoneHref={PHONE_HREF}
        address={ADDRESS}
        addressHref={ADDRESS_HREF}
      />
    </>
  )
}
