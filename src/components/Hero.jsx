import { useContent } from '../context/ContentContext'
import { Star, Arrow, Pin } from './Icons'
import { directionsLink, onImgError } from '../utils'

export default function Hero() {
  const { content } = useContent()
  const { hero, business } = content
  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={hero.image} alt="Rooftop dining at THE VIBE-X at night" onError={onImgError} className="h-full w-full animate-kenburns object-cover" fetchpriority="high" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/55 to-ink" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.6)_100%)]" />
      </div>

      <div className="container-x relative z-10 pt-28 pb-20 text-center">
        <p className="eyebrow opacity-90">Chandkheda · Ahmedabad</p>
        <div className="mx-auto mt-4 flex items-center justify-center gap-3 text-gold/80">
          <span className="h-px w-10 bg-gold/60" />
          <span className="text-xs uppercase tracking-[0.35em]">{business.tagline}</span>
          <span className="h-px w-10 bg-gold/60" />
        </div>
        <h1 className="mx-auto mt-6 max-w-5xl font-display text-5xl font-bold leading-[1.05] sm:text-7xl lg:text-8xl">
          {hero.heading.split('. ').map((part, i, arr) => (
            <span key={i} className={i === arr.length - 1 ? 'gold-text block' : 'block text-white'}>
              {part}
              {i < arr.length - 1 ? '.' : ''}
            </span>
          ))}
        </h1>
        <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">{hero.subheading}</p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a href="#menu" className="btn-gold w-full sm:w-auto">Explore Our Menu <Arrow width={16} /></a>
          <a href="#reservation" className="btn-outline w-full sm:w-auto">Book Your Table</a>
          <a href={directionsLink(business.mapQuery)} target="_blank" rel="noopener noreferrer" className="btn-ghost w-full sm:w-auto">
            <Pin width={16} /> Get Directions
          </a>
        </div>

        <a href={content.social.googleReviews} target="_blank" rel="noopener noreferrer" className="mx-auto mt-12 inline-flex items-center gap-3 rounded-full border border-gold/30 bg-black/40 px-6 py-3 backdrop-blur transition hover:border-gold">
          <span className="flex text-gold">{[0, 1, 2, 3, 4].map((i) => <Star key={i} width={16} />)}</span>
          <span className="text-sm text-white/90"><b className="text-gold">{business.rating}/5</b> &nbsp;|&nbsp; {business.reviewCount}+ Customer Reviews</span>
        </a>
      </div>

      <a href="#about" className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/50 sm:flex" aria-label="Scroll down">
        Scroll
        <span className="h-10 w-px animate-floaty bg-gradient-to-b from-gold to-transparent" />
      </a>
    </section>
  )
}
