import { useEffect, useRef } from 'react'
import heroPalace from '../assets/web/kashmir-lake-view.jpg'
import folkDancers from '../assets/web/masked-festival-dancer.jpg'
import morningFire from '../assets/web/cooking-class-kitchen.jpg'
import hostsRoom from '../assets/web/hosts-painted-room.jpg'
import eveningToast from '../assets/web/evening-toast.jpg'
import mistyCliff from '../assets/web/kali-festival-portrait.jpg'
import danceEvening from '../assets/web/dance-evening.mp4'
import danceStage from '../assets/web/dance-stage.mp4'
import policeStation from '../assets/web/police-station.mp4'

type Tile = {
  src: string
  alt: string
  caption: string
  span: string
  video?: boolean
}

/** Muted looping film tile that only plays while visible. */
function FilmTile({ tile }: { tile: Tile }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {})
        else video.pause()
      },
      { threshold: 0.3 }
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  return (
    <video
      ref={ref}
      src={tile.src}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={tile.alt}
      className="w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
    />
  )
}

export default function Gallery() {
  const tiles: Tile[] = [
    {
      src: heroPalace,
      alt: 'A wooden shikara crossing a still Himalayan lake at golden hour',
      caption: 'Stillness on a mountain lake',
      span: 'md:col-span-2 md:row-span-2',
    },
    {
      src: danceEvening,
      alt: 'Film: dancers in traditional costume performing for guests at an evening gathering',
      caption: 'An evening of dance — film',
      span: '',
      video: true,
    },
    {
      src: policeStation,
      alt: 'Film: a guest playing with a vintage telephone on a heritage film set',
      caption: 'Mischief on a film set — film',
      span: '',
      video: true,
    },
    {
      src: morningFire,
      alt: 'Guests in chef whites learning to cook Indian recipes in a heritage kitchen',
      caption: 'A recipe passed down, then passed on',
      span: '',
    },
    {
      src: danceStage,
      alt: 'Film: a dance troupe rehearsing under stage lights',
      caption: 'Backstage with Bollywood — film',
      span: '',
      video: true,
    },
    {
      src: folkDancers,
      alt: 'A masked festival dancer performing before a golden temple',
      caption: 'The night the drums came out',
      span: '',
    },
    {
      src: hostsRoom,
      alt: 'Guests gathered before a hand-painted mandala wall in rural India',
      caption: 'Guests, becoming friends',
      span: '',
    },
    {
      src: eveningToast,
      alt: 'An evening toast between host and guest during a private celebration',
      caption: 'A toast, once the sun goes down',
      span: '',
    },
    {
      src: mistyCliff,
      alt: 'A festival performer painted as Kali, garlanded in marigolds',
      caption: 'Some moments need no caption',
      span: '',
    },
  ]

  return (
    <section className="di-section bg-[#f5f2ed]" id="gallery">
      <div className="di-container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#c5a47e] to-transparent"></div>
            <span className="font-mono text-[9.5px] tracking-[0.22em] uppercase text-[#c5a47e]">From the Road</span>
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#c5a47e] to-transparent"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-display text-[#211a13] font-light leading-tight tracking-tight">
            Photographs &amp; Films, Not Brochures
          </h2>
          <p className="mt-6 text-lg text-[#5c554c] leading-relaxed font-light">
            Everything below was photographed or filmed on real journeys, in
            real places, with the people who live there. Nothing staged.
            Nothing borrowed.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 auto-rows-[240px] gap-5">
          {tiles.map((tile) => (
            <figure
              key={tile.src}
              className={`relative overflow-hidden rounded-2xl group ${tile.span}`}
            >
              {tile.video ? (
                <FilmTile tile={tile} />
              ) : (
                <img
                  src={tile.src}
                  alt={tile.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                />
              )}
              {tile.video && (
                <span className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#131110]/55 backdrop-blur-sm border border-white/15 flex items-center justify-center pointer-events-none">
                  <svg width="9" height="9" viewBox="0 0 24 24" fill="#c5a47e"><path d="M6 4.5v15a1 1 0 0 0 1.52.86l12.2-7.5a1 1 0 0 0 0-1.72L7.52 3.64A1 1 0 0 0 6 4.5z"/></svg>
                </span>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <figcaption className="absolute bottom-0 left-0 right-0 p-6 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700">
                <span className="font-display text-lg text-white font-light italic">
                  {tile.caption}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
