import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import MarketingNavbar from './MarketingNavbar'
import MarketingFooter from './MarketingFooter'
import ToastStack from '@/components/ui/ToastStack'
import CookieBanner from '@/components/ui/CookieBanner'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])
  return null
}

export default function MarketingLayout() {
  return (
    <div className="flex min-h-screen flex-col" style={{ backgroundColor: 'var(--tx-body-bg)' }}>
      <ScrollToTop />
      <MarketingNavbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <MarketingFooter />
      <ToastStack />
      <CookieBanner />
    </div>
  )
}
