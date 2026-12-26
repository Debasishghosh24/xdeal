import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import type { BeforeInstallPromptEvent, PWAInstallContextValue } from '../types/pwa.types'
import { detectPWAEnvironment, detectStandalone } from '../utils/platformDetection'
import { PWAInstallContext } from './pwaInstallContext'

const LEGACY_DISMISS_KEY = 'xdeal_pwa_banner_dismissed_at'

function isDevPreviewRequested(): boolean {
  if (!import.meta.env.DEV || typeof window === 'undefined') return false
  return new URLSearchParams(window.location.search).get('pwa-preview') === '1'
}

export function PWAInstallProvider({ children }: { children: ReactNode }) {
  const [environment, setEnvironment] = useState(detectPWAEnvironment)
  const deferredPromptRef = useRef<BeforeInstallPromptEvent | null>(null)
  const [canPromptInstall, setCanPromptInstall] = useState(false)
  const [isInstalled, setIsInstalled] = useState(detectStandalone)
  const [isOnline, setIsOnline] = useState(() =>
    typeof navigator === 'undefined' ? true : navigator.onLine
  )
  const [bannerReady, setBannerReady] = useState(false)
  const [isDismissed, setIsDismissed] = useState(false)
  const devPreview = isDevPreviewRequested()

  useEffect(() => {
    // Clean up obsolete persistent dismissal key from earlier implementation
    try {
      window.localStorage.removeItem(LEGACY_DISMISS_KEY)
    } catch {
      // Ignore storage access errors
    }

    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault()
      deferredPromptRef.current = event as BeforeInstallPromptEvent
      setCanPromptInstall(true)
    }

    const handleAppInstalled = () => {
      deferredPromptRef.current = null
      setCanPromptInstall(false)
      setIsInstalled(true)
      setBannerReady(false)
    }

    const standaloneMq = window.matchMedia('(display-mode: standalone)')
    const handleStandaloneChange = () => {
      const standalone = detectStandalone()
      setIsInstalled(standalone)
      setEnvironment(detectPWAEnvironment())
    }

    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
    window.addEventListener('appinstalled', handleAppInstalled)
    standaloneMq.addEventListener('change', handleStandaloneChange)
    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    const delayTimer = window.setTimeout(() => {
      setBannerReady(true)
    }, 2200)

    return () => {
      window.clearTimeout(delayTimer)
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
      window.removeEventListener('appinstalled', handleAppInstalled)
      standaloneMq.removeEventListener('change', handleStandaloneChange)
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  const triggerInstall = useCallback(async (): Promise<'prompted' | 'unavailable'> => {
    const promptEvent = deferredPromptRef.current
    if (!promptEvent) {
      return 'unavailable'
    }

    await promptEvent.prompt()
    const choice = await promptEvent.userChoice
    deferredPromptRef.current = null
    setCanPromptInstall(false)

    if (choice.outcome === 'accepted') {
      setIsInstalled(true)
      setBannerReady(false)
    }
    return 'prompted'
  }, [])

  const dismissBanner = useCallback(() => {
    setIsDismissed(true)
  }, [])

  const isEligible = canPromptInstall || environment.isInstallableBrowser
  const showBanner =
    !isDismissed &&
    !isInstalled &&
    !environment.isStandalone &&
    (devPreview || (bannerReady && isEligible))

  const value = useMemo<PWAInstallContextValue>(
    () => ({
      environment,
      canPromptInstall,
      isInstalled,
      isOnline,
      showBanner,
      triggerInstall,
      dismissBanner,
    }),
    [
      environment,
      canPromptInstall,
      isInstalled,
      isOnline,
      showBanner,
      triggerInstall,
      dismissBanner,
    ]
  )

  return (
    <PWAInstallContext.Provider value={value}>
      {children}
    </PWAInstallContext.Provider>
  )
}
