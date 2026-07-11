import palaceForest from '../assets/web/palace-through-forest.jpg'
import dhenkanalGate from '../assets/web/dhenkanal-gate.jpg'
import parikudGate from '../assets/web/parikud-gate.jpg'
import stonePalace from '../assets/web/stone-palace.jpg'
import heritageVeranda from '../assets/web/heritage-veranda.jpg'
import villageElder from '../assets/web/village-elder.jpg'

export default function Locations() {
  const places = [
    {
      name: 'A Palace in the Forest',
      region: 'Eastern India',
      note: 'Reached by a road the maps barely admit',
      desc: 'White ramparts appearing through the trees — a royal house most travellers will never hear of, let alone be welcomed into.',
      image: palaceForest,
      alt: 'A white hilltop palace glimpsed through forest in eastern India',
    },
    {
      name: 'The Painted Gateway',
      region: 'Odisha',
      note: 'Where lions still guard the door',
      desc: 'A century-old palace gate, its colours kept alive by the family within. Guests of Laxman walk through; everyone else photographs the wall.',
      image: dhenkanalGate,
      alt: 'The ornately painted gateway of a heritage palace in Odisha',
    },
    {
      name: 'The Raja\'s Threshold',
      region: 'Lake Chilika',
      note: 'An island kingdom\'s front door',
      desc: 'By the great lagoon, a crested gate remembers a kingdom of fishermen and princes. The stories are told best on the veranda inside.',
      image: parikudGate,
      alt: 'The crested entrance gate of the Raja of Parikud near Chilika Lake',
    },
    {
      name: 'The Stone House',
      region: 'Eastern India',
      note: 'Built to outlast its own era',
      desc: 'Laterite towers, shuttered windows, mango trees at the door — and inside, hosts whose family has kept this house for generations.',
      image: stonePalace,
      alt: 'A stately laterite stone palace framed by mango trees',
    },
    {
      name: 'The Long Veranda',
      region: 'Heritage Stays',
      note: 'Where afternoons go to slow down',
      desc: 'Cool red floors, deep arches, wind chimes and antique lamps. The kind of corridor you cross the world for, then never want to leave.',
      image: heritageVeranda,
      alt: 'A shaded heritage veranda with arches, terracotta pots and antique furniture',
    },
    {
      name: 'The Blue Doorway',
      region: 'Village India',
      note: 'Hospitality, undiluted',
      desc: 'Three generations at one turquoise threshold. No monument in India says more about the country than a family at its own front door.',
      image: villageElder,
      alt: 'A village elder and his family at the turquoise doorway of their home',
    },
  ]

  return (
    <section className="di-section di-section--white" id="hidden">
      <div className="di-container">
        <div className="di-section-header">
          <div>
            <span className="di-label di-label--stone">Hidden India</span>
            <h2 className="di-h2">
              Places that are not
              <br />
              in the guidebooks
            </h2>
          </div>
          <a href="#enquire" className="di-link-arrow">
            Ask Laxman about them →
          </a>
        </div>

        <div className="di-cities-grid">
          {places.map((place) => (
            <a
              key={place.name}
              className="di-city-card di-card-lift"
              href="#enquire"
            >
              <div className="di-city-card__img-wrap di-img-zoom">
                <img
                  src={place.image}
                  alt={place.alt}
                  className="di-city-card__img"
                  loading="lazy"
                />
              </div>
              <div className="di-city-card__body">
                <span className="di-city-card__meta">
                  {place.region}
                </span>
                <div className="di-city-card__name">{place.name}</div>
                <p className="di-city-card__desc">{place.desc}</p>
                <div className="di-city-card__footer">
                  <span className="di-badge di-badge--stone">
                    {place.note}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

        <p className="mt-14 text-center text-[#8a8a80] text-sm font-light max-w-2xl mx-auto leading-relaxed">
          We leave these places deliberately unnamed here. Part of what keeps
          them extraordinary is that they are shared personally, one guest at a
          time — never published, never crowded.
        </p>
      </div>
    </section>
  )
}
