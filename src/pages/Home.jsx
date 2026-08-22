import { Link } from 'react-router-dom'
import { useSeo } from '../lib/seo'
import HeroFilm from '../components/HeroFilm'
import Story from '../components/Story'
import Destinations from '../components/Destinations'
import Locations from '../components/Locations'
import Guestbook from '../components/Guestbook'
import Activities from '../components/Activities'
import Gallery from '../components/Gallery'
import Journal from '../components/Journal'
import Faq from '../components/Faq'
import Reserve from '../components/Reserve'

export default function Home() {
  useSeo({
    title: 'Destination India | An engaging way of bringing the unfamiliar world to life — Bespoke Luxury Journeys with Laxman Jhala',
    description:
      'For over forty years, Laxman Jhala has introduced travellers from the United Kingdom and around the world to an India few ever see. Bespoke, private journeys through palaces, villages and living traditions — curated personally, never packaged.',
  })

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      {/* ─── Hero Section ─── */}
      <section className="di-hero">
        <HeroFilm />

        <div className="di-hero__content">
          <div className="di-hero__left">
            <p className="di-hero__label">
              <span className="di-hero__label-line" />
              Bespoke Luxury Journeys Across India
            </p>
            <h1 className="di-hero__headline">
              <span className="di-hero__headline-line">
                An engaging way of bringing <em className="di-hero__scroll-word--gold">the unfamiliar world to life</em>
              </span>
            </h1>
            <div className="di-hero__rule" />
            <p className="di-hero__sub">
              Private, tailor-made journeys through India's palaces, villages
              and festivals — hosted personally by Laxman Jhala, forty years
              in the making.
            </p>
            <div className="di-hero__cta-row">
              <button
                type="button"
                className="di-btn di-btn--hero"
                onClick={() => scrollTo('enquire')}
              >
                Begin your India story →
              </button>
              <a
                href="#story"
                className="di-hero__link"
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo('story')
                }}
              >
                Discover the story ↓
              </a>
            </div>
          </div>

          <div className="di-hero__stats">
            <div className="di-hero__stat">
              <span className="di-hero__stat-num">40+</span>
              <span className="di-hero__stat-label">Years exploring India</span>
            </div>
            <div className="di-hero__stat-divider" />
            <div className="di-hero__stat">
              <span className="di-hero__stat-num">1,000s</span>
              <span className="di-hero__stat-label">Guests welcomed worldwide</span>
            </div>
            <div className="di-hero__stat-divider" />
            <div className="di-hero__stat">
              <span className="di-hero__stat-num">One</span>
              <span className="di-hero__stat-label">Host, from first call to farewell</span>
            </div>
          </div>
        </div>

        <button
          className="di-hero__scroll-btn"
          aria-label="Scroll down"
          onClick={() => scrollTo('promise')}
        >
          <div className="di-hero__scroll-dot" />
        </button>
      </section>

      {/* ─── Editorial ticker ─── */}
      <div className="di-ticker" aria-hidden="true">
        <div className="di-ticker__track">
          {[0, 1].flatMap((copy) =>
            [
              'Bespoke Journeys',
              '40+ Years of India',
              'Private Palace Stays',
              'Village Mornings',
              'Hosted in English & German',
              'See India That I Know',
            ].map((item) => (
              <span key={`${copy}-${item}`} className="di-ticker__item">
                {item}
              </span>
            ))
          )}
        </div>
      </div>

      {/* ─── Emotional Statement ─── */}
      <section className="di-section di-section--white" id="promise">
        <div className="di-container">
          <div className="max-w-4xl mx-auto text-center py-6 md:py-10">
            <div className="flex items-center justify-center gap-4 mb-10">
              <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#c5a47e] to-transparent" />
              <span className="font-mono text-[9.5px] tracking-[0.22em] uppercase text-[#c5a47e]">
                A Different Way to Travel
              </span>
              <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#c5a47e] to-transparent" />
            </div>
            <p className="font-display text-3xl md:text-5xl text-[#211a13] font-light leading-tight tracking-tight">
              You can visit India with a guidebook.
              <br />
              <em className="text-[#b85c38]">
                Or you can be introduced to it — by someone it knows by name.
              </em>
            </p>
            <p className="mt-10 text-lg text-[#5c554c] leading-relaxed font-light max-w-2xl mx-auto">
              Destination India does not sell tours. Every journey begins as a
              conversation with Laxman Jhala and becomes something no catalogue
              could hold: palaces where families still live, villages that
              remember his visits, tables where you are received as a friend.
            </p>
          </div>
        </div>
      </section>

      {/* ─── Page Sections ─── */}
      <Story />
      <Destinations />
      <Locations />
      <Guestbook />
      <Activities />
      <Gallery />
      <Journal />

      {/* ─── Stories teaser ─── */}
      <section className="di-section bg-[#131110]">
        <div className="di-container text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#c5a47e] to-transparent" />
            <span className="font-mono text-[9.5px] tracking-[0.22em] uppercase text-[#c5a47e]">Reading for the Journey</span>
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#c5a47e] to-transparent" />
          </div>
          <h2 className="text-4xl md:text-5xl font-display text-[#f5f2ed] font-light leading-tight tracking-tight mb-6">
            Stories &amp; Field Notes
          </h2>
          <p className="text-lg text-white/60 leading-relaxed font-light max-w-2xl mx-auto mb-10">
            Long reads on planning a bespoke journey, the seasons of India,
            palace stays, and the country beyond the Golden Triangle — written
            from forty years on its roads.
          </p>
          <Link
            to="/blogs"
            className="inline-flex items-center gap-3 px-10 py-4 border border-[#c5a47e]/50 text-[#c5a47e] font-medium text-[12px] tracking-[0.12em] uppercase rounded-full hover:bg-[#c5a47e] hover:text-[#131110] transition-all duration-500"
          >
            Read the stories
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </div>
      </section>

      <Faq />
      <Reserve />
    </>
  )
}
