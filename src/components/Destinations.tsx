import { useState, useEffect } from 'react'
import stonePalace from '../assets/web/stone-palace.jpg'
import villageAfternoon from '../assets/web/village-afternoon.jpg'
import folkDancers from '../assets/web/folk-dancers.jpg'
import morningFire from '../assets/web/morning-fire.jpg'

export default function Destinations() {
  const [activeChapter, setActiveChapter] = useState(null)

  useEffect(() => {
    if (activeChapter) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => { document.body.style.overflow = 'unset' }
  }, [activeChapter])

  const chapters = [
    {
      key: 'palaces',
      title: 'The Living Palaces',
      tag: 'CHAPTER I',
      region: 'Heritage India',
      badge: 'Stay as a guest, not a visitor',
      best: 'Oct – Mar',
      cities: 'Odisha · Rajasthan · Beyond the map',
      description:
        'Across India, palaces the guidebooks forgot are still home to the families who built them. Laxman has known many of these families for decades — and through him, their doors open to you.',
      image: stonePalace,
      essay: {
        headline: 'Where the Families Never Left',
        lead: 'India has palaces that receive ten thousand visitors a day. And then it has the others — the ones at the end of long village roads, where the family still lives upstairs and dinner is served beneath portraits of ancestors.',
        paragraphs: [
          'The palaces Laxman loves are not museums. They are homes. Some have stood for centuries at the edge of small kingdoms history has quietly forgotten; their courtyards still smell of woodsmoke and jasmine, and their verandas still catch the same evening light they always have.',
          'Over forty years of travelling, Laxman has been welcomed into many of these houses so often that arriving with him feels less like checking in and more like being brought home for the holidays. You are introduced. You are seated. You are told the stories that never make it into print.',
          'Days here are unhurried by design. Breakfast stretches into conversation. A walk through the estate becomes a history lesson told by the person whose family lived it. In the evening, the lamps are lit and the house gathers — and you are part of the gathering.',
          'These stays cannot be found on booking websites, because they are not really bookings at all. They are invitations, extended through a friendship four decades in the making.',
          'This is the first India Laxman shows his guests — not because it is grand, but because it is alive.'
        ]
      }
    },
    {
      key: 'villages',
      title: 'The Village Mornings',
      tag: 'CHAPTER II',
      region: 'Rural India',
      badge: 'The India tourists never discover',
      best: 'Oct – Mar',
      description:
        'Beyond the cities lies the India that Laxman knows best — villages where he is greeted by name, and where a morning can hold more of the country than a week of monuments.',
      image: villageAfternoon,
      essay: {
        headline: 'The Country Behind the Postcards',
        lead: 'Most travellers see India through a car window, moving between famous stones. Laxman stops the car.',
        paragraphs: [
          'A village morning in India begins before the light does — with the sound of a fire being coaxed awake, of brass pots being filled, of the day arranging itself. To sit quietly inside that hour, welcomed and unremarked upon, is one of the rarest experiences travel can offer.',
          'Laxman has spent forty years earning that welcome. In the villages he brings his guests to, he is not a tour operator arriving with strangers; he is a familiar face returning with friends. The difference is everything.',
          'You will drink tea on a doorstep painted the blue of a kingfisher. You will watch craft passed from hand to hand across generations. You will be asked where you are from, and how your family is, and whether you will eat — because in village India, that question is never rhetorical.',
          'Nothing here is staged, because nothing needs to be. The village is not performing for you. It is simply continuing — and, for a morning, letting you belong to it.',
          'Guests often say this was the day they understood India. Laxman suspects it is the day India understood them.'
        ]
      }
    },
    {
      key: 'traditions',
      title: 'The Living Traditions',
      tag: 'CHAPTER III',
      region: 'Festive India',
      badge: 'Music, festivals & craft',
      best: 'Year Round',
      description:
        'Folk musicians whose songs are older than the villages they play in. Festivals that transform a lane into a procession. India\'s traditions are not exhibits — they are appointments Laxman knows how to keep.',
      image: folkDancers,
      essay: {
        headline: 'Songs Older Than the Map',
        lead: 'There is a moment, when the drums begin and the dancers\' anklets answer, when you realise no stage in the world could hold what a village square holds on a festival night.',
        paragraphs: [
          'India\'s calendar is a lattice of festivals — harvest and homecoming, gods and seasons — and each region keeps its own. Knowing where to be, and when, and who to stand beside: that is knowledge no guidebook can print, because it changes with the moon.',
          'Laxman carries that calendar in his head the way other people carry birthdays. A journey with him has a way of arriving in the right courtyard on the right evening, when the musicians have come and the whole village is out beneath the lights.',
          'You will meet dancers in costumes sewn by their grandmothers, drummers who learned their rhythms before they learned to write, painters and weavers whose workshops smell of pigment and patience.',
          'These encounters are personal ones. You are not watching from a rope line; you are seated among neighbours, sharing sweets, asked to join in — and, more often than anyone expects, joining.',
          'Long after the photographs, it is the sound that stays: the songs of an India that has never stopped singing.'
        ]
      }
    },
    {
      key: 'table',
      title: 'The Shared Table',
      tag: 'CHAPTER IV',
      region: 'Home & Hearth',
      badge: 'Family kitchens & firelight',
      best: 'Year Round',
      description:
        'The truest room in any Indian home is the kitchen. Journeys with Laxman end, again and again, at a family table — because that is where India says what it means.',
      image: morningFire,
      essay: {
        headline: 'India Is Served at Home',
        lead: 'You can eat magnificently in India\'s restaurants. But you have not tasted the country until someone\'s mother has decided you were too thin.',
        paragraphs: [
          'Indian hospitality is not a service standard; it is closer to a article of faith. A guest at the table is an honour to the household — and the household rises to it with everything the kitchen holds.',
          'Over four decades, Laxman and his family have welcomed thousands of travellers to tables across India: their own, and those of friends in villages, towns and old palace kitchens. Guests knead dough, grind spices, burn a first chapati and are applauded for the second.',
          'The recipes are heirlooms. The techniques are muscle memory. The measurements are, famously, nowhere written down — which is why the only way to learn them is to stand in the kitchen where they live.',
          'The meal that follows is long, loud and unforgettable. Courses arrive because someone insists. Stories arrive the same way. By the time tea is poured, the word "guest" no longer quite describes you.',
          'Every Destination India journey keeps room for these evenings. They are, in the end, what people write to us about years later.'
        ]
      }
    },
  ]

  const featured = chapters[0]
  const secondary = chapters.slice(1)

  return (
    <>
      <section className="di-section di-section--off" id="chapters">
        <div className="di-container">
          <div className="di-section-header">
            <div>
              <span className="di-label di-label--gold">The Chapters</span>
              <h2 className="di-h2">
                Which India will
                <br />
                you meet first?
              </h2>
            </div>
            <button
              onClick={() => setActiveChapter(chapters[0])}
              className="di-link-arrow"
              style={{ background: 'none', border: 'none', cursor: 'pointer' }}
            >
              Read the chapters →
            </button>
          </div>

          <div className="di-dest-grid">
            {/* Featured large card */}
            <div
              className="di-dest-card di-dest-card--featured di-img-zoom"
              onClick={() => setActiveChapter(featured)}
              role="button"
              tabIndex={0}
              style={{ cursor: 'pointer' }}
            >
              <img
                src={featured.image}
                alt="A centuries-old stone palace in Odisha, still home to the family who built it"
                className="di-dest-card__img"
                loading="lazy"
              />
              <div className="di-dest-card__overlay" />
              <span className="di-dest-card__badge">{featured.badge}</span>
              <div className="di-dest-card__content">
                <span className="di-dest-card__region">{featured.region}</span>
                <div className="di-dest-card__title">{featured.title}</div>
                <p className="di-dest-card__desc">{featured.description}</p>
                <div className="di-dest-card__tags">
                  <span className="di-tag di-tag--amber">
                    Best: {featured.best}
                  </span>
                  <span className="di-tag di-tag--muted">{featured.cities}</span>
                </div>
              </div>
            </div>

            {/* Right column: smaller cards */}
            <div className="di-dest-col">
              {secondary.map((ch) => (
                <div
                  key={ch.key}
                  className="di-dest-card di-dest-card--small di-img-zoom"
                  onClick={() => setActiveChapter(ch)}
                  role="button"
                  tabIndex={0}
                  style={{ cursor: 'pointer' }}
                >
                  <img
                    src={ch.image}
                    alt={ch.title}
                    className="di-dest-card__img"
                    loading="lazy"
                  />
                  <div className="di-dest-card__overlay di-dest-card__overlay--light" />
                  <span className="di-dest-card__badge">{ch.badge}</span>
                  <div className="di-dest-card__content">
                    <span className="di-dest-card__region">{ch.region}</span>
                    <div className="di-dest-card__title di-dest-card__title--sm">
                      {ch.title}
                    </div>
                    <span className="di-tag di-tag--amber">
                      Best: {ch.best}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Chapter Essay Modal ─── */}
      {activeChapter && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-8 bg-black/80 backdrop-blur-xl"
          onClick={() => setActiveChapter(null)}
        >
          <div
            className="w-full max-w-5xl max-h-[92vh] flex flex-col overflow-hidden rounded-3xl shadow-[0_20px_80px_rgba(0,0,0,0.5)] animate-[fadeUp_0.5s_cubic-bezier(0.25,0.46,0.45,0.94)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Hero image header */}
            <div className="relative h-[260px] md:h-[320px] flex-shrink-0 overflow-hidden">
              <img
                src={activeChapter.image}
                alt={activeChapter.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#131110] via-[#131110]/50 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 z-10">
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-[#c5a47e]">
                    {activeChapter.tag}
                  </span>
                  <div className="w-10 h-px bg-[#c5a47e]/40" />
                  <span className="font-mono text-[9px] tracking-[0.18em] uppercase text-white/40">
                    {activeChapter.region}
                  </span>
                </div>
                <h2 className="font-display text-4xl md:text-5xl text-white font-light tracking-tight">
                  {activeChapter.title}
                </h2>
              </div>
              {/* Close button */}
              <button
                onClick={() => setActiveChapter(null)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full bg-black/30 backdrop-blur-md border border-white/10 flex items-center justify-center hover:bg-black/50 transition-all duration-300 z-20"
                aria-label="Close chapter"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Scrollable essay content */}
            <div className="flex-1 overflow-y-auto bg-[#f5f2ed]">
              <div className="p-8 md:p-14 max-w-3xl mx-auto">
                <h3 className="font-display text-3xl md:text-4xl text-[#211a13] font-light leading-tight mb-4 tracking-tight">
                  {activeChapter.essay.headline}
                </h3>

                <div className="w-14 h-px bg-gradient-to-r from-[#c5a47e] to-transparent my-8" />

                <p className="text-xl md:text-2xl font-display text-[#211a13] leading-relaxed mb-10 italic font-light">
                  {activeChapter.essay.lead}
                </p>

                <div className="space-y-6">
                  {activeChapter.essay.paragraphs.map((para, idx) => (
                    <p
                      key={idx}
                      className="text-[16px] text-[#5c554c] leading-[1.85] font-light"
                    >
                      {idx === 0 && (
                        <span className="float-left text-5xl text-[#c5a47e] font-display pr-3 pt-1 leading-none font-light">
                          {para.charAt(0)}
                        </span>
                      )}
                      {idx === 0 ? para.substring(1) : para}
                    </p>
                  ))}
                </div>

                <div className="mt-12 pt-8 border-t border-[#c5a47e]/15">
                  <div className="flex flex-wrap items-center gap-4">
                    <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#c5a47e]">
                      Best time
                    </span>
                    <span className="px-4 py-1.5 rounded-full border border-[#c5a47e]/25 text-[12px] font-normal text-[#b85c38] bg-white/60">
                      {activeChapter.best}
                    </span>
                    {activeChapter.cities && (
                      <>
                        <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#c5a47e] ml-4">
                          Where
                        </span>
                        <span className="px-4 py-1.5 rounded-full border border-[#c5a47e]/25 text-[12px] font-normal text-[#211a13] bg-white/60">
                          {activeChapter.cities}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <div className="mt-10 flex flex-col sm:flex-row gap-4 items-start">
                  <button
                    onClick={() => {
                      setActiveChapter(null)
                      setTimeout(() => {
                        document.getElementById('enquire')?.scrollIntoView({ behavior: 'smooth' })
                      }, 400)
                    }}
                    className="inline-flex items-center gap-3 px-8 py-4 bg-[#c5a47e] text-[#131110] font-medium text-[12px] tracking-[0.08em] uppercase rounded-full hover:bg-[#d4b896] transition-all duration-400 shadow-md hover:shadow-[0_8px_32px_rgba(197,164,126,0.3)]"
                  >
                    Begin this chapter
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </button>
                  <button
                    onClick={() => setActiveChapter(null)}
                    className="font-mono text-[9.5px] tracking-[0.2em] uppercase text-[#c5a47e] hover:text-[#211a13] transition-colors duration-300 py-4"
                  >
                    ← Back to the chapters
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
