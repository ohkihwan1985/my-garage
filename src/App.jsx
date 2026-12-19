import { useCallback, useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import ContactModal from './components/ContactModal.jsx'
import HomePage from './pages/HomePage.jsx'
import CarDetailPage from './pages/CarDetailPage.jsx'
import WishlistPage from './pages/WishlistPage.jsx'
import ApplicationsPage from './pages/ApplicationsPage.jsx'
import TermsPage from './pages/TermsPage.jsx'
import PrivacyPage from './pages/PrivacyPage.jsx'
import PolicyPage from './pages/PolicyPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

/** 라우트 변경 시 스크롤 처리: 해시가 있으면 해당 섹션으로, 없으면 페이지 맨 위로 */
function ScrollManager() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1))
      const tries = { n: 0 }
      let raf
      const tryScroll = () => {
        const el = document.getElementById(id)
        if (el) {
          el.scrollIntoView({ behavior: 'instant', block: 'start' })
          return
        }
        tries.n += 1
        if (tries.n < 20) raf = window.setTimeout(tryScroll, 30)
      }
      raf = window.setTimeout(tryScroll, 30)
      return () => window.clearTimeout(raf)
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    return undefined
  }, [location.pathname, location.hash, location.key])

  return null
}

export default function App() {
  const [contactOpen, setContactOpen] = useState(false)
  const openContact = useCallback(() => setContactOpen(true), [])
  const closeContact = useCallback(() => setContactOpen(false), [])

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <ScrollManager />
      <Header onContact={openContact} />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/cars/:id" element={<CarDetailPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/applications" element={<ApplicationsPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/policy" element={<PolicyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <ContactModal open={contactOpen} onClose={closeContact} />
    </div>
  )
}
