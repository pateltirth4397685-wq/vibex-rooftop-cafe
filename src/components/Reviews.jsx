import { useContent } from '../context/ContentContext'
import Reveal, { SectionHeading } from './Reveal'
import { Star, Google } from './Icons'

function Stars({ n = 5, size = 16 }) {
  return (
    <span className="flex text-gold">
      {[1, 2, 3, 4, 5].map((i) => <Star key={i} width={size} height={size} className={i <= Math.round(n) ? '' : 'opacity-25'} />)}
    </span>
  )
}

export default function Reviews() {
  const { content } = useContent()
  const { business, reviews, social } = content
  return (
    <section id="reviews" className="bg-ink-900 py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading eyebrow="Testimonials" title="LOVED BY OUR CUSTOMERS" />

        <Reveal className="mx-auto mt-10 flex max-w-xl flex-col items-center gap-6 rounded-3xl border border-gold/25 bg-gradient-to-b from-ink-700 to-ink-800 p-8 text-center sm:flex-row sm:text-left">
          <div className="font-display text-7xl font-bold leading-none text-gold">{business.rating}</div>
          <div className="flex-1">
            <Stars n={Number(business.rating)} size={22} />
            <p className="mt-2 text-white/80"><b className="text-white">{business.reviewCount}</b> Customer Reviews</p>
            <p className="mt-1 flex items-center justify-center gap-2 text-sm text-white/50 sm:justify-start"><Google width={16} /> Google Rating</p>
          </div>
        </Reveal>

        {reviews.length > 0 && (
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r, i) => (
              <Reveal key={i} delay={(i % 3) * 100}>
                <article className="card relative h-full p-7 transition hover:-translate-y-1 hover:border-gold/40">
                  <span className="absolute right-6 top-3 font-display text-7xl leading-none text-gold/15">“</span>
                  <Stars n={r.rating || 5} />
                  <p className="mt-4 leading-relaxed text-white/75">{r.text}</p>
                  <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-gold/15 font-display text-lg font-bold text-gold">{(r.name || '?')[0].toUpperCase()}</span>
                    <div>
                      <p className="font-semibold text-white">{r.name}</p>
                      <p className="flex items-center gap-1.5 text-xs text-white/45"><Google width={12} /> Google review{r.date ? ` · ${r.date}` : ''}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}

        <Reveal className="mt-12 text-center">
          <a href={social.googleReviews} target="_blank" rel="noopener noreferrer" className="btn-outline">
            <Google width={18} /> Read Google Reviews
          </a>
        </Reveal>
      </div>
    </section>
  )
}
