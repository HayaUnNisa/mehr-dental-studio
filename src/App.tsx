import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Treatments from './pages/Treatments'
import TreatmentDetail from './pages/TreatmentDetail'
import Team from './pages/Team'
import Prices from './pages/Prices'
import Cases from './pages/Cases'
import Guide from './pages/Guide'
import Book from './pages/Book'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <div className="grain flex min-h-screen flex-col">
      <ScrollTop />
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/treatments" element={<Treatments />} />
          <Route path="/treatments/:slug" element={<TreatmentDetail />} />
          <Route path="/team" element={<Team />} />
          <Route path="/prices" element={<Prices />} />
          <Route path="/before-after" element={<Cases />} />
          <Route path="/patient-guide" element={<Guide />} />
          <Route path="/book" element={<Book />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
