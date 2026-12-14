export const telLink = (phone) => `tel:${phone.replace(/[^\d+]/g, '')}`
export const waLink = (num, text = '') =>
  `https://wa.me/${num}${text ? `?text=${encodeURIComponent(text)}` : ''}`
export const directionsLink = (q) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`
export const mapEmbed = (q) => `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`

// Strip characters that could be used for injection & limit length.
export const clean = (s, max = 300) =>
  String(s ?? '')
    .replace(/[<>{}\\]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max)

export const isIndianMobile = (s) => /^(?:\+?91[\s-]?)?[6-9]\d{9}$/.test(String(s).replace(/[\s-]/g, ''))

export const FALLBACK_IMG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1c1c1c"/><stop offset="1" stop-color="#0a0a0a"/></linearGradient></defs><rect width="800" height="600" fill="url(#g)"/><text x="400" y="315" font-family="Georgia,serif" font-size="56" fill="#d4af37" text-anchor="middle" opacity=".6">THE VIBE-X</text></svg>'
  )

export const onImgError = (e) => {
  if (e.currentTarget.src !== FALLBACK_IMG) e.currentTarget.src = FALLBACK_IMG
}
