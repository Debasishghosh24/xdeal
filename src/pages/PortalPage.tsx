import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { GlassCard } from '../components/ui/GlassCard'
import { XDealLogo } from '../components/ui/XDealLogo'
import { PORTAL_URL } from '../constants/content'
import { LoginForm } from '../features/portal/components/LoginForm'
import { RegistrationForm } from '../features/portal/components/RegistrationForm'

type PortalTab = 'login' | 'register'

export function PortalPage({ initialTab = 'login' }: { initialTab?: PortalTab }) {
  const [activeTab, setActiveTab] = useState<PortalTab>(initialTab)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="bg-dot-matrix relative flex min-h-screen flex-col items-center justify-center overflow-x-clip bg-[#050505] px-4 py-12 sm:px-6">
      {/* Subtle Ambient Purple & Mint Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-1/4 left-1/3 h-96 w-96 rounded-full bg-[#B98CFF]/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed right-1/4 bottom-1/4 h-80 w-80 rounded-full bg-[#A8F5DA]/8 blur-[130px]"
      />

      {/* Top Navigation Bar */}
      <div className="relative z-10 mb-6 flex w-full max-w-2xl items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-[#B98CFF]/50 hover:text-[#F5F5F7]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </Link>

        <a
          href={PORTAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs text-[#71717A] transition-colors hover:text-[#A8F5DA]"
        >
          <span>Live Portal</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* Main Auth Card */}
      <GlassCard
        className={`relative z-10 w-full p-6 sm:p-8 transition-all duration-300 ${
          activeTab === 'register' ? 'max-w-2xl' : 'max-w-md'
        }`}
      >
        {/* Tab Switcher: LOGIN | NEW REGISTRATION */}
        <div
          role="tablist"
          aria-label="Portal Authentication Mode"
          className="mx-auto grid max-w-xs grid-cols-2 rounded-xl border border-white/10 bg-[#050507]/85 p-1"
        >
          {(
            [
              { id: 'login', label: 'LOGIN' },
              { id: 'register', label: 'NEW REGISTRATION' },
            ] as { id: PortalTab; label: string }[]
          ).map((tab) => {
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`relative rounded-lg px-3 py-2 text-[11px] font-semibold tracking-wider transition-colors cursor-pointer ${
                  isActive ? 'text-[#F5F5F7]' : 'text-[#71717A] hover:text-[#A1A1AA]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="portal-tab-indicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-lg border border-[#B98CFF]/60 bg-white/[0.06] shadow-[0_0_18px_rgba(185,140,255,0.2)]"
                  />
                )}
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Centered XDealAI Brand Mark */}
        <div className="my-6 flex justify-center">
          <XDealLogo size={42} />
        </div>

        {/* Tab Form Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'login' ? <LoginForm /> : <RegistrationForm />}
          </motion.div>
        </AnimatePresence>
      </GlassCard>
    </div>
  )
}
