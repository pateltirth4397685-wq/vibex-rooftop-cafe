import { useState } from 'react'
import { useContent } from '../context/ContentContext'
import { SectionHeading } from './Reveal'
import Reveal from './Reveal'
import { WhatsApp } from './Icons'
import { onImgError, waLink } from '../utils'

function VegMark({ veg }) {
  if (veg === undefined || veg === null || veg === '') return null
  const c = veg ? 'border-green-500 after:bg-green-500' : 'border-red-500 after:bg-red-500'
  return <span title={veg ? 'Veg' : 'Non-veg'} className={`relative inline-block h-3.5 w-3.5 shrink-0 border ${c} after:absolute after:left-1/2 after:top-1/2 after:h-1.5 after:w-1.5 after:-translate-x-1/2 after:-translate-y-1/2 after:rounded-full`} />
}

export default function Menu() {
  const { content } = useContent()
  const cats = content.menuCategories
  const [active, setActive] = useState(cats[0]?.id)
  const items = content.menu[active] || []
  const cat = cats.find((c) => c.id === active)

  return (
    <section id="menu" className="relative bg-ink-900 py-24 sm:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <div className="container-x">
        <SectionHeading eyebrow="Taste the Moment" title="Our Menu" text="From sizzling starters to handcrafted mocktails – pick a category to explore." />

        {/* Category cards */}
        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {cats.map((c, i) => (
            <Reveal key={c.id} delay={(i % 5) * 70}>
              <button
                onClick={() => setActive(c.id)}
                aria-pressed={active === c.id}
                className={`group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl border text-left transition-all duration-500 ${
                  active === c.id ? 'border-gold shadow-[0_0_30px_rgba(212,175,55,0.35)]' : 'border-white/10 hover:border-gold/50'
                }`}
              >
                <img src={c.image} alt={c.name} loading="lazy" onError={onImgError} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                <span className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition ${active === c.id ? 'from-black/80' : ''}`} />
                <span className="absolute inset-x-0 bottom-0 p-4">
                  <span className={`block font-display text-xl font-semibold sm:text-2xl ${active === c.id ? 'text-gold' : 'text-white'}`}>{c.name}</span>
                  <span className="text-[10px] uppercase tracking-widest text-white/50">{(content.menu[c.id] || []).length ? `${content.menu[c.id].length} items` : 'View'}</span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        {/* Items */}
        <div className="mt-14">
          <div className="mb-8 flex items-center gap-4">
            <h3 className="font-display text-3xl text-gold">{cat?.name}</h3>
            <span className="h-px flex-1 bg-gradient-to-r from-gold/40 to-transparent" />
          </div>

          {items.length === 0 ? (
            <div className="card mx-auto max-w-2xl p-10 text-center">
              <p className="font-display text-2xl text-white">Our {cat?.name} menu is being updated</p>
              <p className="mt-3 text-white/60">Ask us for today’s {cat?.name.toLowerCase()} specials and prices on WhatsApp.</p>
              <a href={waLink(content.business.whatsapp, `Hi THE VIBE-X, please share your ${cat?.name} menu.`)} target="_blank" rel="noopener noreferrer" className="btn-gold mt-6">
                <WhatsApp width={18} /> Ask for the Menu
              </a>
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {items.map((it, i) => (
                <Reveal key={it.id || i} delay={(i % 2) * 80}>
                  <article className="card group flex gap-4 overflow-hidden p-3 transition hover:border-gold/50 sm:p-4">
                    {it.image && (
                      <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl sm:h-28 sm:w-28">
                        <img src={it.image} alt={it.name} loading="lazy" onError={onImgError} className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
                      </div>
                    )}
                    <div className="flex min-w-0 flex-1 flex-col justify-center">
                      <div className="flex items-baseline gap-2">
                        <VegMark veg={it.veg} />
                        <h4 className="truncate font-display text-xl font-semibold text-white">{it.name}</h4>
                        <span className="mx-1 hidden flex-1 border-b border-dotted border-white/20 sm:block" />
                        {it.price && <span className="ml-auto shrink-0 font-semibold text-gold">₹{String(it.price).replace(/^₹/, '')}</span>}
                      </div>
                      {it.description && <p className="mt-1.5 line-clamp-2 text-sm text-white/55">{it.description}</p>}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
