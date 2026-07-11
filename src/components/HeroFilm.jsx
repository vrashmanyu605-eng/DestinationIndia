import { useEffect, useRef, useState } from 'react'
import heroPoster from '../assets/web/hero-palace-lake.jpg'
import clipWelcome from '../assets/web/hero-welcome.mp4'
import clipElephantRide from '../assets/web/hero-elephant-ride.mp4'
import clipDanceEvening from '../assets/web/hero-belly-dance.mp4'
import clipDrummers from '../assets/web/hero-drummers.mp4'
import clipLightingFire from '../assets/web/hero-lighting-fire.mp4'
import clipFireDance from '../assets/web/hero-fire-dance.mp4'

const SLIDES = [
  { src: clipWelcome, label: 'A Warm Welcome' },
  { src: clipElephantRide, label: 'Riding with the Festival Elephants' },
  { src: clipDanceEvening, label: 'An Evening of Dance' },
  { src: clipDrummers, label: 'The Rhythm of the Drums' },
  { src: clipLightingFire, label: 'Lighting the Sacred Flame' },
  { src: clipFireDance, label: 'Fire Above the Procession' },
]

/**
 * Cinematic background slideshow for the hero: short festival clips from
 * Laxman's own reels, crossfading in sequence. Falls back to the still
 * photograph until video can play (and permanently under reduced motion).
 */
export default function HeroFilm() {
  const [index, setIndex] = useState(0)
  const [motionOk] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const videoRefs = useRef({})

  // Play the active clip; advance when it ends.
  useEffect(() => {
    if (!motionOk) return
    const video = videoRefs.current[index]
    if (!video) return
    video.currentTime = 0
    const play = video.play()
    if (play) play.catch(() => {})
    const onEnded = () => setIndex((i) => (i + 1) % SLIDES.length)
    video.addEventListener('ended', onEnded)
    return () => video.removeEventListener('ended', onEnded)
  }, [index, motionOk])

  const nextIndex = (index + 1) % SLIDES.length

  return (
    <div className="di-hero__video-wrap">
      {/* Still photograph: first paint + reduced-motion fallback */}
      {/* <img
        src={heroPoster}
        alt="A forgotten palace glowing at golden hour, reflected in still water in eastern India"
        className="di-hero__video"
        fetchPriority="high"
      /> */}

      {motionOk &&
        SLIDES.map((slide, i) => {
          // Mount only the active clip and the one on deck
          if (i !== index && i !== nextIndex) return null
          return (
            <video
              key={slide.src}
              ref={(el) => { videoRefs.current[i] = el }}
              src={slide.src}
              muted
              playsInline
              preload="auto"
              className="di-hero__video di-hero__slide"
              style={{ opacity: i === index ? 1 : 0 }}
              aria-hidden="true"
              tabIndex={-1}
            />
          )
        })}

      <div className="di-hero__overlay" />
      <div className="di-hero__topo" />

      {/* Slide caption + progress */}
      {motionOk && (
        <div className="di-hero__filmbar" aria-hidden="true">
          <span className="di-hero__filmbar-label">
            From Laxman's Reels — {SLIDES[index].label}
          </span>
          <span className="di-hero__filmbar-dots">
            {SLIDES.map((s, i) => (
              <span
                key={s.src}
                className={`di-hero__filmbar-dot ${i === index ? 'is-active' : ''}`}
              />
            ))}
          </span>
        </div>
      )}
    </div>
  )
}
