import { useEffect, useState, lazy, Suspense } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Menu from './components/Menu'
import Gallery from './components/Gallery'
import Experiences from './components/Experiences'
import Reservation from './components/Reservation'
import Reviews from './components/Reviews'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingButtons from './components/FloatingButtons'

const Admin = lazy(() => import('./components/Admin'))
const isAdminHash = () => window.location.hash.toLowerCase() === '#admin'

export default function App() {
  const [admin, setAdmin] = useState(isAdminHash())
  useEffect(() => {
    const onHash = () => setAdmin(isAdminHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  if (admin)
    return (
      <Suspense fallback={<div className="p-10 text-gold">Loading admin…</div>}>
        <Admin />
      </Suspense>
    )

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <Experiences />
        <Gallery />
        <Reservation />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  )
}
