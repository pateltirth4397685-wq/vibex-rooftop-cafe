import { useEffect, useRef, useState } from 'react'
import { useContent } from '../context/ContentContext'
import { onImgError } from '../utils'

// Default admin password: vibex@admin
// To change it, put the SHA-256 hash of your new password here
// (e.g. run:  node -e "console.log(require('crypto').createHash('sha256').update('NEWPASS').digest('hex'))" )
const PASSWORD_HASH = '8a5463ef720f734ccf747284f7d6d4abd23d74dfbd9c186e6fc0ab4122fc2147'
const SESSION_KEY = 'vibex-admin-ok'

async function sha256(s) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s))
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

// Resize an uploaded photo so it fits in browser storage.
function fileToDataUrl(file, max = 1400) {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) return reject(new Error('Please choose an image file'))
    const img = new Image()
    const url = URL.createObjectURL(file)
    img.onload = () => {
      const scale = Math.min(1, max / Math.max(img.width, img.height))
      const c = document.createElement('canvas')
      c.width = Math.round(img.width * scale)
      c.height = Math.round(img.height * scale)
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
      URL.revokeObjectURL(url)
      resolve(c.toDataURL('image/jpeg', 0.78))
    }
    img.onerror = reject
    img.src = url
  })
}

const uid = () => Math.random().toString(36).slice(2, 9)

function Field({ label, value, onChange, textarea, type = 'text', placeholder }) {
  const C = textarea ? 'textarea' : 'input'
  return (
    <label className="block">
      <span className="label">{label}</span>
      <C type={type} rows={textarea ? 4 : undefined} className="input" value={value ?? ''} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
    </label>
  )
}

function ImageField({ label, value, onChange }) {
  const ref = useRef()
  const [err, setErr] = useState('')
  return (
    <div>
      <span className="label">{label}</span>
      <div className="flex gap-3">
        {value ? <img src={value} alt="" onError={onImgError} className="h-14 w-14 shrink-0 rounded-lg object-cover" /> : <div className="h-14 w-14 shrink-0 rounded-lg bg-ink-600" />}
        <div className="flex-1 space-y-2">
          <input className="input !py-2" value={value?.startsWith('data:') ? '(uploaded photo)' : value || ''} placeholder="Image URL or /images/photo.jpg" onChange={(e) => onChange(e.target.value)} />
          <div className="flex gap-2">
            <button type="button" onClick={() => ref.current.click()} className="rounded-lg border border-gold/40 px-3 py-1.5 text-xs text-gold hover:bg-gold hover:text-ink">Upload photo</button>
            {value && <button type="button" onClick={() => onChange('')} className="rounded-lg border border-white/20 px-3 py-1.5 text-xs text-white/60 hover:text-white">Remove</button>}
          </div>
          {err && <p className="text-xs text-red-400">{err}</p>}
        </div>
      </div>
      <input ref={ref} type="file" accept="image/*" className="hidden" onChange={async (e) => {
        const f = e.target.files?.[0]
        e.target.value = ''
        if (!f) return
        try { setErr(''); onChange(await fileToDataUrl(f)) } catch (x) { setErr(x.message || 'Could not read image') }
      }} />
    </div>
  )
}

function Login({ onOk }) {
  const [p, setP] = useState('')
  const [err, setErr] = useState('')
  return (
    <div className="grid min-h-screen place-items-center bg-ink p-5">
      <form className="card w-full max-w-sm p-8" onSubmit={async (e) => {
        e.preventDefault()
        if ((await sha256(p)) === PASSWORD_HASH) { sessionStorage.setItem(SESSION_KEY, '1'); onOk() } else setErr('Wrong password')
      }}>
        <h1 className="font-display text-3xl text-gold">Admin Login</h1>
        <p className="mt-1 text-sm text-white/50">THE VIBE-X website editor</p>
        <input type="password" autoFocus className="input mt-6" placeholder="Password" value={p} onChange={(e) => setP(e.target.value)} />
        {err && <p className="mt-2 text-xs text-red-400">{err}</p>}
        <button className="btn-gold mt-5 w-full">Login</button>
        <a href="#" className="mt-4 block text-center text-xs text-white/40 hover:text-gold">← Back to website</a>
      </form>
    </div>
  )
}

const TABS = ['Business', 'Hero & About', 'Menu', 'Gallery', 'Experiences', 'Reviews', 'Social Links', 'Publish']

export default function Admin() {
  const { content, save, resetDraft, hasDraft } = useContent()
  const [ok, setOk] = useState(() => sessionStorage.getItem(SESSION_KEY) === '1')
  const [tab, setTab] = useState('Menu')
  const [d, setD] = useState(content)
  const [cat, setCat] = useState(content.menuCategories[0].id)
  const [msg, setMsg] = useState('')
  const dirty = JSON.stringify(d) !== JSON.stringify(content)

  useEffect(() => setD(content), [content])
  useEffect(() => { document.title = 'Admin · THE VIBE-X' }, [])

  if (!ok) return <Login onOk={() => setOk(true)} />

  const up = (path, val) => {
    setD((prev) => {
      const next = structuredClone(prev)
      let o = next
      for (let i = 0; i < path.length - 1; i++) o = o[path[i]]
      o[path[path.length - 1]] = val
      return next
    })
  }
  const flash = (m) => { setMsg(m); setTimeout(() => setMsg(''), 3000) }
  const doSave = () => {
    try { save(d); flash('Saved ✓ – changes are live in this browser. Use “Publish” to make them live for everyone.') }
    catch { flash('Could not save – storage is full. Use smaller photos or image links.') }
  }
  const download = () => {
    const blob = new Blob([JSON.stringify(d, null, 2)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'content.json'
    a.click()
    URL.revokeObjectURL(a.href)
  }
  const importFile = (file) => {
    const r = new FileReader()
    r.onload = () => {
      try { const j = JSON.parse(r.result); if (!j.business) throw 0; setD(j); flash('Imported – click Save to apply.') }
      catch { flash('That file is not a valid content.json') }
    }
    r.readAsText(file)
  }

  const items = d.menu[cat] || []
  const listOps = (path, list) => ({
    set: (i, k, v) => { const n = [...list]; n[i] = { ...n[i], [k]: v }; up(path, n) },
    del: (i) => window.confirm('Delete this item?') && up(path, list.filter((_, j) => j !== i)),
    move: (i, dir) => { const j = i + dir; if (j < 0 || j >= list.length) return; const n = [...list]; [n[i], n[j]] = [n[j], n[i]]; up(path, n) },
    add: (obj) => up(path, [...list, obj]),
  })
  const RowTools = ({ ops, i }) => (
    <div className="flex gap-1 text-xs">
      <button type="button" onClick={() => ops.move(i, -1)} className="rounded border border-white/15 px-2 py-1 text-white/60 hover:text-gold" aria-label="Move up">↑</button>
      <button type="button" onClick={() => ops.move(i, 1)} className="rounded border border-white/15 px-2 py-1 text-white/60 hover:text-gold" aria-label="Move down">↓</button>
      <button type="button" onClick={() => ops.del(i)} className="rounded border border-red-500/40 px-2 py-1 text-red-400 hover:bg-red-500 hover:text-white">Delete</button>
    </div>
  )

  return (
    <div className="min-h-screen bg-ink text-white">
      <header className="sticky top-0 z-30 border-b border-gold/20 bg-ink-900/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-5 py-4">
          <h1 className="font-display text-2xl text-gold">VIBE-X Admin</h1>
          {dirty && <span className="rounded-full bg-amber-500/20 px-3 py-1 text-xs text-amber-300">Unsaved changes</span>}
          <div className="ml-auto flex gap-2">
            <a href="#" target="_blank" rel="noopener" onClick={(e) => { e.preventDefault(); window.open(location.pathname, '_blank') }} className="rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-wider text-white/70 hover:text-white">View site</a>
            <button onClick={doSave} disabled={!dirty} className="btn-gold !px-5 !py-2 !text-xs disabled:opacity-40">Save</button>
            <button onClick={() => { sessionStorage.removeItem(SESSION_KEY); location.hash = '' }} className="rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-wider text-white/60 hover:text-white">Logout</button>
          </div>
        </div>
        <nav className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-5 pb-3">
          {TABS.map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`shrink-0 rounded-full px-4 py-2 text-xs uppercase tracking-wider transition ${tab === t ? 'bg-gold text-ink' : 'text-white/60 hover:text-gold'}`}>{t}</button>
          ))}
        </nav>
      </header>

      {msg && <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full border border-gold/40 bg-ink-800 px-5 py-3 text-sm text-gold shadow-xl">{msg}</div>}

      <main className="mx-auto max-w-6xl space-y-6 px-5 py-8">
        {tab === 'Business' && (
          <div className="card grid gap-5 p-6 sm:grid-cols-2">
            <Field label="Short name" value={d.business.name} onChange={(v) => up(['business', 'name'], v)} />
            <Field label="Full business name" value={d.business.fullName} onChange={(v) => up(['business', 'fullName'], v)} />
            <Field label="Phone (display)" value={d.business.phone} onChange={(v) => up(['business', 'phone'], v)} />
            <Field label="WhatsApp number (91XXXXXXXXXX)" value={d.business.whatsapp} onChange={(v) => up(['business', 'whatsapp'], v.replace(/\D/g, ''))} />
            <Field label="Google rating" value={d.business.rating} onChange={(v) => up(['business', 'rating'], v)} />
            <Field label="Review count" value={d.business.reviewCount} onChange={(v) => up(['business', 'reviewCount'], v)} />
            <Field label="Opening hours" value={d.business.hours} onChange={(v) => up(['business', 'hours'], v)} />
            <Field label="Tagline" value={d.business.tagline} onChange={(v) => up(['business', 'tagline'], v)} />
            <div className="sm:col-span-2"><Field textarea label="Address" value={d.business.address} onChange={(v) => up(['business', 'address'], v)} /></div>
            <div className="sm:col-span-2"><Field label="Google Maps search text (for map & directions)" value={d.business.mapQuery} onChange={(v) => up(['business', 'mapQuery'], v)} /></div>
          </div>
        )}

        {tab === 'Hero & About' && (
          <div className="card space-y-5 p-6">
            <Field label="Hero heading" value={d.hero.heading} onChange={(v) => up(['hero', 'heading'], v)} />
            <Field textarea label="Hero subheading" value={d.hero.subheading} onChange={(v) => up(['hero', 'subheading'], v)} />
            <ImageField label="Hero background image" value={d.hero.image} onChange={(v) => up(['hero', 'image'], v)} />
            <hr className="border-white/10" />
            <Field label="About title" value={d.about.title} onChange={(v) => up(['about', 'title'], v)} />
            <Field textarea label="About text" value={d.about.text} onChange={(v) => up(['about', 'text'], v)} />
            <div className="grid gap-5 sm:grid-cols-2">
              <ImageField label="About main image" value={d.about.image} onChange={(v) => up(['about', 'image'], v)} />
              <ImageField label="About small image" value={d.about.image2} onChange={(v) => up(['about', 'image2'], v)} />
            </div>
          </div>
        )}

        {tab === 'Menu' && (() => {
          const ops = listOps(['menu', cat], items)
          const ci = d.menuCategories.findIndex((c) => c.id === cat)
          return (
            <>
              <div className="flex flex-wrap gap-2">
                {d.menuCategories.map((c) => (
                  <button key={c.id} onClick={() => setCat(c.id)} className={`rounded-full border px-4 py-2 text-sm ${cat === c.id ? 'border-gold bg-gold/15 text-gold' : 'border-white/15 text-white/60'}`}>
                    {c.name} <span className="text-xs opacity-60">({(d.menu[c.id] || []).length})</span>
                  </button>
                ))}
              </div>
              <div className="card grid gap-5 p-6 sm:grid-cols-2">
                <Field label="Category name" value={d.menuCategories[ci].name} onChange={(v) => { const n = [...d.menuCategories]; n[ci] = { ...n[ci], name: v }; up(['menuCategories'], n) }} />
                <ImageField label="Category card image" value={d.menuCategories[ci].image} onChange={(v) => { const n = [...d.menuCategories]; n[ci] = { ...n[ci], image: v }; up(['menuCategories'], n) }} />
              </div>
              {items.map((it, i) => (
                <div key={it.id} className="card grid gap-4 p-5 sm:grid-cols-[1fr_1fr_140px]">
                  <Field label="Dish name" value={it.name} onChange={(v) => ops.set(i, 'name', v)} />
                  <Field label="Description" value={it.description} onChange={(v) => ops.set(i, 'description', v)} />
                  <Field label="Price (₹)" value={it.price} onChange={(v) => ops.set(i, 'price', v.replace(/[^\d./-]/g, ''))} />
                  <div className="sm:col-span-2"><ImageField label="Dish photo (optional)" value={it.image} onChange={(v) => ops.set(i, 'image', v)} /></div>
                  <div className="flex flex-col justify-between gap-3">
                    <label className="block"><span className="label">Type</span>
                      <select className="input !py-2" value={it.veg === true ? 'veg' : it.veg === false ? 'nonveg' : ''} onChange={(e) => ops.set(i, 'veg', e.target.value === 'veg' ? true : e.target.value === 'nonveg' ? false : '')}>
                        <option value="">Not shown</option><option value="veg">Veg</option><option value="nonveg">Non-veg</option>
                      </select>
                    </label>
                    <RowTools ops={ops} i={i} />
                  </div>
                </div>
              ))}
              <button onClick={() => ops.add({ id: uid(), name: '', description: '', price: '', image: '', veg: true })} className="btn-outline w-full">+ Add dish to {d.menuCategories[ci].name}</button>
            </>
          )
        })()}

        {tab === 'Gallery' && (() => {
          const ops = listOps(['gallery'], d.gallery)
          return (
            <>
              <div className="grid gap-4 md:grid-cols-2">
                {d.gallery.map((g, i) => (
                  <div key={i} className="card space-y-3 p-5">
                    <ImageField label={`Photo ${i + 1}`} value={g.src} onChange={(v) => ops.set(i, 'src', v)} />
                    <Field label="Caption" value={g.caption} onChange={(v) => ops.set(i, 'caption', v)} />
                    <RowTools ops={ops} i={i} />
                  </div>
                ))}
              </div>
              <button onClick={() => ops.add({ src: '', caption: '' })} className="btn-outline w-full">+ Add photo</button>
            </>
          )
        })()}

        {tab === 'Experiences' && (() => {
          const ops = listOps(['experiences'], d.experiences)
          return (
            <>
              {d.experiences.map((x, i) => (
                <div key={i} className="card grid gap-4 p-5 md:grid-cols-2">
                  <Field label="Title" value={x.title} onChange={(v) => ops.set(i, 'title', v)} />
                  <Field label="Text" value={x.text} onChange={(v) => ops.set(i, 'text', v)} />
                  <ImageField label="Image" value={x.image} onChange={(v) => ops.set(i, 'image', v)} />
                  <div className="flex items-end justify-end"><RowTools ops={ops} i={i} /></div>
                </div>
              ))}
              <button onClick={() => ops.add({ title: 'New Experience', text: '', image: '' })} className="btn-outline w-full">+ Add experience</button>
            </>
          )
        })()}

        {tab === 'Reviews' && (() => {
          const ops = listOps(['reviews'], d.reviews)
          return (
            <>
              <p className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-200">
                Add only <b>real reviews</b> copied from the cafe’s Google listing. Fake reviews break Google &amp; consumer-protection rules.
              </p>
              {d.reviews.map((r, i) => (
                <div key={i} className="card grid gap-4 p-5 md:grid-cols-[1fr_120px_1fr]">
                  <Field label="Reviewer name" value={r.name} onChange={(v) => ops.set(i, 'name', v)} />
                  <Field label="Stars (1-5)" type="number" value={r.rating} onChange={(v) => ops.set(i, 'rating', Math.max(1, Math.min(5, Number(v) || 5)))} />
                  <Field label="Date (e.g. 2 weeks ago)" value={r.date} onChange={(v) => ops.set(i, 'date', v)} />
                  <div className="md:col-span-3"><Field textarea label="Review text" value={r.text} onChange={(v) => ops.set(i, 'text', v)} /></div>
                  <div className="md:col-span-3 flex justify-end"><RowTools ops={ops} i={i} /></div>
                </div>
              ))}
              <button onClick={() => ops.add({ name: '', rating: 5, text: '', date: '' })} className="btn-outline w-full">+ Add verified Google review</button>
            </>
          )
        })()}

        {tab === 'Social Links' && (
          <div className="card grid gap-5 p-6 sm:grid-cols-2">
            <Field label="Instagram URL" value={d.social.instagram} onChange={(v) => up(['social', 'instagram'], v)} placeholder="https://instagram.com/…" />
            <Field label="Facebook URL" value={d.social.facebook} onChange={(v) => up(['social', 'facebook'], v)} placeholder="https://facebook.com/…" />
            <Field label="YouTube URL" value={d.social.youtube} onChange={(v) => up(['social', 'youtube'], v)} />
            <Field label="Google Reviews link" value={d.social.googleReviews} onChange={(v) => up(['social', 'googleReviews'], v)} />
            <p className="text-xs text-white/40 sm:col-span-2">Empty links are hidden from the footer.</p>
          </div>
        )}

        {tab === 'Publish' && (
          <div className="card space-y-5 p-6 text-sm leading-relaxed text-white/70">
            <h2 className="font-display text-2xl text-gold">Make your changes live for everyone</h2>
            <ol className="list-decimal space-y-2 pl-5">
              <li>Click <b>Save</b> (top right) – you will see the changes on this device immediately.</li>
              <li>Click <b>Download content.json</b> below.</li>
              <li>Upload that file to your hosting, in the website’s main folder (next to <code>index.html</code>). Replace the old one.</li>
              <li>Done – every visitor now sees the new menu, photos and info. No rebuild needed.</li>
            </ol>
            <div className="flex flex-wrap gap-3 pt-2">
              <button onClick={download} className="btn-gold">Download content.json</button>
              <label className="btn-outline cursor-pointer">Import content.json<input type="file" accept="application/json" className="hidden" onChange={(e) => e.target.files?.[0] && importFile(e.target.files[0])} /></label>
              {hasDraft && <button onClick={() => window.confirm('Discard local changes on this device and load the published content?') && (resetDraft(), flash('Local changes cleared'))} className="btn-ghost">Clear local draft</button>}
            </div>
            <p className="text-xs text-white/40">Tip: uploaded photos are stored inside content.json. For a faster site, put large photos in the <code>/images</code> folder on your hosting and use links like <code>/images/rooftop.jpg</code>.</p>
          </div>
        )}
      </main>
    </div>
  )
}
