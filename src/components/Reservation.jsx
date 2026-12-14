import { useState } from 'react'
import { useContent } from '../context/ContentContext'
import Reveal from './Reveal'
import { Calendar, Clock, Users, Phone, WhatsApp } from './Icons'
import { clean, isIndianMobile, waLink, telLink } from '../utils'

const today = () => {
  const d = new Date()
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 10)
}
const fmtDate = (s) => (s ? new Date(s + 'T00:00').toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) : '')
const fmtTime = (s) => {
  if (!s) return ''
  const [h, m] = s.split(':').map(Number)
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`
}

const empty = { name: '', mobile: '', date: '', time: '', guests: '2', request: '', website: '' }

export default function Reservation() {
  const { content } = useContent()
  const { business } = content
  const [f, setF] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const set = (k) => (e) => {
    setF({ ...f, [k]: e.target.value })
    if (errors[k]) setErrors({ ...errors, [k]: undefined })
  }

  const validate = () => {
    const e = {}
    const name = clean(f.name, 60)
    if (name.length < 2) e.name = 'Please enter your name'
    else if (!/^[\p{L} .'-]+$/u.test(name)) e.name = 'Name can contain letters only'
    if (!isIndianMobile(f.mobile)) e.mobile = 'Enter a valid 10-digit mobile number'
    if (!f.date) e.date = 'Choose a date'
    else if (f.date < today()) e.date = 'Date cannot be in the past'
    if (!f.time) e.time = 'Choose a time'
    else if (f.date === today()) {
      const now = new Date()
      const [h, m] = f.time.split(':').map(Number)
      if (h * 60 + m < now.getHours() * 60 + now.getMinutes()) e.time = 'This time has already passed'
    }
    if (!f.guests) e.guests = 'Select guests'
    return e
  }

  const submit = (ev) => {
    ev.preventDefault()
    if (f.website) return // honeypot – bots fill hidden field
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) return

    const msg = [
      `*New Table Booking – ${business.fullName}*`,
      ``,
      `👤 Name: ${clean(f.name, 60)}`,
      `📱 Mobile: ${clean(f.mobile, 15)}`,
      `📅 Date: ${fmtDate(f.date)}`,
      `⏰ Time: ${fmtTime(f.time)}`,
      `👥 Guests: ${clean(f.guests, 5)}`,
      f.request.trim() ? `📝 Special Request: ${clean(f.request, 300)}` : null,
      ``,
      `Please confirm my reservation. Thank you!`,
    ].filter((x) => x !== null).join('\n')

    const url = waLink(business.whatsapp, msg)
    const w = window.open(url, '_blank', 'noopener,noreferrer')
    if (!w) window.location.href = url
    setSent(true)
    setF(empty)
  }

  const Err = ({ k }) => (errors[k] ? <p className="mt-1 text-xs text-red-400" role="alert">{errors[k]}</p> : null)

  return (
    <section id="reservation" className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-gold/5 blur-3xl" />
      <div className="container-x relative grid gap-12 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Reveal><p className="eyebrow">Reservations</p></Reveal>
          <Reveal delay={100}><h2 className="title mt-3">Book Your <span className="gold-text">Table</span></h2></Reveal>
          <Reveal delay={150}><div className="my-6 h-px w-24 bg-gradient-to-r from-gold to-transparent" /></Reveal>
          <Reveal delay={200}>
            <p className="leading-relaxed text-white/65">
              Reserve your rooftop spot in seconds. Fill in the form and your booking request opens on WhatsApp – our team will confirm it right away.
            </p>
          </Reveal>
          <Reveal delay={300} className="mt-8 space-y-4">
            {[
              [Clock, 'Timings', business.hours],
              [Phone, 'Call for bookings', business.phone, telLink(business.phone)],
              [WhatsApp, 'WhatsApp', 'Chat with us instantly', waLink(business.whatsapp, 'Hi THE VIBE-X!')],
            ].map(([Icon, t, v, href]) => (
              <div key={t} className="flex items-center gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-gold/40 text-gold"><Icon /></span>
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/45">{t}</p>
                  {href ? <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="text-white hover:text-gold">{v}</a> : <p className="text-white">{v}</p>}
                </div>
              </div>
            ))}
          </Reveal>
        </div>

        <Reveal delay={150} className="lg:col-span-3">
          <form onSubmit={submit} noValidate className="card relative p-6 sm:p-10">
            <div className="absolute -top-px left-10 right-10 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
            {sent && (
              <div className="mb-6 rounded-xl border border-green-500/40 bg-green-500/10 p-4 text-sm text-green-300" role="status">
                ✓ WhatsApp opened with your booking details. Just tap <b>Send</b> – we’ll confirm your table shortly.
              </div>
            )}
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="r-name">Customer Name *</label>
                <input id="r-name" className="input" value={f.name} onChange={set('name')} maxLength={60} autoComplete="name" placeholder="Your full name" />
                <Err k="name" />
              </div>
              <div>
                <label className="label" htmlFor="r-mobile">Mobile Number *</label>
                <input id="r-mobile" className="input" value={f.mobile} onChange={set('mobile')} maxLength={15} inputMode="tel" autoComplete="tel" placeholder="98XXXXXXXX" />
                <Err k="mobile" />
              </div>
              <div>
                <label className="label" htmlFor="r-date"><Calendar width={12} className="mr-1 inline" />Date *</label>
                <input id="r-date" type="date" min={today()} className="input [color-scheme:dark]" value={f.date} onChange={set('date')} />
                <Err k="date" />
              </div>
              <div>
                <label className="label" htmlFor="r-time"><Clock width={12} className="mr-1 inline" />Time *</label>
                <input id="r-time" type="time" className="input [color-scheme:dark]" value={f.time} onChange={set('time')} />
                <Err k="time" />
              </div>
              <div className="sm:col-span-2">
                <label className="label" htmlFor="r-guests"><Users width={12} className="mr-1 inline" />Number of Guests *</label>
                <select id="r-guests" className="input" value={f.guests} onChange={set('guests')}>
                  {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>)}
                  <option value="20+">20+ Guests (Party / Event)</option>
                </select>
                <Err k="guests" />
              </div>
              <div className="sm:col-span-2">
                <label className="label" htmlFor="r-req">Special Request</label>
                <textarea id="r-req" rows={3} maxLength={300} className="input resize-none" value={f.request} onChange={set('request')} placeholder="Birthday decoration, window seat, anniversary cake…" />
                <p className="mt-1 text-right text-[11px] text-white/30">{f.request.length}/300</p>
              </div>
              {/* honeypot */}
              <input type="text" name="website" value={f.website} onChange={set('website')} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
            </div>
            <button type="submit" className="btn-gold mt-6 w-full !py-4 text-base">
              <WhatsApp width={20} /> Book Your Table
            </button>
            <p className="mt-3 text-center text-xs text-white/40">Your booking is confirmed once our team replies on WhatsApp.</p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
