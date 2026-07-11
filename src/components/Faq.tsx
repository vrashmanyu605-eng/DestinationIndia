import { useState } from 'react'

const faqs = [
  {
    q: 'How is Destination India different from a travel agency?',
    a: 'A travel agency sells itineraries; we do not. Every Destination India journey is curated personally by Laxman Jhala from a blank page, drawing on more than forty years of friendships across India — with palace families, village households, musicians, cooks and craftspeople. You travel as his introduced guest, not as a customer on a route.',
  },
  {
    q: 'How does a bespoke journey take shape?',
    a: 'It begins with a conversation about how you like to travel — your pace, your curiosities, who is coming with you. Laxman then drafts a journey around you and refines it together with you. Only when it feels right do the practical arrangements begin. He remains your single point of contact from the first call to the final farewell.',
  },
  {
    q: 'When is the best time of year to visit India?',
    a: 'For most journeys, October to March offers the gentlest weather — clear, warm days and cool evenings. That said, India keeps a different calendar in every region, and some of its most memorable moments follow the festivals and the monsoon rather than the thermometer. Tell us when you can travel, and we will tell you honestly what that season holds.',
  },
  {
    q: 'We are travelling from the United Kingdom. How do we begin?',
    a: 'Most of our guests come from the UK, and the journey usually starts months before departure with an unhurried conversation — by phone or video call, at a time that suits you. There is no obligation and nothing to buy at that stage; it is simply how every good journey begins.',
  },
  {
    q: 'Is this kind of travel suitable for first-time visitors to India?',
    a: 'Especially for them. India rewards those who arrive with an introduction. Travelling as Laxman\'s guest means the country opens gently — homes instead of queues, hosts instead of crowds — while every practical detail is quietly taken care of around you.',
  },
  {
    q: 'Do you host German-speaking guests? / Empfangen Sie deutschsprachige Gäste?',
    a: 'Ja, sehr gerne. Laxman speaks fluent German and has spent decades welcoming guests from Germany, Austria and Switzerland — planning their journeys, and often hosting them, entirely in German. Write to us in German or English; you will be answered in kind.',
  },
  {
    q: 'How far in advance should we plan?',
    a: 'For journeys in the October-to-March season, we suggest beginning the conversation six to twelve months ahead. The houses and hosts we work with receive very few guests, and the best of India cannot be hurried — including the planning of it.',
  },
]

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  return (
    <section className="di-section di-section--white" id="faq">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="di-container">
        <div className="flex flex-col md:flex-row gap-12 md:gap-20">
          <div className="md:w-1/3">
            <span className="di-label di-label--gold">Before You Ask</span>
            <h2 className="di-h2">
              Questions,
              <br />
              answered honestly
            </h2>
            <p className="mt-6 text-[#8a8a80] text-sm leading-relaxed font-light max-w-sm">
              And for everything else — the best answers come from a
              conversation. Laxman has yet to meet a question about India he
              did not enjoy.
            </p>
          </div>

          <div className="md:w-2/3 flex flex-col border-t border-[#c5a47e]/10">
            {faqs.map((faq, idx) => (
              <div key={idx} className="border-b border-[#c5a47e]/10">
                <button
                  className="w-full flex items-center justify-between gap-6 py-7 text-left group"
                  onClick={() => setOpen(open === idx ? null : idx)}
                  aria-expanded={open === idx}
                >
                  <span className="font-display text-xl md:text-2xl text-[#211a13] font-light tracking-tight group-hover:text-[#b85c38] transition-colors duration-400">
                    {faq.q}
                  </span>
                  <span
                    className={`shrink-0 w-9 h-9 rounded-full border border-[#c5a47e]/25 flex items-center justify-center text-[#c5a47e] transition-transform duration-500 ${open === idx ? 'rotate-45' : ''}`}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-500 ${open === idx ? 'max-h-96 pb-8' : 'max-h-0'}`}
                >
                  <p className="text-[15.5px] text-[#5c554c] leading-[1.85] font-light max-w-2xl">
                    {faq.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
