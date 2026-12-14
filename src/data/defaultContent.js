// ─────────────────────────────────────────────────────────────
// Default website content. Everything here can be edited from
// the Admin Panel (open  yoursite.com/#admin ).
// Images: replace the sample photos with the cafe's own photos
// (put them in /public/images and use "/images/your-file.jpg").
// ─────────────────────────────────────────────────────────────
const u = (id, w = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`

export const MENU_CATEGORIES = [
  { id: 'starters', name: 'Starters', image: u('photo-1541014741259-de529411b96a', 700) },
  { id: 'chinese', name: 'Chinese', image: u('photo-1525755662778-989d0524087e', 700) },
  { id: 'italian', name: 'Italian', image: u('photo-1595295333158-4742f28fbd85', 700) },
  { id: 'pizza', name: 'Pizza', image: u('photo-1513104890138-7c749659a591', 700) },
  { id: 'pasta', name: 'Pasta', image: u('photo-1621996346565-e3dbc646d9a9', 700) },
  { id: 'mexican', name: 'Mexican', image: u('photo-1565299585323-38d6b0865b47', 700) },
  { id: 'main-course', name: 'Main Course', image: u('photo-1585937421612-70a008356fbe', 700) },
  { id: 'desserts', name: 'Desserts', image: u('photo-1551024601-bec78aea704b', 700) },
  { id: 'mocktails', name: 'Mocktails', image: u('photo-1544145945-f90425340c7e', 700) },
  { id: 'beverages', name: 'Beverages', image: u('photo-1461023058943-07fcbe16d735', 700) },
]

const defaultContent = {
  business: {
    name: 'THE VIBE-X',
    fullName: 'THE VIBE-X Rooftop Restro & Cafe',
    tagline: 'Rooftop Restro & Cafe',
    phone: '+91 70699 05246',
    whatsapp: '917069905246', // country code + number, no "+" or spaces
    address:
      '6th & 7th Floor, Happy Height Building, Near Tapovan Circle, Opposite Dwarkesh Radiance, Chandkheda, Ahmedabad, Gujarat – 382421',
    mapQuery: 'THE VIBE-X Rooftop Restro & Cafe, Happy Height Building, Chandkheda, Ahmedabad 382421',
    rating: '4.3',
    reviewCount: '2,091',
    hours: 'Open daily · Call to confirm timings',
    email: '',
  },
  social: {
    instagram: '',
    facebook: '',
    youtube: '',
    googleReviews:
      'https://www.google.com/maps/search/?api=1&query=THE+VIBE-X+Rooftop+Restro+%26+Cafe+Chandkheda+Ahmedabad',
  },
  hero: {
    heading: 'EXPERIENCE THE VIBE. TASTE THE MOMENT.',
    subheading:
      'Where Great Food Meets Rooftop Views. Discover the perfect place to relax, celebrate and create unforgettable memories.',
    image: u('photo-1514933651103-005eec06c04b', 1920),
  },
  about: {
    title: 'WELCOME TO THE VIBE-X',
    text:
      "Welcome to THE VIBE-X Rooftop Restro & Cafe, where amazing food, refreshing vibes and beautiful rooftop experiences come together. Whether it's a romantic dinner, a family gathering, a birthday celebration or a memorable evening with friends, we make every moment special.",
    image: u('photo-1517248135467-4c7edcad34c4', 1000),
    image2: u('photo-1414235077428-338989a2e8c0', 800),
  },
  // Menu items are intentionally empty – add the real dishes & prices from the Admin Panel.
  // Item shape: { id, name, description, price, image, veg: true/false }
  menu: Object.fromEntries(MENU_CATEGORIES.map((c) => [c.id, []])),
  menuCategories: MENU_CATEGORIES,
  gallery: [
    { src: u('photo-1559339352-11d035aa65de'), caption: 'Rooftop dining atmosphere' },
    { src: u('photo-1519671482749-fd09be7ccebf'), caption: 'Beautiful night views' },
    { src: u('photo-1554118811-1e0d58224f24'), caption: 'Cafe interiors' },
    { src: u('photo-1504674900247-0877df9cc836'), caption: 'Food photography' },
    { src: u('photo-1530103862676-de8c9debad1d'), caption: 'Birthday celebrations' },
    { src: u('photo-1529636798458-92182e662485'), caption: 'Couple dining' },
    { src: u('photo-1529156069898-49953e39b3ac'), caption: 'Friends gathering' },
    { src: u('photo-1551218808-94e220e084d2'), caption: 'Evenings at THE VIBE-X' },
  ],
  experiences: [
    { title: 'Romantic Rooftop Dinner', text: 'Candle-lit tables under the open sky for an evening made for two.', image: u('photo-1529636798458-92182e662485', 800) },
    { title: 'Birthday Celebrations', text: 'Decor, cake and great food – celebrate your special day on the rooftop.', image: u('photo-1530103862676-de8c9debad1d', 800) },
    { title: 'Anniversary Celebrations', text: 'Mark your milestone with a setting as memorable as the moment.', image: u('photo-1470337458703-46ad1756a187', 800) },
    { title: 'Family Dining', text: 'Spacious seating and a menu with something for every generation.', image: u('photo-1414235077428-338989a2e8c0', 800) },
    { title: 'Friends Get-Together', text: 'Mocktails, music and the city lights – the perfect hangout.', image: u('photo-1529156069898-49953e39b3ac', 800) },
    { title: 'Special Events', text: 'Private parties, kitty parties and corporate evenings. Ask us for packages.', image: u('photo-1519671482749-fd09be7ccebf', 800) },
  ],
  // Only add REAL, verified Google reviews here (copy them from the Google listing).
  // Shape: { name, rating: 5, text, date }
  reviews: [],
}

export default defaultContent
