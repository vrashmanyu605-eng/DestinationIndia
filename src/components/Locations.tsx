import palaceForest from '../assets/web/palace-through-forest.jpg'
import dhenkanalGate from '../assets/web/dhenkanal-gate.jpg'
import parikudGate from '../assets/web/parikud-gate.jpg'
import ashramCourtyard from '../assets/web/ashram-courtyard.jpg'
import heritageVeranda from '../assets/web/heritage-veranda.jpg'
import villageElder from '../assets/web/village-elder.jpg'
import ladakhDancers from '../assets/web/ladakh-monastery-dancers.jpg'

export default function Locations() {
  const places = [
    {
      name: 'The Garden Beyond the Gate',
      region: 'Kashmir',
      note: 'Reached by a road the maps barely admit',
      desc: 'A pavilion glimpsed through willow trees and fields of tulips — a quiet corner most travellers rush past on their way to somewhere louder.',
      image: palaceForest,
      alt: 'A garden pavilion glimpsed through willow trees and tulip fields in Kashmir',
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
      name: 'The Ashram Courtyard',
      region: 'Rishikesh',
      note: 'Where chanting begins before dawn',
      desc: 'A courtyard heavy with incense and memory, where young students in saffron gather to sing verses older than the buildings around them.',
      image: ashramCourtyard,
      alt: 'Young students in saffron robes gathered in a heritage ashram courtyard',
    },
    {
      name: 'The Monastery Terrace',
      region: 'Ladakh',
      note: 'Where the horns call the valley to prayer',
      desc: 'A stone rooftop above a Himalayan valley, monks sounding the long horns at dusk. Few guidebooks send travellers here; Laxman always does.',
      image: heritageVeranda,
      alt: 'Monks sounding ceremonial horns from a monastery rooftop above a Himalayan valley in Ladakh',
    },
    {
      name: 'A Face Along the Road',
      region: 'Village India',
      note: 'Hospitality, undiluted',
      desc: 'An elder met in passing, turban tied just so. No monument in India says more about the country than a face like this one.',
      image: villageElder,
      alt: 'A turbaned village elder, met along the road',
    },
    {
      name: 'The High Frontier',
      region: 'Ladakh',
      note: 'Where the road runs out of oxygen',
      desc: 'Masked dancers before a golden monastery, prayer flags and silence at altitudes few itineraries dare to reach — a different India entirely, and one Laxman knows well.',
      image: ladakhDancers,
      alt: 'Masked dancers performing before a golden monastery high in the Ladakh mountains',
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
