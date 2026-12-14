import { useContent } from '../context/ContentContext'
import Reveal from './Reveal'
import { onImgError } from '../utils'

export default function About() {
  const { content } = useContent()
  const { about, business } = content
  const stats = [
    [`${business.rating}★`, 'Google Rating'],
    [`${business.reviewCount}+`, 'Happy Reviews'],
    ['2', 'Rooftop Floors'],
    ['10+', 'Cuisines & Drinks'],
  ]
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-gold/20">
            <img src={about.image} alt="Inside THE VIBE-X rooftop cafe" loading="lazy" onError={onImgError} className="h-full w-full object-cover transition duration-1000 hover:scale-105" />
          </div>
          <div className="absolute -bottom-10 -right-4 hidden w-1/2 overflow-hidden rounded-2xl border-4 border-ink shadow-2xl sm:block">
            <img src={about.image2} alt="Dining at THE VIBE-X" loading="lazy" onError={onImgError} className="aspect-square w-full object-cover" />
          </div>
          <div className="absolute -left-4 -top-4 h-24 w-24 rounded-tl-3xl border-l-2 border-t-2 border-gold/60" />
        </Reveal>

        <div>
          <Reveal><p className="eyebrow">Our Story</p></Reveal>
          <Reveal delay={100}><h2 className="title mt-3">{about.title.replace('VIBE-X', '')}<span className="gold-text">VIBE-X</span></h2></Reveal>
          <Reveal delay={200}><div className="my-6 h-px w-24 bg-gradient-to-r from-gold to-transparent" /></Reveal>
          <Reveal delay={250}><p className="text-lg leading-relaxed text-white/70">{about.text}</p></Reveal>
          <Reveal delay={350} className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map(([n, l]) => (
              <div key={l} className="card p-4 text-center">
                <div className="font-display text-3xl font-bold text-gold">{n}</div>
                <div className="mt-1 text-[11px] uppercase tracking-wider text-white/55">{l}</div>
              </div>
            ))}
          </Reveal>
          <Reveal delay={450} className="mt-10 flex flex-wrap gap-4">
            <a href="#reservation" className="btn-gold">Reserve a Table</a>
            <a href="#experiences" className="btn-outline">Celebrate With Us</a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
