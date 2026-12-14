import { useEffect, useState } from 'react'
import { useContent } from '../context/ContentContext'
import { Menu as MenuIcon, Close, Phone } from './Icons'
import { telLink } from '../utils'

const links = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Menu', '#menu'],
  ['Experiences', '#experiences'],
  ['Gallery', '#gallery'],
  ['Reviews', '#reviews'],
  ['Contact', '#contact'],
]

export function Logo({ className = '' }) {
  return (
    <a href="#home" className={`group flex items-center gap-3 ${className}`} aria-label="THE VIBE-X home">
      <span className="grid h-11 w-11 place-items-center rounded-full border border-gold/60 font-display text-lg font-bold text-gold transition group-hover:bg-gold group-hover:text-ink">
        VX
      </span>
      <span className="leading-tight">
        <span className="block font-display text-xl font-bold tracking-wider text-white">
          THE <span className="text-gold">VIBE-X</span>
        </span>
        <span className="block text-[10px] uppercase tracking-[0.25em] text-white/50">Rooftop Restro &amp; Cafe</span>
      </span>
    </a>
  )
}

export default function Navbar() {
  const { content } = useContent()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'border-b border-gold/10 bg-ink/90 py-3 backdrop-blur-xl' : 'bg-transparent py-5'
      }`}
    >
      <nav className="container-x flex items-center justify-between" aria-label="Main">
        <Logo />
        <ul className="hidden items-center gap-7 lg:flex">
          {links.map(([label, href]) => (
            <li key={href}>
              <a href={href} className="relative text-sm font-medium uppercase tracking-widest text-white/80 transition hover:text-gold after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all hover:after:w-full">
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="hidden items-center gap-3 lg:flex">
          <a href={telLink(content.business.phone)} className="text-gold transition hover:text-gold-light" aria-label="Call us">
            <Phone />
          </a>
          <a href="#reservation" className="btn-gold !px-5 !py-2.5 !text-xs">Book a Table</a>
        </div>
        <button className="text-gold lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
          <MenuIcon width={28} height={28} />
        </button>
      </nav>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-50 lg:hidden ${open ? '' : 'pointer-events-none'}`}>
        <div className={`absolute inset-0 bg-black/70 transition-opacity ${open ? 'opacity-100' : 'opacity-0'}`} onClick={() => setOpen(false)} />
        <aside className={`absolute right-0 top-0 flex h-full w-80 max-w-[85%] flex-col bg-ink-900 p-7 shadow-2xl transition-transform duration-500 ${open ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex items-center justify-between">
            <span className="font-display text-2xl text-gold">Menu</span>
            <button onClick={() => setOpen(false)} className="text-gold" aria-label="Close menu"><Close width={28} height={28} /></button>
          </div>
          <ul className="mt-10 space-y-1">
            {links.map(([label, href]) => (
              <li key={href}>
                <a href={href} onClick={() => setOpen(false)} className="block border-b border-white/5 py-3.5 font-display text-2xl text-white/90 transition hover:pl-2 hover:text-gold">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-auto space-y-3">
            <a href="#reservation" onClick={() => setOpen(false)} className="btn-gold w-full">Book a Table</a>
            <a href={telLink(content.business.phone)} className="btn-outline w-full"><Phone width={16} /> {content.business.phone}</a>
          </div>
        </aside>
      </div>
    </header>
  )
}
