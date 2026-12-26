import type { BrowserKind, PlatformKind, PWAEnvironment } from '../types/pwa.types'

export function detectStandalone(): boolean {
  if (typeof window === 'undefined') return false
  const nav = window.navigator as Navigator & { standalone?: boolean }
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    nav.standalone === true
  )
}

export function detectPWAEnvironment(): PWAEnvironment {
  if (typeof navigator === 'undefined') {
    return {
      platform: 'desktop',
      browser: 'other',
      isStandalone: false,
      isInstallableBrowser: false,
    }
  }

  const ua = navigator.userAgent
  const isIOS =
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  const isAndroid = /Android/i.test(ua)

  const platform: PlatformKind = isIOS ? 'ios' : isAndroid ? 'android' : 'desktop'

  const isEdge = /Edg\//i.test(ua)
  const isChrome = /Chrome|CriOS/i.test(ua) && !isEdge && !/OPR|Opera/i.test(ua)
  const isSafari = /Safari/i.test(ua) && !/Chrome|CriOS|FxiOS|Edg|OPR/i.test(ua)

  const browser: BrowserKind = isEdge
    ? 'edge'
    : isChrome
      ? 'chrome'
      : isSafari
        ? 'safari'
        : 'other'

  const isStandalone = detectStandalone()
  const isInstallableBrowser =
    (isIOS && isSafari) ||
    (!isIOS && (browser === 'chrome' || browser === 'edge'))

  return {
    platform,
    browser,
    isStandalone,
    isInstallableBrowser,
  }
}
