import { useEffect, useState } from 'react'
import { useContent } from '../context/ContentContext'
import { WhatsApp, Phone, Calendar } from './Icons'
import { telLink, waLink } from '../utils'

export default function FloatingButtons() {
  const { content } = useContent()
  const { business } = content
  const [show, setShow] = useState(false)
  useEffect(() => {
    const f = () => setShow(window.scrollY > 500)
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])

  return (
    <>
      {/* Desktop/tablet floating WhatsApp */}
      <a
        href={waLink(business.whatsapp, 'Hi THE VIBE-X! I have a question.')}
        target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-40 hidden h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_8px_30px_rgba(37,211,102,0.5)] transition hover:scale-110 sm:grid"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30" />
        <WhatsApp width={28} height={28} className="relative" />
      </a>

      {/* Mobile sticky action bar */}
      <div className={`fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-gold/20 bg-ink/95 backdrop-blur-xl transition-transform duration-500 sm:hidden ${show ? 'translate-y-0' : 'translate-y-full'}`}>
        <a href={telLink(business.phone)} className="flex flex-col items-center gap-1 py-3 text-[11px] uppercase tracking-wider text-gold"><Phone width={20} /> Call</a>
        <a href="#reservation" className="flex flex-col items-center gap-1 bg-gradient-to-r from-gold-dark to-gold py-3 text-[11px] font-semibold uppercase tracking-wider text-ink"><Calendar width={20} /> Book</a>
        <a href={waLink(business.whatsapp, 'Hi THE VIBE-X!')} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1 py-3 text-[11px] uppercase tracking-wider text-[#25D366]"><WhatsApp width={20} /> WhatsApp</a>
      </div>
    </>
  )
}
