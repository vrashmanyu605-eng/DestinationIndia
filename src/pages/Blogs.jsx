import { Link } from 'react-router-dom'
import { blogs } from '../data/blogs'
import { useSeo } from '../lib/seo'

export default function Blogs() {
  useSeo({
    title: 'Stories & Field Notes — Luxury India Travel Journal | Destination India',
    description:
      'Long reads on bespoke travel in India: planning a luxury journey, the best seasons, heritage palace stays, and the India beyond the Golden Triangle — from forty years on its roads.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: 'Destination India — Stories & Field Notes',
      description:
        'Editorial on bespoke luxury travel in India by Destination India.',
      blogPost: blogs.map((b) => ({
        '@type': 'BlogPosting',
        headline: b.title,
        datePublished: b.date,
        url: `/blogs/${b.slug}`,
      })),
    },
  })

  const [featured, ...rest] = blogs

  return (
    <>
      {/* ─── Page hero ─── */}
      <section className="bg-[#131110] pt-40 pb-24 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[radial-gradient(ellipse_at_center,rgba(197,164,126,0.07),transparent_70%)] pointer-events-none" />
        <div className="di-container relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-px bg-gradient-to-r from-[#c5a47e] to-transparent" />
              <span className="font-mono text-[9.5px] tracking-[0.22em] uppercase text-[#c5a47e]">
                The Journal of Destination India
              </span>
            </div>
            <h1 className="font-display text-5xl md:text-7xl text-[#f5f2ed] font-light leading-[1.05] tracking-tight">
              Stories &amp;
              <br />
              <em className="text-[#c5a47e]">Field Notes</em>
            </h1>
            <p className="mt-8 text-lg text-white/60 leading-relaxed font-light max-w-xl">
              Considered reading for travellers planning a journey to India —
              seasons and regions, palaces and villages, and the quiet art of
              travelling as a guest. Written from forty years on the road.
            </p>
          </div>
        </div>
      </section>

      {/* ─── Featured story ─── */}
      <section className="di-section di-section--white">
        <div className="di-container">
          <Link
            to={`/blogs/${featured.slug}`}
            className="group grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center"
          >
            <div className="relative overflow-hidden rounded-3xl h-[340px] md:h-[460px] shadow-[0_24px_80px_rgba(19,17,16,0.18)]">
              <img
                src={featured.image}
                alt={featured.imageAlt}
                className="w-full h-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-105"
              />
              <span className="absolute top-6 left-6 px-4 py-1.5 rounded-full bg-[#131110]/70 backdrop-blur-md border border-white/10 font-mono text-[9px] tracking-[0.2em] uppercase text-[#c5a47e]">
                Featured · {featured.category}
              </span>
            </div>
            <div>
              <div className="flex items-center gap-4 font-mono text-[9.5px] tracking-[0.2em] uppercase text-[#8a8a80] mb-6">
                <span className="text-[#c5a47e]">{featured.dateLabel}</span>
                <span className="w-6 h-px bg-[#c5a47e]/30" />
                <span>{featured.readTime}</span>
              </div>
              <h2 className="font-display text-4xl md:text-5xl text-[#211a13] font-light leading-[1.1] tracking-tight group-hover:text-[#b85c38] transition-colors duration-500">
                {featured.title}
              </h2>
              <p className="mt-6 text-lg text-[#5c554c] leading-relaxed font-light max-w-xl">
                {featured.excerpt}
              </p>
              <span className="mt-8 inline-flex items-center gap-3 font-mono text-[10px] tracking-[0.2em] uppercase text-[#c5a47e] group-hover:gap-5 transition-all duration-500">
                Read the story
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* ─── Story grid ─── */}
      <section className="di-section bg-[#f5f2ed] border-t border-[#c5a47e]/10">
        <div className="di-container">
          <div className="flex items-end justify-between mb-14">
            <h2 className="font-display text-3xl md:text-4xl text-[#211a13] font-light tracking-tight">
              All Stories
            </h2>
            <span className="font-mono text-[9.5px] tracking-[0.2em] uppercase text-[#8a8a80]">
              {blogs.length} long reads
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {rest.map((post) => (
              <Link
                key={post.slug}
                to={`/blogs/${post.slug}`}
                className="group flex flex-col bg-[#faf8f5] rounded-2xl overflow-hidden border border-[#c5a47e]/10 hover:border-[#c5a47e]/30 shadow-sm hover:shadow-[0_20px_60px_rgba(19,17,16,0.12)] transition-all duration-500 hover:-translate-y-1"
              >
                <div className="relative h-[220px] overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                  />
                  <span className="absolute top-5 left-5 px-3.5 py-1 rounded-full bg-[#131110]/70 backdrop-blur-md border border-white/10 font-mono text-[8.5px] tracking-[0.2em] uppercase text-[#c5a47e]">
                    {post.category}
                  </span>
                </div>
                <div className="flex flex-col flex-1 p-8">
                  <div className="flex items-center gap-3 font-mono text-[9px] tracking-[0.18em] uppercase text-[#8a8a80] mb-4">
                    <span className="text-[#c5a47e]">{post.dateLabel}</span>
                    <span className="w-4 h-px bg-[#c5a47e]/30" />
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="font-display text-2xl text-[#211a13] font-light leading-snug tracking-tight group-hover:text-[#b85c38] transition-colors duration-500">
                    {post.title}
                  </h3>
                  <p className="mt-4 text-[15px] text-[#5c554c] leading-relaxed font-light flex-1">
                    {post.excerpt}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 font-mono text-[9px] tracking-[0.2em] uppercase text-[#c5a47e] group-hover:gap-4 transition-all duration-500">
                    Continue reading
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="bg-[#131110] py-24">
        <div className="di-container text-center">
          <p className="font-display text-3xl md:text-4xl text-[#f5f2ed] font-light italic max-w-2xl mx-auto leading-snug">
            "Reading about India is the beginning. Being introduced to it is
            the journey."
          </p>
          <p className="mt-4 font-mono text-[9px] tracking-[0.2em] uppercase text-[#c5a47e]/70">
            Laxman Jhala
          </p>
          <Link
            to="/#enquire"
            className="mt-10 inline-flex items-center gap-3 px-10 py-4 bg-[#c5a47e] text-[#131110] font-medium text-[12px] tracking-[0.1em] uppercase rounded-full hover:bg-[#d4b896] transition-all duration-500 shadow-lg hover:shadow-[0_8px_32px_rgba(197,164,126,0.3)]"
          >
            Begin your India story
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  )
}
