import { useState, useEffect } from 'react';

export default function Journal() {
  const [activeArticle, setActiveArticle] = useState(null);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (activeArticle) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; }
  }, [activeArticle]);

  const articles = [
    {
      id: "01",
      title: "Why I Never Sell Packages",
      content: "A package assumes two travellers want the same India. In forty years I have never met two who did. Every journey I curate begins the same way — with nothing...",
      fullContent: [
        "A package assumes that two travellers want the same India. In more than forty years, I have never met two who did.",
        "One guest wakes before dawn and wants the birds, the mist, the first tea of the day. Another does not wish to see a clock for a fortnight. One wants to stand in a workshop and learn; another wants to sit on a veranda and simply watch India go by. A package flattens all of them into an average person who does not exist.",
        "So every journey I curate begins the same way — with nothing. A blank page, a long conversation, and the only question that matters: what do you hope India will be?",
        "It is slower to work this way. It will never scale, as the modern phrase goes. But when a guest writes to me years later about one particular morning — a morning that existed for no one else — I am reminded why I have never once been tempted to change it."
      ]
    },
    {
      id: "02",
      title: "What Forty Years on the Road Taught Me",
      content: "I thought I was learning places. I was learning people. The palace matters less than the family in it; the village less than the doorstep you are invited onto...",
      fullContent: [
        "When I began travelling India, I kept lists of places. Forts, temples, lakes, hill roads. I thought that was the work — knowing where things were.",
        "Forty years later, the lists I keep are of people. The family who has held their palace together through every change of fortune. The cook whose recipes exist nowhere on paper. The old man in a doorway who remembers every visitor who ever stopped, and asks after them by name.",
        "Places do not open India to you. People do. The palace matters less than the family in it; the village less than the doorstep you are invited onto; the festival less than the neighbour who makes room for you beside him.",
        "This is why I still travel every road myself before I send a guest down it. Not to check the hotels — to greet the people. India is not a country you know. It is a country you keep knowing, one friendship at a time."
      ]
    },
    {
      id: "03",
      title: "The Art of Being a Guest",
      content: "India will give you everything if you arrive as a guest and nothing if you arrive as a customer. The difference is not money. It is posture...",
      fullContent: [
        "India will give you everything if you arrive as a guest, and surprisingly little if you arrive as a customer. The difference is not money. It is posture.",
        "A customer measures. A guest receives. A customer asks whether the experience matched the brochure; a guest notices that the grandmother made the sweet dish because she heard someone was coming from far away.",
        "My work, truthfully, is to arrange for my travellers to be guests. It takes years to build the welcome and only a moment to spend it, so I introduce my guests the way I would introduce family — and they are received that way.",
        "What I ask of them in return is small: curiosity, patience, and the willingness to sit down when a chair is offered. Everything wonderful that happens in India happens after you sit down.",
        "The travellers who understand this go home with something no luxury can imitate: the feeling of having been, for a little while, at home in another civilisation."
      ]
    },
    {
      id: "04",
      title: "The India Tourists Never Discover",
      content: "It is not hidden. It is simply not for sale. The unphotographed palaces, the unscheduled festivals, the kitchens with no menu — they open to introductions, not tickets...",
      fullContent: [
        "People ask me about the 'hidden India' as though it were a secret location, a pin on a private map. It is not hidden. It is simply not for sale.",
        "The palaces that never became hotels. The festivals that follow the moon instead of the tourism calendar. The kitchens with no menu, the musicians with no stage, the villages with no signboard. None of this can be bought, because none of it is a product. It opens to introductions, not tickets.",
        "An introduction is a serious thing. When I bring guests to a house I have known for thirty years, I am lending them a friendship. The household trusts my judgement; my guests trust my knowledge. I stand in the middle, gladly responsible to both.",
        "This is the entire architecture of Destination India — not offices or inventory, but a lifetime of introductions, offered carefully.",
        "The India tourists never discover is waiting precisely for the traveller who does not try to buy it."
      ]
    },
    {
      id: "05",
      title: "In Defence of the Slow Journey",
      content: "The hurried traveller sees India. The unhurried traveller is seen by it — recognised, questioned, fed, remembered. Speed is the only real luxury you must give up...",
      fullContent: [
        "Modern travel is engineered for speed: more cities, more monuments, more photographs per day. India tolerates this kind of visit politely, the way one tolerates a caller who keeps checking his watch.",
        "But stay. Stay a second night where everyone stays one. Let the schedule breathe. And the country changes its manner entirely — the hurried traveller sees India, but the unhurried traveller is seen by it. Recognised, questioned, fed, teased, remembered.",
        "The journeys I am proudest of have empty hours built into them deliberately. An afternoon with no plan on a palace veranda. A morning that belongs to the village, not the itinerary. Guests sometimes worry, beforehand, that this is time wasted.",
        "Afterwards, they tell me those were the hours they will never forget. India does its finest work in the unscheduled time.",
        "Speed is the only real luxury you must give up to travel this way. I have never known a guest to miss it."
      ]
    }
  ]

  return (
    <>
      <section className="di-section bg-[#faf8f5] border-t border-[#c5a47e]/10" id="journal">
        <div className="di-container">

          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
            <div className="max-w-2xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-px bg-gradient-to-r from-[#c5a47e] to-transparent"></div>
                <span className="font-mono text-[9.5px] tracking-[0.22em] uppercase text-[#c5a47e]">In His Own Words</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-display text-[#211a13] font-light leading-tight tracking-tight">
                Laxman's Journal
              </h2>
            </div>
            <p className="text-[#8a8a80] max-w-sm text-sm leading-relaxed font-light">
              Notes from forty years of Indian roads — on hospitality, slowness,
              and the difference between visiting a country and being welcomed
              by one.
            </p>
          </div>

          {/* Articles List */}
          <div className="flex flex-col border-t border-[#c5a47e]/10">
            {articles.map((article, index) => (
              <div
                key={article.id}
                onClick={() => setActiveArticle(article)}
                className={`group flex flex-col md:flex-row gap-6 md:gap-16 py-14 border-b border-[#c5a47e]/10 transition-all duration-500 hover:bg-[#f5f2ed] cursor-pointer px-4 md:px-8 -mx-4 md:-mx-8 hover:border-l-2 hover:border-l-[#c5a47e]/40 ${index === 0 ? 'border-t-0' : ''}`}
              >
                <div className="md:w-1/4 shrink-0">
                  <span className="font-mono text-sm text-[#c5a47e]/50 tracking-[0.2em] block mb-2">{article.id}</span>
                  <h3 className="text-2xl md:text-3xl font-display text-[#211a13] group-hover:text-[#b85c38] transition-colors duration-500 font-light tracking-tight">
                    {article.title}
                  </h3>
                </div>
                <div className="md:w-3/4 flex flex-col md:flex-row gap-8 md:items-start justify-between">
                  <p className="text-[#3d372f] text-lg leading-relaxed md:max-w-3xl font-light">
                    {article.content}
                  </p>
                  <button className="shrink-0 w-12 h-12 rounded-full border border-[#c5a47e]/20 flex items-center justify-center text-[#c5a47e] group-hover:bg-[#c5a47e] group-hover:text-[#131110] transition-all duration-500 group-hover:shadow-[0_0_24px_rgba(197,164,126,0.2)]" aria-label={`Read: ${article.title}`}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Article Modal Overlay */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-8 bg-black/70 backdrop-blur-xl transition-opacity duration-500"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="bg-[#f5f2ed] w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-[0_20px_80px_rgba(0,0,0,0.3)] relative animate-[fadeUp_0.5s_cubic-bezier(0.25,0.46,0.45,0.94)]"
            onClick={e => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveArticle(null)}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/80 border border-[#c5a47e]/15 flex items-center justify-center hover:bg-white transition-all duration-300 z-10 hover:border-[#c5a47e]/30 hover:shadow-[0_0_20px_rgba(197,164,126,0.1)]"
              aria-label="Close article"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#211a13" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>

            {/* Article Content */}
            <div className="p-10 md:p-16">
              <div className="flex items-center gap-4 mb-8">
                <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#c5a47e]">Entry {activeArticle.id}</span>
                <div className="w-12 h-px bg-gradient-to-r from-[#c5a47e] to-transparent"></div>
              </div>
              <h2 className="text-4xl md:text-5xl font-display text-[#211a13] font-light leading-tight mb-12 tracking-tight">
                {activeArticle.title}
              </h2>

              <div className="space-y-8">
                {activeArticle.fullContent.map((paragraph, idx) => (
                  <p key={idx} className={`text-lg md:text-xl text-[#3d372f] leading-relaxed font-serif font-light ${idx === 0 ? 'text-2xl' : ''}`}>
                    {idx === 0 && <span className="float-left text-6xl text-[#c5a47e] font-display pr-3 pt-2 leading-none font-light">{paragraph.charAt(0)}</span>}
                    {idx === 0 ? paragraph.substring(1) : paragraph}
                  </p>
                ))}
              </div>

              <p className="mt-12 font-display text-2xl text-[#b85c38] italic text-right">— Laxman Jhala</p>

              <div className="mt-16 pt-10 border-t border-[#c5a47e]/15 text-center">
                <button
                  onClick={() => setActiveArticle(null)}
                  className="font-mono text-[9.5px] tracking-[0.22em] uppercase text-[#c5a47e] hover:text-[#211a13] transition-colors duration-400"
                >
                  ← Return to the Journal
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
