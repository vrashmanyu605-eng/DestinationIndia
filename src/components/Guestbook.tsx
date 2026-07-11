export default function Guestbook() {
  return (
    <section className="di-section bg-[#131110] text-[#faf8f5]" id="letters">
      <div className="di-container">
        <div className="text-center max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#c5a47e] to-transparent"></div>
            <span className="font-mono text-[9.5px] tracking-[0.22em] uppercase text-[#c5a47e]">The Guestbook</span>
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#c5a47e] to-transparent"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-display text-[#c5a47e] font-light leading-tight mb-8 tracking-tight">
            Letters, Forty Years in the Writing
          </h2>
          <p className="text-lg text-white/70 leading-relaxed font-light max-w-2xl mx-auto">
            Since the beginning, guests have left something behind when they
            went home — handwritten notes, photographs, recipes copied at the
            kitchen table, letters that arrived months later from London,
            Melbourne and Montréal.
          </p>
          <p className="mt-6 text-lg text-white/70 leading-relaxed font-light max-w-2xl mx-auto">
            We are gathering that archive now, page by page. It will live here —
            in our guests' own handwriting, exactly as it was given.
          </p>

          <div className="mt-14 mx-auto max-w-md rounded-2xl border border-[#c5a47e]/20 bg-white/[0.03] px-10 py-12">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="mx-auto mb-6 opacity-40">
              <path d="M10 11L8 15H5L7 11V7H11V11H10ZM20 11L18 15H15L17 11V7H21V11H20Z" fill="#c5a47e" />
            </svg>
            <p className="font-display text-2xl text-white/85 italic font-light leading-snug">
              The first pages arrive soon.
            </p>
            <p className="mt-4 font-mono text-[9px] tracking-[0.2em] uppercase text-[#c5a47e]/70">
              From the personal archive of Laxman Jhala
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
