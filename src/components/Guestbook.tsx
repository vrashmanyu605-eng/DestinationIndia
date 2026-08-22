import { useState } from 'react'
import R1 from '../assets/letters/R1.jpeg'
import R2 from '../assets/letters/R2.jpeg'
import R3 from '../assets/letters/R3.jpeg'
import R4 from '../assets/letters/R4.jpeg'
import R5 from '../assets/letters/R5.jpeg'
import R6 from '../assets/letters/R6.jpeg'
import R7 from '../assets/letters/R7.jpeg'

interface Letter {
  id: string
  title: string
  date: string
  image: string
  germanQuote: string
  englishQuote: string
  extractedGerman: string
}

const LETTERS: Letter[] = [
  {
    id: 'R3',
    title: 'Horst Bode — Rajasthan',
    date: '20.12.1991 – 04.01.1992',
    image: R3,
    germanQuote: '„Herr Jhala ist ein ausgezeichneter Reiseleiter mit sehr guten deutschen Sprachkenntnissen und einer angenehmen Art, die fremde Welt zu vermitteln.“',
    englishQuote: '“Mr. Jhala is an excellent tour guide with very good German language skills and a warm, engaging way of bringing the unfamiliar world to life.”',
    extractedGerman: `Horst Bode\nBahnhofstr. 15c\n2083 Halstenbek\n\nFa. INDOCULTURE TOURS\nBismarckplatz 1\n7000 Stuttgart 1\n\nBetr. EINDRÜCKE ZUR REISE RAJASTHAN VOM 20.12.91 – 4.1.92\n\nSehr geehrte Damen und Herren,\n\ndiese Stellungnahme geschieht auch im Namen meiner Frau Gerda und meiner Schwägerin Eva-Maria. Wir waren mit der Reise sehr zufrieden und würden eine solche Tour wiederholen, eine derartige Veranstaltung auch Verwandten und Freunden empfehlen.\n\nORGANISATION:\nAusgezeichnete Organisation, keine langen Wartezeiten...\n\nBEGLEITUNG:\nHerr Jhala ist ein ausgezeichneter Reiseleiter mit sehr guten deutschen Sprachkenntnissen und einer angenehmen Art, die fremde Welt zu vermitteln. Trotz seiner Jugend ist es ihm gelungen, auch mit kritischen Situationen fertig zu werden...`
  },
  {
    id: 'R4',
    title: 'Joachim Schairer — Frankfurt',
    date: '17.04.1990',
    image: R4,
    germanQuote: '„Seine profunden Kenntnisse der Landesgeschichte und die Art des Vortrages haben meines Erachtens maßgeblich zu dem Gelingen der Reise beigetragen.“',
    englishQuote: '“His profound knowledge of the country’s history and his engaging way of presenting it contributed significantly to the success of the journey.”',
    extractedGerman: `Joachim Schairer\nSchweinfurther Weg 66\n6000 Frankfurt/Main 70\n\nFrankfurt, den 17.04.90\n\nIndoculture Reisedienst GmbH\n\n...In diesem Zusammenhang sollte auch der Einsatz und das Geschick Ihres Reiseleiters, Herrn Laxman Singh Jhala, nicht unerwähnt bleiben. Seine profunden Kenntnisse der Landesgeschichte und die Art des Vortrages haben meines Erachtens maßgeblich zu dem Gelingen der Reise beigetragen...`
  },
  {
    id: 'R5',
    title: 'Toni Roemer — Hotel Mansingh, Jaipur',
    date: '17.11.1989',
    image: R5,
    germanQuote: '„Dies haben wir zum großen Teil Ihrer sehr guten und sympathischen Führung zu verdanken.“',
    englishQuote: '“We owe much of this wonderful experience to your excellent and personable guidance.”',
    extractedGerman: `Toni Roemer\n1000 Berlin 37\n17.11.89\n\nDank dem sicheren Geleit des Herrn Jhala hat unser Touristenkarawane das aufregende und phantastische Rajasthan auf sicheren Wegen durchquert. Es war eine sehr schöne und anregende Reise. Dies haben wir zum großen Teil Ihrer sehr guten und sympathischen Führung zu verdanken. Dafür ein herzliches Dankeschön und weiterhin alles Gute.`
  },
  {
    id: 'R6',
    title: 'Josef Schacht — Großostheim',
    date: '11.05.1988',
    image: R6,
    germanQuote: '„Sie sind ein ausgezeichneter und hervorragender Reiseleiter.“',
    englishQuote: '“You are an exceptional and outstanding tour guide.”',
    extractedGerman: `Großostheim, 11.05.1988\nSehr geehrter Herr Jhala!\n\nHaben erhalten Sie die versprochenen Bilder aus der Rajasthan-Reise... Die Rajasthan Reise im Februar war wunderschön und sehr erlebnisreich, was zu einem großen Teil Ihnen zu verdanken ist. Von hier aus nochmals meinen herzlichen Dank.\n\nSie sind ein ausgezeichneter und hervorragender Reiseleiter. Dies habe ich auch Indoculture in Stuttgart mitgeteilt...`
  },
  {
    id: 'R2',
    title: 'Reisegruppe — Ladakh Spezial',
    date: '24.07. – 15.08.1992',
    image: R2,
    germanQuote: '„Drum singen wir ihm Dankeslieder und sagen alle: wir kommen wieder!“',
    englishQuote: '“So we sing our thanks to him and all say: we’ll be back!”',
    extractedGerman: `Ladakh spezial 24.7. – 15.8.1992\n\nEin Mensch, der gerne reist, sagt sich:\nnur immer Oberbayern mag ich nicht.\n...Doch einen muss ich ganz besonders loben:\nden schickt uns Av(w)olokiteshvara von oben!\nEr macht das Wetter, bringt die Fahrer auf den Pass,\ner zaubert Zelte und macht dabei noch Spass.\n...\nDrum singen wir ihm Dankeslieder\nund sagen alle:\nwir kommen wieder!`
  },
  {
    id: 'R1',
    title: 'Delhi — Für Laxman Singh Jhala',
    date: '19.10.1990',
    image: R1,
    germanQuote: '„Denn, als Begleiter aus der hinduistischen Welt war uns ein Liebling der Götter beigestellt.“',
    englishQuote: '“As our guide through the Hindu world, we had been given a favourite of the gods.”',
    extractedGerman: `Delhi, 19. Oktober 1990\nFÜR LAXMAN SINGH JHALA\n\nWir haben eine Reise durch Nordindien gemacht,\ndabei erlebten wir eine Episode aus „Tausend und eine Nacht“.\nDenn, als Begleiter aus der hinduistischen Welt\nwar uns ein Liebling der Götter beigestellt.\n\nLaxman Singh Jhala – ein Prinz der Rajputen –\nhat sich Tag und Nacht für uns sputen\nund organisierte mit geschickter Hand\ndie Führung durch sein geliebtes Land.`
  },
  {
    id: 'R7',
    title: 'Österreichische Reisegruppe',
    date: '12.08.2000',
    image: R7,
    germanQuote: '„Danke unserem Reiseleiter wird uns Indien in guter Erinnerung bleiben.“',
    englishQuote: '“Thanks to our tour guide, India will remain a wonderful memory for us.”',
    extractedGerman: `An unseren Reiseleiter!\n12. August 2000\n\nEine Gruppe Österreicher war in Indien gut aufgenommen\nund wurde liebenswert in Empfang genommen.\nGott sei Dank uns als Reiseleiter uns erschien,\nstieg in den Bus – und führte ihn.\n...\nDanke unserem Reiseleiter wird uns Indien\nin guter Erinnerung bleiben.`
  }
]

export default function Guestbook() {
  const [selectedLetter, setSelectedLetter] = useState<Letter | null>(null)

  return (
    <section className="di-section bg-[#131110] text-[#faf8f5] overflow-hidden" id="letters">
      <div className="w-full max-w-[1920px] mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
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
            went home — handwritten notes, typed reviews, poems, and letters sent from across the world.
          </p>
          <p className="mt-4 text-sm font-mono tracking-wider text-[#c5a47e]/80 uppercase">
            From the personal archive of Laxman Singh Jhala
          </p>
        </div>

        {/* Single Line Marquee Track */}
        <div className="relative w-full overflow-hidden marquee-container py-4">
          <div className="animate-marquee flex gap-8">
            {/* Duplicated list for seamless infinite looping */}
            {[...LETTERS, ...LETTERS].map((letter, idx) => (
              <div
                key={`${letter.id}-${idx}`}
                onClick={() => setSelectedLetter(letter)}
                className="group cursor-pointer w-[460px] sm:w-[520px] md:w-[580px] flex-shrink-0 rounded-2xl border border-[#c5a47e]/25 bg-white/[0.03] hover:bg-white/[0.07] hover:border-[#c5a47e]/60 transition-all duration-300 flex flex-col overflow-hidden shadow-none"
              >
                {/* Best Line Featured ON TOP */}
                <div className="p-6 pb-5 border-b border-[#c5a47e]/15 bg-[#c5a47e]/[0.06]">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-[#c5a47e] font-semibold">
                      Featured Quote
                    </span>
                    <span className="font-mono text-xs text-[#c5a47e] bg-[#c5a47e]/15 px-3 py-1 rounded-md font-semibold tracking-wider border border-[#c5a47e]/30">
                      {letter.date}
                    </span>
                  </div>
                  <blockquote className="font-display text-xl sm:text-2xl text-white/95 italic leading-snug font-light">
                    {letter.englishQuote}
                  </blockquote>
                </div>

                {/* Image Container (Without drop shadows) */}
                <div className="relative h-56 overflow-hidden bg-black/40 border-b border-[#c5a47e]/10">
                  <img
                    src={letter.image}
                    alt={letter.title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 opacity-85 group-hover:opacity-100"
                  />
                </div>

                {/* Letter Info & Original German Quote */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-lg text-white/95 mb-2 group-hover:text-[#c5a47e] transition-colors">
                      {letter.title}
                    </h3>
                    <p className="text-xs text-white/55 italic font-serif leading-relaxed line-clamp-2">
                      {letter.germanQuote}
                    </p>
                  </div>
                  
                  <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs text-[#c5a47e]/80 font-mono">
                    <span>Read Letter</span>
                    <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal Dialog for Original Letter Detail */}
      {selectedLetter && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 md:p-8"
          onClick={() => setSelectedLetter(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[90vh] bg-[#1a1715] border border-[#c5a47e]/40 rounded-2xl overflow-hidden shadow-none flex flex-col md:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedLetter(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 border border-white/20 text-white/80 hover:text-white flex items-center justify-center transition-colors"
              aria-label="Close"
            >
              ✕
            </button>

            {/* Left: Original Scan Image */}
            <div className="w-full md:w-1/2 bg-black/60 flex items-center justify-center p-4 overflow-y-auto max-h-[40vh] md:max-h-none border-b md:border-b-0 md:border-r border-[#c5a47e]/20">
              <img
                src={selectedLetter.image}
                alt={selectedLetter.title}
                className="max-h-full w-auto object-contain rounded border border-white/10 shadow-none"
              />
            </div>

            {/* Right: Transcribed Text & Info */}
            <div className="w-full md:w-1/2 p-6 md:p-8 overflow-y-auto flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs tracking-widest uppercase text-[#c5a47e]">
                  {selectedLetter.date}
                </span>
                <h3 className="text-2xl font-display text-white mt-1 mb-4">
                  {selectedLetter.title}
                </h3>

                {/* English Quote */}
                <div className="mb-6 bg-[#c5a47e]/10 border border-[#c5a47e]/30 rounded-xl p-4">
                  <span className="block font-mono text-[9px] uppercase tracking-wider text-[#c5a47e] mb-1">
                    Featured Quote (English)
                  </span>
                  <p className="font-display text-lg text-white/90 italic leading-snug">
                    {selectedLetter.englishQuote}
                  </p>
                </div>

                {/* German Quote */}
                <div className="mb-6 bg-white/[0.02] border border-white/10 rounded-xl p-4">
                  <span className="block font-mono text-[9px] uppercase tracking-wider text-white/40 mb-1">
                    Original German Quote
                  </span>
                  <p className="font-serif text-sm text-white/70 italic">
                    {selectedLetter.germanQuote}
                  </p>
                </div>

                {/* Full Extracted Text */}
                <div>
                  <span className="block font-mono text-[9px] uppercase tracking-wider text-white/40 mb-2">
                    Extracted Text Snippet
                  </span>
                  <pre className="text-xs text-white/60 font-sans whitespace-pre-wrap leading-relaxed max-h-48 overflow-y-auto bg-black/30 p-3 rounded-lg border border-white/5">
                    {selectedLetter.extractedGerman}
                  </pre>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 text-right">
                <button
                  onClick={() => setSelectedLetter(null)}
                  className="px-6 py-2 rounded-lg bg-[#c5a47e] text-black font-medium text-sm hover:bg-[#b3916b] transition-colors"
                >
                  Close Document
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

