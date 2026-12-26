export interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[]
  readonly userChoice: Promise<{
    outcome: 'accepted' | 'dismissed'
    platform: string
  }>
  prompt: () => Promise<void>
}

export type PlatformKind = 'ios' | 'android' | 'desktop'

export type BrowserKind = 'safari' | 'chrome' | 'edge' | 'other'

export interface PWAEnvironment {
  platform: PlatformKind
  browser: BrowserKind
  isStandalone: boolean
  isInstallableBrowser: boolean
}

export interface PWAInstallContextValue {
  environment: PWAEnvironment
  canPromptInstall: boolean
  isInstalled: boolean
  isOnline: boolean
  showBanner: boolean
  triggerInstall: () => Promise<'prompted' | 'unavailable'>
  dismissBanner: () => void
}
