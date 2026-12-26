import { AnimatePresence, motion } from 'framer-motion'
import { Download, X } from 'lucide-react'
import { useState } from 'react'
import { createPortal } from 'react-dom'
import { Button } from '../../../components/ui/Button'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion'
import { usePWAInstall } from '../hooks/usePWAInstall'

export function PWAInstallBanner() {
  const { showBanner, environment, triggerInstall, dismissBanner } = usePWAInstall()
  const reducedMotion = usePrefersReducedMotion()
  const [manualHint, setManualHint] = useState<string | null>(null)

  if (typeof document === 'undefined') return null

  const handleInstallClick = async () => {
    const result = await triggerInstall()
    if (result === 'unavailable') {
      if (environment.platform === 'ios') {
        setManualHint('In Safari, tap Share then Add to Home Screen.')
      } else {
        setManualHint('Open browser menu (⋮) and select Install app or Add to Home screen.')
      }
    }
  }

  return createPortal(
    <AnimatePresence>
      {showBanner && (
        <motion.aside
          aria-label="Install XDeal AI App"
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="fixed right-3 bottom-3 left-3 z-50 sm:right-6 sm:bottom-6 sm:left-auto sm:w-[360px]"
          style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
        >
          <div className="glass-surface border-holographic relative rounded-2xl p-4 shadow-[0_24px_64px_rgba(0,0,0,0.85)]">
            <button
              type="button"
              onClick={dismissBanner}
              aria-label="Close install banner"
              className="absolute top-3 right-3 inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-[#F5F5F7] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>

            <div className="flex items-start gap-3.5 pr-7">
              <img
                src="/icons/icon-192x192.png"
                alt="XDeal AI Logo"
                className="h-11 w-11 shrink-0 rounded-xl border border-white/15 object-cover"
              />
              <div>
                <h2 className="font-[var(--font-display)] text-sm font-semibold text-[#F5F5F7]">
                  Install XDeal AI App
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                  Access XDeal AI directly from your home screen for a seamless app
                  experience.
                </p>
              </div>
            </div>

            <div className="mt-4">
              <Button
                type="button"
                variant="primary"
                magnetic={false}
                onClick={() => void handleInstallClick()}
                className="w-full justify-center py-2.5 text-xs"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Install App</span>
              </Button>
            </div>

            {manualHint && (
              <p className="mt-2.5 text-center text-[11px] leading-snug text-[#D8C4FF]">
                {manualHint}
              </p>
            )}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>,
    document.body
  )
}
