import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { OfflineNotice } from './features/pwa/components/OfflineNotice'
import { PWAInstallBanner } from './features/pwa/components/PWAInstallBanner'
import { PWAInstallProvider } from './features/pwa/context/PWAInstallProvider'
import { HomePage } from './pages/HomePage'
import { PortalPage } from './pages/PortalPage'
import { MarketSelectionProvider } from './providers/MarketSelectionProvider'
import { SmoothScrollProvider } from './providers/SmoothScrollProvider'

export default function App() {
  return (
    <BrowserRouter>
      <PWAInstallProvider>
        <SmoothScrollProvider>
          <MarketSelectionProvider>
            <OfflineNotice />
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/portal" element={<PortalPage key="portal" />} />
              <Route path="/login" element={<PortalPage key="login" initialTab="login" />} />
              <Route
                path="/register"
                element={<PortalPage key="register" initialTab="register" />}
              />
              <Route path="*" element={<HomePage />} />
            </Routes>
            <PWAInstallBanner />
          </MarketSelectionProvider>
        </SmoothScrollProvider>
      </PWAInstallProvider>
    </BrowserRouter>
  )
}
