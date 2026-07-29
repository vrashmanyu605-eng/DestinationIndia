import homeGathering from '../assets/web/home-gathering.jpg'
import verandaReading from '../assets/web/veranda-reading.jpg'
import duskGathering from '../assets/web/dusk-rooftop-gathering.jpg'
import villageMother from '../assets/web/village-mother.jpg'
import cookingDemo from '../assets/web/village-cooking-demo.jpg'
import laxmanWithGuests from '../assets/web/laxman-with-guests-ladakh.jpg'
import laxmanLadakhPass from '../assets/web/laxman-ladakh-pass.jpg'

export default function Story() {
  return (
    <section className="di-section bg-[#f5f2ed]" id="story">
      <div className="di-container flex flex-col gap-24">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-4">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#c5a47e] to-transparent"></div>
            <span className="font-mono text-[9.5px] tracking-[0.22em] uppercase text-[#c5a47e]">The Man Behind the Journeys</span>
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#c5a47e] to-transparent"></div>
          </div>
          <h2 className="text-5xl md:text-6xl font-display text-[#211a13] font-light leading-tight tracking-tight">
            Forty Years of <br /><span className="italic text-[#b85c38]">Listening to India</span>
          </h2>
        </div>

        {/* Section 1: His story */}
        <div className="flex flex-col md:flex-row items-center gap-16 md:gap-24">
          <div className="flex-1 space-y-6 text-lg text-[#3d372f] leading-relaxed font-light">
            <p className="text-xl leading-relaxed">
              <span className="float-left text-7xl text-[#c5a47e] font-display pr-4 pt-2 leading-[0.7] font-light">L</span>
              axman Jhala did not set out to build a travel company.
            </p>
            <p>He set out, more than forty years ago, to see his own country — and never quite stopped.</p>
            <p>The roads led him to palaces where the last of the old families still keep the lamps lit. To villages where he was offered tea by strangers who became lifelong friends. To festivals, kitchens, courtyards and conversations that no itinerary has ever contained.</p>
            <p>Somewhere along those years, travellers began to ask if they could come with him. Many came from Britain; many others from Germany, Austria and Switzerland — and Laxman, ever the host, learned their language. He speaks fluent German, and has spent decades presenting India to German-speaking guests in their own tongue.</p>
            <p className="italic font-display text-2xl text-[#211a13] pt-4 border-l-2 border-[#c5a47e] pl-6 my-6 font-light">
              "I do not show people India. I introduce them — the way you introduce old friends."
            </p>
            <p>Destination India is simply that invitation, made formal: the India he knows, offered personally to guests from Britain and around the world.</p>
            <p className="font-medium text-[#c5a47e] text-[11px] tracking-[0.18em] uppercase mt-8">One man's lifetime of India. Curated for yours.</p>
          </div>
          <div className="flex-1 w-full flex flex-col justify-center gap-8 relative">
            <div className="w-[85%] h-[320px] rounded-2xl overflow-hidden shadow-2xl shadow-black/10 group self-start relative z-10">
              <img src={laxmanWithGuests} alt="Laxman with guests on a fort overlook above Leh, the Himalayas behind them" className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105" loading="lazy" />
            </div>
            <div className="w-[75%] h-[260px] rounded-2xl overflow-hidden shadow-xl group self-end -mt-24 relative z-20 border-4 border-[#f5f2ed]">
              <img src={cookingDemo} alt="Guests learning family recipes alongside local chefs at an open-air cooking demonstration" className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105" loading="lazy" />
            </div>
            <div className="absolute top-1/2 left-1/2 w-64 h-64 border border-[#c5a47e]/20 rounded-full -translate-x-1/2 -translate-y-1/2 z-0"></div>
          </div>
        </div>

        {/* Section 2: What luxury means */}
        <div className="flex flex-col md:flex-row-reverse items-center gap-16 md:gap-24">
          <div className="flex-1 space-y-6 text-lg text-[#3d372f] leading-relaxed font-light">
            <div className="w-10 h-px bg-[#b85c38] mb-6"></div>
            <p className="font-mono text-[9.5px] tracking-[0.22em] uppercase text-[#b85c38]">A Different Definition</p>
            <h3 className="text-4xl text-[#211a13] font-light font-display mb-6 tracking-tight">What Luxury Means Here</h3>
            <p>Luxury is often mistaken for marble and thread counts. Laxman learned a quieter definition.</p>
            <p>It is being expected. Arriving in a village, a palace, a family home — and finding that someone has been looking forward to you.</p>
            <p>It is time that is never hurried, doors that open because of friendship rather than tickets, and days shaped around your curiosity instead of a schedule.</p>
            <p>The finest journeys are not defined by what is included.</p>
            <p className="italic font-display text-2xl text-[#211a13] mt-4 font-light">They are defined by how deeply you are welcomed.</p>
            <p className="text-[11px] font-medium tracking-[0.18em] text-[#8a8a80] uppercase mt-8">This belief shapes every journey we curate.</p>
          </div>
          <div className="flex-1 w-full flex flex-col justify-center gap-6 relative">
            <div className="w-full h-[320px] rounded-2xl overflow-hidden shadow-2xl group relative z-10">
              <img src={verandaReading} alt="A guest reading in the morning light on the veranda of a heritage palace stay" className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105" loading="lazy" />
            </div>
            <div className="grid grid-cols-2 gap-6 w-[90%] self-end -mt-16 relative z-20">
              <div className="h-[220px] rounded-2xl overflow-hidden shadow-xl group border-4 border-[#f5f2ed]">
                <img src={duskGathering} alt="An open-air rooftop gathering at dusk, the evening meal taking shape" className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105" loading="lazy" />
              </div>
              <div className="h-[220px] rounded-2xl overflow-hidden shadow-xl group border-4 border-[#f5f2ed]">
                <img src={villageMother} alt="A warm encounter with a village family in rural India" className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105" loading="lazy" />
              </div>
            </div>
          </div>
        </div>

        {/* Legacy row */}
        <div className="w-full py-14 md:py-18 border-y border-[#c5a47e]/15 my-8 bg-white/40 rounded-3xl backdrop-blur-sm shadow-sm">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-center divide-x-0 md:divide-x divide-[#c5a47e]/15">
            <div className="flex flex-col items-center px-4">
              <span className="font-display text-4xl md:text-5xl text-[#211a13] mb-3 font-light tracking-tight">40+</span>
              <span className="font-mono text-[8.5px] md:text-[9.5px] tracking-[0.18em] uppercase text-[#c5a47e] max-w-[160px]">Years travelling India</span>
            </div>
            <div className="flex flex-col items-center px-4">
              <span className="font-display text-4xl md:text-5xl text-[#211a13] mb-3 font-light tracking-tight">1,000s</span>
              <span className="font-mono text-[8.5px] md:text-[9.5px] tracking-[0.18em] uppercase text-[#c5a47e] max-w-[160px]">Guests hosted from around the world</span>
            </div>
            <div className="flex flex-col items-center px-4">
              <span className="font-display text-4xl md:text-5xl text-[#211a13] mb-3 font-light tracking-tight">100%</span>
              <span className="font-mono text-[8.5px] md:text-[9.5px] tracking-[0.18em] uppercase text-[#c5a47e] max-w-[160px]">Journeys curated personally</span>
            </div>
            <div className="flex flex-col items-center px-4">
              <span className="font-display text-4xl md:text-5xl text-[#211a13] mb-3 font-light tracking-tight">0</span>
              <span className="font-mono text-[8.5px] md:text-[9.5px] tracking-[0.18em] uppercase text-[#c5a47e] max-w-[160px]">Off-the-shelf packages, ever</span>
            </div>
          </div>
        </div>

        {/* The promise */}
        <div className="flex flex-col lg:flex-row items-stretch bg-[#131110] rounded-3xl text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#c5a47e]/8 via-transparent to-transparent opacity-80 rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>

          <div className="flex-1 p-12 md:p-20 space-y-8 text-lg text-white/70 leading-relaxed relative z-10 flex flex-col justify-center font-light">
            <div>
              <div className="w-12 h-px bg-gradient-to-r from-[#c5a47e] to-transparent mb-6"></div>
              <p className="font-mono text-[9.5px] tracking-[0.22em] uppercase text-[#c5a47e] mb-4">His Word</p>
              <h3 className="text-4xl md:text-5xl text-[#c5a47e] font-light font-display mb-8 tracking-tight">The Promise</h3>
            </div>
            <p>Destination India will never be the largest company taking travellers to India. That was never the ambition.</p>
            <p>The ambition is smaller, and much harder: that every guest leaves feeling they were shown India by someone who loves it — and that, for a few weeks, it belonged to them too.</p>
            <p className="text-3xl md:text-4xl font-display italic text-white mt-12 leading-tight font-light">
              "Come as a traveller. Leave as someone India will remember."
            </p>
            <div className="pt-6">
              <p className="font-display text-3xl text-[#c5a47e] italic">Laxman Jhala</p>
              <p className="font-mono text-[9px] tracking-[0.2em] uppercase text-white/40 mt-2">Founder, Destination India</p>
            </div>
          </div>
          <div className="flex-1 relative min-h-[400px] lg:min-h-auto flex flex-col z-10 p-8 lg:p-16 justify-center gap-6 bg-[#1c1815]">
            <div className="w-[90%] h-[260px] rounded-2xl shadow-2xl transform md:-translate-x-8 overflow-hidden group">
              <img src={homeGathering} alt="Guests from around the world gathered in an Indian family home for an evening ceremony" className="w-full h-full object-cover scale-110 transition-transform duration-[1200ms] ease-out group-hover:scale-100" loading="lazy" />
            </div>
            <div className="w-[90%] h-[260px] rounded-2xl shadow-2xl self-end transform md:translate-x-4 overflow-hidden group border-4 border-[#1c1815] relative z-20 -mt-16">
              <img src={laxmanLadakhPass} alt="Laxman Jhala at a Himalayan mountain pass in Ladakh, on his own travels through India" className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105" loading="lazy" />
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
