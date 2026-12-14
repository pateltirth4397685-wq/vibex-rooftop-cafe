import { useCallback, useEffect, useState } from 'react'
import { useContent } from '../context/ContentContext'
import Reveal, { SectionHeading } from './Reveal'
import { Close, ChevronL, ChevronR } from './Icons'
import { onImgError } from '../utils'

export default function Gallery() {
  const { content } = useContent()
  const imgs = content.gallery
  const [idx, setIdx] = useState(null)

  const close = () => setIdx(null)
  const go = useCallback((d) => setIdx((i) => (i + d + imgs.length) % imgs.length), [imgs.length])

  useEffect(() => {
    if (idx === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [idx, go])

  // touch swipe
  const [tx, setTx] = useState(null)

  const spans = ['md:row-span-2', '', '', 'md:col-span-2', '', 'md:row-span-2', '', '']

  return (
    <section id="gallery" className="bg-ink-900 py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading eyebrow="Gallery" title="The VIBE in Pictures" text="Golden evenings, city lights and plates worth sharing." />
        <div className="mt-14 grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] md:grid-cols-4 md:gap-4">
          {imgs.map((g, i) => (
            <Reveal key={g.src + i} delay={(i % 4) * 70} className={spans[i % spans.length]}>
              <button onClick={() => setIdx(i)} className="group relative h-full w-full overflow-hidden rounded-2xl border border-white/5" aria-label={`Open image: ${g.caption}`}>
                <img src={g.src} alt={g.caption} loading="lazy" onError={onImgError} className="h-full w-full object-cover transition duration-700 group-hover:scale-110 group-hover:rotate-1" />
                <span className="absolute inset-0 flex items-end bg-gradient-to-t from-black/85 via-transparent to-transparent p-4 opacity-0 transition duration-500 group-hover:opacity-100">
                  <span className="translate-y-3 font-display text-lg text-gold transition duration-500 group-hover:translate-y-0">{g.caption}</span>
                </span>
                <span className="absolute inset-3 rounded-xl border border-gold/0 transition duration-500 group-hover:border-gold/50" />
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {idx !== null && (
        <div
          role="dialog" aria-modal="true" aria-label="Image viewer"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 p-4 backdrop-blur"
          onClick={close}
          onTouchStart={(e) => setTx(e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (tx === null) return
            const d = e.changedTouches[0].clientX - tx
            if (Math.abs(d) > 50) go(d < 0 ? 1 : -1)
            setTx(null)
          }}
        >
          <button className="absolute right-5 top-5 text-white/80 hover:text-gold" onClick={close} aria-label="Close"><Close width={32} height={32} /></button>
          <button className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full p-2 text-white/70 hover:bg-white/10 hover:text-gold sm:left-6" onClick={(e) => { e.stopPropagation(); go(-1) }} aria-label="Previous"><ChevronL width={36} height={36} /></button>
          <figure className="max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <img src={imgs[idx].src} alt={imgs[idx].caption} onError={onImgError} className="max-h-[80vh] w-auto rounded-xl object-contain shadow-2xl" />
            <figcaption className="mt-4 text-center font-display text-xl text-gold">
              {imgs[idx].caption} <span className="ml-2 font-sans text-xs text-white/40">{idx + 1} / {imgs.length}</span>
            </figcaption>
          </figure>
          <button className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-2 text-white/70 hover:bg-white/10 hover:text-gold sm:right-6" onClick={(e) => { e.stopPropagation(); go(1) }} aria-label="Next"><ChevronR width={36} height={36} /></button>
        </div>
      )}
    </section>
  )
}
