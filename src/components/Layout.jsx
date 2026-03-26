import {Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Footer from './Footer'
import Header from './Header'
import AdmissionPopup from './AdmissionPopup'

function Layout() {
  const location = useLocation()

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    const id = location.hash.replace('#', '')
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [location.pathname, location.hash])

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <AdmissionPopup />
      <Header />
      <main className="flex-1 sm:pt-11 md:pt-17">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default Layout

