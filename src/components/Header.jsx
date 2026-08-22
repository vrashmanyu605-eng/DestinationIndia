import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const NAV_LINKS = [
  { to: '/#story', label: 'Laxman' },
  { to: '/#chapters', label: 'Journeys' },
  { to: '/#hidden', label: 'Hidden India' },
  { to: '/blogs', label: 'Stories' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const onHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock scroll while the menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : 'unset'
    return () => { document.body.style.overflow = 'unset' }
  }, [menuOpen])

  // Transparent only while resting on the home hero
  const solid = scrolled || !onHome || menuOpen

  return (
    <>
      <header className={`di-header ${solid ? 'di-header--solid' : ''} ${menuOpen ? 'di-header--menu-open' : ''}`}>
        <Link
          className="di-header__logo"
          to="/"
          onClick={() => {
            setMenuOpen(false)
            if (onHome) window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        >
          Destination <span>India</span>
        </Link>

        <nav className="di-header__nav" aria-label="Main navigation">
          {NAV_LINKS.map((l) => (
            <Link key={l.to} to={l.to}>{l.label}</Link>
          ))}
          <Link to="/#enquire" className="di-btn di-btn--cta">
            Begin Your Journey →
          </Link>
          <button
            type="button"
            className={`di-burger ${menuOpen ? 'is-open' : ''}`}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </nav>
      </header>

      {/* ─── Full-screen mobile menu ─── */}
      <div className={`di-menu ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        <nav className="di-menu__nav" aria-label="Mobile navigation">
          {NAV_LINKS.map((l, i) => (
            <Link
              key={l.to}
              to={l.to}
              className="di-menu__link"
              style={{ transitionDelay: menuOpen ? `${120 + i * 70}ms` : '0ms' }}
              onClick={() => setMenuOpen(false)}
            >
              <span className="di-menu__num">0{i + 1}</span>
              {l.label}
            </Link>
          ))}
          <Link
            to="/#enquire"
            className="di-menu__link di-menu__link--cta"
            style={{ transitionDelay: menuOpen ? `${120 + NAV_LINKS.length * 70}ms` : '0ms' }}
            onClick={() => setMenuOpen(false)}
          >
            Begin Your Journey →
          </Link>
        </nav>
        <p className="di-menu__foot">
          An engaging way of bringing the unfamiliar world to life · English · Deutsch · हिन्दी
        </p>
      </div>
    </>
  )
}
