import { Link, useParams, Navigate } from 'react-router-dom'
import { blogs, getBlog } from '../data/blogs'
import { useSeo } from '../lib/seo'
import laxmanPortrait from '../assets/web/laxman-worlds-end.jpg'

export default function BlogPost() {
  const { slug } = useParams()
  const post = getBlog(slug)

  useSeo(
    post
      ? {
          title: post.metaTitle,
          description: post.description,
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.title,
            description: post.description,
            datePublished: post.date,
            author: {
              '@type': 'Person',
              name: 'Laxman Jhala',
              jobTitle: 'Founder & Host, Destination India',
            },
            publisher: { '@type': 'Organization', name: 'Destination India' },
          },
        }
      : {}
  )

  if (!post) return <Navigate to="/blogs" replace />

  const related = blogs.filter((b) => b.slug !== post.slug).slice(0, 3)

  return (
    <article>
      {/* ─── Article hero ─── */}
      <header className="relative h-[62vh] min-h-[460px] overflow-hidden">
        <img
          src={post.image}
          alt={post.imageAlt}
          className="absolute inset-0 w-full h-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#131110] via-[#131110]/45 to-[#131110]/20" />
        <div className="absolute bottom-0 left-0 right-0 pb-16 md:pb-20">
          <div className="di-container">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-4 font-mono text-[9px] tracking-[0.2em] uppercase text-white/60 mb-6">
                <Link to="/blogs" className="text-[#c5a47e] hover:text-[#d4b896] transition-colors">
                  Stories
                </Link>
                <span className="w-4 h-px bg-[#c5a47e]/40" />
                <span className="text-[#c5a47e]">{post.category}</span>
                <span className="w-4 h-px bg-[#c5a47e]/40" />
                <span>{post.dateLabel}</span>
                <span className="w-4 h-px bg-[#c5a47e]/40" />
                <span>{post.readTime}</span>
              </div>
              <h1 className="font-display text-4xl md:text-6xl text-white font-light leading-[1.08] tracking-tight">
                {post.title}
              </h1>
            </div>
          </div>
        </div>
      </header>

      {/* ─── Body ─── */}
      <div className="bg-[#faf8f5]">
        <div className="max-w-[720px] mx-auto px-6 py-20 md:py-28">
          {post.sections.map((section, sIdx) => (
            <section key={sIdx} className={sIdx > 0 ? 'mt-14' : ''}>
              {section.heading && (
                <>
                  <div className="w-12 h-px bg-gradient-to-r from-[#c5a47e] to-transparent mb-6" />
                  <h2 className="font-display text-3xl md:text-4xl text-[#211a13] font-light tracking-tight mb-8">
                    {section.heading}
                  </h2>
                </>
              )}
              {section.paragraphs.map((para, pIdx) => (
                <p
                  key={pIdx}
                  className={`text-[17px] md:text-lg text-[#3d372f] leading-[1.9] font-light ${pIdx > 0 ? 'mt-6' : ''} ${sIdx === 0 && pIdx === 0 ? 'text-xl md:text-[22px] font-display text-[#211a13] italic leading-relaxed' : ''}`}
                >
                  {sIdx === 0 && pIdx === 0 && (
                    <span className="float-left text-6xl text-[#c5a47e] font-display pr-3 pt-1.5 leading-none font-light not-italic">
                      {para.charAt(0)}
                    </span>
                  )}
                  {sIdx === 0 && pIdx === 0 ? para.substring(1) : para}
                </p>
              ))}
            </section>
          ))}

          {/* Author block */}
          <div className="mt-20 pt-10 border-t border-[#c5a47e]/20 flex items-start gap-6">
            <div className="w-14 h-14 rounded-full overflow-hidden shrink-0 ring-1 ring-[#c5a47e]/30">
              <img src={laxmanPortrait} alt="Laxman Jhala" className="w-full h-full object-cover object-[center_30%]" loading="lazy" />
            </div>
            <div>
              <p className="font-display text-2xl text-[#211a13] italic font-light">Laxman Jhala</p>
              <p className="mt-2 text-[14px] text-[#5c554c] leading-relaxed font-light max-w-md">
                Founder of Destination India. For more than forty years he has
                introduced travellers from around the world to the India he
                knows personally — its palaces, villages and family tables.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-16 rounded-3xl bg-[#131110] p-10 md:p-14 text-center relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(197,164,126,0.1),transparent_70%)] pointer-events-none" />
            <p className="font-display text-2xl md:text-3xl text-[#f5f2ed] font-light leading-snug relative z-10">
              Ready to see this India for yourselves?
            </p>
            <p className="mt-4 text-white/55 font-light text-[15px] max-w-md mx-auto relative z-10">
              Every journey begins with an unhurried conversation with Laxman —
              no templates, no obligation.
            </p>
            <Link
              to="/#enquire"
              className="relative z-10 mt-8 inline-flex items-center gap-3 px-9 py-4 bg-[#c5a47e] text-[#131110] font-medium text-[11.5px] tracking-[0.1em] uppercase rounded-full hover:bg-[#d4b896] transition-all duration-500"
            >
              Speak with Laxman
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>
        </div>
      </div>

      {/* ─── Related stories ─── */}
      <section className="di-section bg-[#f5f2ed] border-t border-[#c5a47e]/10">
        <div className="di-container">
          <h2 className="font-display text-3xl md:text-4xl text-[#211a13] font-light tracking-tight mb-12">
            Continue Reading
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {related.map((r) => (
              <Link
                key={r.slug}
                to={`/blogs/${r.slug}`}
                className="group flex flex-col rounded-2xl overflow-hidden bg-[#faf8f5] border border-[#c5a47e]/10 hover:border-[#c5a47e]/30 shadow-sm hover:shadow-[0_16px_48px_rgba(19,17,16,0.1)] transition-all duration-500 hover:-translate-y-1"
              >
                <div className="h-[180px] overflow-hidden">
                  <img
                    src={r.image}
                    alt={r.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-7">
                  <span className="font-mono text-[8.5px] tracking-[0.2em] uppercase text-[#c5a47e]">
                    {r.category} · {r.readTime}
                  </span>
                  <h3 className="mt-3 font-display text-xl text-[#211a13] font-light leading-snug tracking-tight group-hover:text-[#b85c38] transition-colors duration-500">
                    {r.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  )
}
