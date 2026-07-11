export default function Activities() {
  const steps = [
    {
      num: '01',
      title: 'A Conversation',
      body: 'Every journey begins with Laxman listening. Not to your dates — to you. What moves you, what tires you, what you have always imagined India might be. There is no form to fill in first; there is a conversation.',
    },
    {
      num: '02',
      title: 'A Blank Page',
      body: 'Nothing is pulled from a shelf. Your journey is drawn from a blank page, shaped around your pace and curiosities, and refined with you until it reads like something written for one household only — because it was.',
    },
    {
      num: '03',
      title: 'Doors Open',
      body: 'Then forty years of friendships go to work. Families are told you are coming. Rooms are readied in houses without websites. A musician agrees to an evening. The India you will meet begins preparing to meet you.',
    },
    {
      num: '04',
      title: 'You Travel as a Guest',
      body: 'From your first arrival to your last farewell, you are hosted — never processed. Laxman remains your single point of contact throughout: the same voice that planned the journey is the one that sees it through.',
    },
  ]

  return (
    <section className="di-section di-section--off" id="journey">
      <div className="di-container">
        <div className="di-section-header">
          <div>
            <span className="di-label di-label--gold">How It Takes Shape</span>
            <h2 className="di-h2">
              From a conversation
              <br />
              to a journey
            </h2>
          </div>
          <a href="#enquire" className="di-link-arrow">
            Start the conversation →
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-4">
          {steps.map((step, idx) => (
            <div
              key={step.num}
              className="relative rounded-2xl bg-white/70 border border-[#c5a47e]/15 p-10 shadow-sm hover:shadow-[0_12px_48px_rgba(197,164,126,0.12)] hover:border-[#c5a47e]/30 transition-all duration-500 flex flex-col"
            >
              <span className="font-mono text-sm text-[#c5a47e]/60 tracking-[0.2em] mb-6 block">
                {step.num}
              </span>
              <h3 className="font-display text-2xl text-[#211a13] font-light tracking-tight mb-4">
                {step.title}
              </h3>
              <p className="text-[15px] text-[#5c554c] leading-[1.8] font-light">
                {step.body}
              </p>
              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-6 w-4 h-px bg-[#c5a47e]/40" />
              )}
            </div>
          ))}
        </div>

        <p className="mt-14 text-center font-display text-2xl md:text-3xl text-[#211a13] italic font-light">
          "No two journeys we have ever curated have been the same. That is the point."
        </p>
      </div>
    </section>
  )
}
