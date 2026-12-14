# THE VIBE-X Rooftop Restro & Cafe – Website

Premium black & gold website built with **React + Vite + Tailwind CSS**.

## 📁 What's inside the ZIP
| Folder | Use |
|---|---|
| `ready-to-upload/` | **Finished website.** Upload the files inside it to any hosting (Hostinger, Netlify, Vercel, GoDaddy, cPanel). No coding needed. |
| `source-code/` | Full React source code, for editing the design or code. |

---

## 🚀 Option A – Go live fast (no coding)
1. Open the `ready-to-upload` folder.
2. Upload **everything inside it** (`index.html`, `assets/`, `favicon.svg`, `robots.txt`) to your hosting's `public_html` folder.
   - **Netlify:** go to app.netlify.com/drop and drag the `ready-to-upload` folder.
3. Open your domain. Done ✅

## 🛠️ Option B – Edit the code
```bash
cd source-code
npm install
npm run dev       # opens http://localhost:5173
npm run build     # creates the "dist" folder to upload
```
Requires Node.js 18 or newer.

---

## 🔐 Admin panel (edit menu, photos, reviews, info)
- Open: **yourdomain.com/#admin**
- Default password: **vibex@admin** ← change it before handing over (see below)

You can edit:
- Business info (phone, WhatsApp, address, rating, hours)
- Hero & About text and images
- **Menu**: add dishes with name, description, price, photo, veg/non-veg for all 10 categories
- Gallery photos and captions
- Special experiences
- Reviews (**only real Google reviews**)
- Social media links

### Making admin changes live for all visitors
1. Make changes → click **Save** (you see them on that device instantly).
2. Go to the **Publish** tab → **Download content.json**.
3. Upload `content.json` to the hosting's main folder (next to `index.html`).
4. All visitors now see the updates. No rebuild needed.

### Change the admin password
1. Run: `node -e "console.log(require('crypto').createHash('sha256').update('YourNewPassword').digest('hex'))"`
2. Paste the result into `PASSWORD_HASH` in `src/components/Admin.jsx`.
3. Run `npm run build` and upload again.

> ⚠️ This admin is a simple, front-end-only editor (no server). The password keeps visitors out of the editor, but nothing is saved on a server: publishing always means uploading `content.json`. For a full multi-user login, connect a backend such as Firebase or Supabase.

---

## 📸 Before going live – checklist
- [ ] Replace the sample stock photos with **the cafe's real photos** (Admin → upload, or place files in `public/images/` and use `/images/name.jpg`).
- [ ] Add the real menu items & prices (Admin → Menu). Until then, each category shows an "Ask for the menu on WhatsApp" button.
- [ ] Add real Google reviews (Admin → Reviews), or leave it empty. The rating box and the "Read Google Reviews" button always show.
- [ ] Add Instagram / Facebook links (Admin → Social Links).
- [ ] Confirm the opening hours (Admin → Business).
- [ ] Put the real domain in `index.html` → `<link rel="canonical">`.
- [ ] Add an `og-image.jpg` (1200×630) to `public/images/` for WhatsApp/Facebook link previews.

## ✨ Features
- Full-screen hero with Ken Burns animation, 3 CTA buttons and rating badge
- Scroll-reveal animations and gold shimmer headings (respects "reduce motion")
- 10 menu category cards, with menu items you can edit
- Masonry gallery with a lightbox (keyboard arrows, swipe on mobile)
- 6 special-experience cards with WhatsApp enquiry
- Table reservation form with validation (Indian mobile number, no past dates/times, spam honeypot) that opens WhatsApp with the booking message pre-filled to +91 70699 05246
- Contact form → WhatsApp, Google Map, click-to-call, directions
- Floating WhatsApp button + sticky mobile bar (Call / Book / WhatsApp)
- SEO: meta tags, Open Graph, Restaurant schema (JSON-LD), semantic HTML
- Lazy-loaded images with automatic fallback if an image link breaks
