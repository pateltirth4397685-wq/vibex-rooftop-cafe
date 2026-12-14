import { useContent } from '../context/ContentContext'
import { Logo } from './Navbar'
import { Instagram, Facebook, Youtube, WhatsApp, Star, Phone, Pin } from './Icons'
import { telLink, waLink } from '../utils'

export default function Footer() {
  const { content } = useContent()
  const { business, social, menuCategories } = content
  const socials = [
    [Instagram, social.instagram, 'Instagram'],
    [Facebook, social.facebook, 'Facebook'],
    [Youtube, social.youtube, 'YouTube'],
    [WhatsApp, waLink(business.whatsapp), 'WhatsApp'],
  ].filter(([, href]) => href)

  return (
    <footer className="relative border-t border-gold/15 bg-black pt-20">
      <div className="container-x grid gap-12 pb-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-5 text-sm leading-relaxed text-white/55">Where great food meets rooftop views – Chandkheda’s destination for celebrations, dates and evenings with friends.</p>
          <a href={social.googleReviews} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm text-white/80 hover:text-gold">
            <Star width={16} className="text-gold" /> <b className="text-gold">{business.rating}/5</b> on Google · {business.reviewCount} reviews
          </a>
          <div className="mt-6 flex gap-3">
            {socials.map(([Icon, href, label]) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid h-10 w-10 place-items-center rounded-full border border-gold/30 text-gold transition hover:bg-gold hover:text-ink">
                <Icon width={18} height={18} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="eyebrow">Quick Links</h4>
          <ul className="mt-5 space-y-2.5 text-sm text-white/60">
            {[['Home', '#home'], ['About Us', '#about'], ['Experiences', '#experiences'], ['Gallery', '#gallery'], ['Book a Table', '#reservation'], ['Reviews', '#reviews'], ['Contact', '#contact']].map(([l, h]) => (
              <li key={h}><a href={h} className="transition hover:pl-1 hover:text-gold">{l}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="eyebrow">Our Menu</h4>
          <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-white/60">
            {menuCategories.map((c) => (
              <li key={c.id}><a href="#menu" className="transition hover:text-gold">{c.name}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="eyebrow">Contact</h4>
          <ul className="mt-5 space-y-4 text-sm text-white/60">
            <li className="flex gap-3"><Pin width={18} className="mt-0.5 shrink-0 text-gold" />{business.address}</li>
            <li className="flex gap-3"><Phone width={18} className="shrink-0 text-gold" /><a href={telLink(business.phone)} className="hover:text-gold">{business.phone}</a></li>
          </ul>
          <a href="#reservation" className="btn-gold mt-6 !px-5 !py-3 !text-xs">Reserve Now</a>
        </div>
      </div>
      <div className="border-t border-white/10 py-6">
        <div className="container-x flex flex-col items-center justify-between gap-2 text-xs text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} {business.fullName}. All rights reserved.</p>
          <p>Chandkheda, Ahmedabad, Gujarat</p>
        </div>
      </div>
    </footer>
  )
}
