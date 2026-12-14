import { useState } from 'react'
import { useContent } from '../context/ContentContext'
import Reveal, { SectionHeading } from './Reveal'
import { Phone, Pin, WhatsApp, Clock } from './Icons'
import { clean, isIndianMobile, telLink, waLink, directionsLink, mapEmbed } from '../utils'

export default function Contact() {
  const { content } = useContent()
  const { business } = content
  const [f, setF] = useState({ name: '', mobile: '', message: '' })
  const [err, setErr] = useState({})
  const [done, setDone] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const x = {}
    if (clean(f.name, 60).length < 2) x.name = 'Please enter your name'
    if (!isIndianMobile(f.mobile)) x.mobile = 'Enter a valid 10-digit mobile number'
    if (clean(f.message, 500).length < 5) x.message = 'Please write a short message'
    setErr(x)
    if (Object.keys(x).length) return
    const msg = `*Enquiry – ${business.fullName}*\n\n👤 ${clean(f.name, 60)}\n📱 ${clean(f.mobile, 15)}\n\n${clean(f.message, 500)}`
    const url = waLink(business.whatsapp, msg)
    if (!window.open(url, '_blank', 'noopener,noreferrer')) window.location.href = url
    setDone(true)
    setF({ name: '', mobile: '', message: '' })
  }

  const actions = [
    { icon: Phone, label: 'Call Now', href: telLink(business.phone) },
    { icon: WhatsApp, label: 'WhatsApp', href: waLink(business.whatsapp, 'Hi THE VIBE-X!'), ext: true },
    { icon: Pin, label: 'Directions', href: directionsLink(business.mapQuery), ext: true },
  ]

  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading eyebrow="Find Us" title="Contact & Location" text="Right above the city, near Tapovan Circle, Chandkheda." />

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <Reveal className="space-y-6">
            <div className="card p-7">
              <h3 className="font-display text-2xl text-gold">{business.fullName}</h3>
              <ul className="mt-5 space-y-4 text-white/75">
                <li className="flex gap-3"><Pin className="mt-0.5 shrink-0 text-gold" /><span>{business.address}</span></li>
                <li className="flex gap-3"><Phone className="shrink-0 text-gold" /><a href={telLink(business.phone)} className="hover:text-gold">{business.phone}</a></li>
                <li className="flex gap-3"><Clock className="shrink-0 text-gold" /><span>{business.hours}</span></li>
              </ul>
              <div className="mt-6 grid grid-cols-3 gap-3">
                {actions.map(({ icon: Icon, label, href, ext }) => (
                  <a key={label} href={href} target={ext ? '_blank' : undefined} rel="noopener noreferrer" className="flex flex-col items-center gap-2 rounded-xl border border-gold/25 py-4 text-xs font-semibold uppercase tracking-wider text-gold transition hover:bg-gold hover:text-ink">
                    <Icon /> {label}
                  </a>
                ))}
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-gold/20">
              <iframe
                title="THE VIBE-X location on Google Maps"
                src={mapEmbed(business.mapQuery)}
                className="h-72 w-full grayscale-[60%] invert-[90%] hue-rotate-180 transition duration-700 hover:filter-none"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>

          <Reveal delay={150}>
            <form onSubmit={submit} noValidate className="card h-full p-7 sm:p-10">
              <h3 className="font-display text-3xl text-white">Send us a message</h3>
              <p className="mt-2 text-sm text-white/55">Questions, party bookings or feedback – we reply on WhatsApp.</p>
              {done && <p className="mt-5 rounded-xl border border-green-500/40 bg-green-500/10 p-3 text-sm text-green-300" role="status">✓ WhatsApp opened – tap Send to reach us.</p>}
              <div className="mt-6 space-y-5">
                <div>
                  <label className="label" htmlFor="c-name">Your Name *</label>
                  <input id="c-name" className="input" maxLength={60} value={f.name} onChange={set('name')} autoComplete="name" />
                  {err.name && <p className="mt-1 text-xs text-red-400">{err.name}</p>}
                </div>
                <div>
                  <label className="label" htmlFor="c-mobile">Mobile Number *</label>
                  <input id="c-mobile" className="input" maxLength={15} inputMode="tel" value={f.mobile} onChange={set('mobile')} autoComplete="tel" />
                  {err.mobile && <p className="mt-1 text-xs text-red-400">{err.mobile}</p>}
                </div>
                <div>
                  <label className="label" htmlFor="c-msg">Message *</label>
                  <textarea id="c-msg" rows={5} maxLength={500} className="input resize-none" value={f.message} onChange={set('message')} />
                  {err.message && <p className="mt-1 text-xs text-red-400">{err.message}</p>}
                </div>
                <button className="btn-gold w-full"><WhatsApp width={18} /> Send Message</button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
