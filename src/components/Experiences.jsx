import { useContent } from '../context/ContentContext'
import Reveal, { SectionHeading } from './Reveal'
import { Heart, Cake, Sparkle, Home, Users, Glass, WhatsApp } from './Icons'
import { onImgError, waLink } from '../utils'

const icons = [Heart, Cake, Sparkle, Home, Users, Glass]

export default function Experiences() {
  const { content } = useContent()
  return (
    <section id="experiences" className="py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading eyebrow="Special Experiences" title="Moments Worth Celebrating" text="Tell us the occasion – we’ll set the stage on the rooftop." />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {content.experiences.map((x, i) => {
            const Icon = icons[i % icons.length]
            return (
              <Reveal key={x.title} delay={(i % 3) * 100}>
                <article className="group relative h-[420px] overflow-hidden rounded-3xl border border-gold/15">
                  <img src={x.image} alt={x.title} loading="lazy" onError={onImgError} className="absolute inset-0 h-full w-full object-cover transition duration-1000 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/10 transition duration-500 group-hover:via-black/70" />
                  <div className="relative flex h-full flex-col justify-end p-7">
                    <span className="mb-4 grid h-12 w-12 place-items-center rounded-full border border-gold/60 bg-black/40 text-gold backdrop-blur transition group-hover:bg-gold group-hover:text-ink">
                      <Icon />
                    </span>
                    <h3 className="font-display text-3xl font-semibold text-white">{x.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/70">{x.text}</p>
                    <a
                      href={waLink(content.business.whatsapp, `Hi THE VIBE-X, I'd like to plan a ${x.title}. Please share details.`)}
                      target="_blank" rel="noopener noreferrer"
                      className="mt-5 inline-flex max-h-0 items-center gap-2 overflow-hidden text-sm font-semibold uppercase tracking-widest text-gold opacity-0 transition-all duration-500 group-hover:max-h-10 group-hover:opacity-100 max-lg:max-h-10 max-lg:opacity-100"
                    >
                      <WhatsApp width={16} /> Plan this
                    </a>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
