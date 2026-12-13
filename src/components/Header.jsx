import { useEffect, useState } from 'react'
import { asset } from '../asset'

const LINKS = [
  { href: '#uslugi', label: 'Usługi' },
  { href: '#dlaczego', label: 'Dlaczego my' },
  { href: '#flota', label: 'Flota' },
  { href: '#faq', label: 'FAQ' },
  { href: '#kontakt', label: 'Kontakt' },
]

export default function Header({ phoneHref }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className={`nav ${scrolled || open ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="container nav__inner">
        <a href="#top" className="nav__brand" onClick={() => setOpen(false)}>
          <span className="nav__logo-wrap">
            <img src={asset('images/logo-full.png')} alt="Foxrental" className="nav__logo" />
          </span>
        </a>

        <nav className="nav__links" aria-label="Główne">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <a className="btn btn-primary nav__cta" href={phoneHref}>
            Zadzwoń
          </a>
          <button
            className="nav__burger"
            type="button"
            aria-expanded={open}
            aria-controls="nav-drawer"
            aria-label={open ? 'Zamknij menu' : 'Otwórz menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div id="nav-drawer" className={`nav__drawer ${open ? 'is-open' : ''}`}>
        {LINKS.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
        <a className="btn btn-primary" href={phoneHref} onClick={() => setOpen(false)}>
          Zadzwoń
        </a>
      </div>
    </header>
  )
}
