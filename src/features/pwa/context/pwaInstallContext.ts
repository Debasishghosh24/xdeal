import { createContext } from 'react'
import type { PWAInstallContextValue } from '../types/pwa.types'

export const PWAInstallContext = createContext<PWAInstallContextValue>({
  environment: {
    platform: 'desktop',
    browser: 'other',
    isStandalone: false,
    isInstallableBrowser: false,
  },
  canPromptInstall: false,
  isInstalled: false,
  isOnline: true,
  showBanner: false,
  triggerInstall: async () => 'unavailable',
  dismissBanner: () => {},
})
