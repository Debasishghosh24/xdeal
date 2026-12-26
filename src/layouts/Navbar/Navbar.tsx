import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { Button } from '../../components/ui/Button'
import { XDealLogo } from '../../components/ui/XDealLogo'
import { BRAND_CONTENT, NAV_ITEMS } from '../../constants/content'
import { PWAInstallButton } from '../../features/pwa/components/PWAInstallButton'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useSmoothScroll } from '../../hooks/useSmoothScroll'

export function Navbar() {
  const activeId = useActiveSection()
  const { scrollTo } = useSmoothScroll()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileOpen(false)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('pointerdown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('pointerdown', onPointerDown)
    }
  }, [mobileOpen])

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setMobileOpen(false)
    scrollTo(href)
  }

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-white/10 bg-[#050505]/80 py-3 backdrop-blur-xl lg:border-b-0 lg:bg-transparent lg:backdrop-blur-none'
          : 'py-4 sm:py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-center lg:gap-4 lg:px-8">
        {/* Left: Brand */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="shrink-0 justify-self-start rounded-full py-1 pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B98CFF]"
          aria-label={BRAND_CONTENT.name}
        >
          <XDealLogo size={32} />
        </a>

        {/* Center: Floating Glass Pill Nav (Desktop lg+) */}
        <nav
          aria-label="Primary Navigation"
          className="glass-pill hidden items-center gap-1 justify-self-center rounded-full p-1.5 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 ${
                  isActive ? 'text-[#F5F5F7]' : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-white/15 bg-white/[0.08] shadow-[0_0_20px_rgba(185,140,255,0.18)]"
                  />
                )}
                {item.label}
              </a>
            )
          })}
        </nav>

        {/* Right: Install App + Portal CTA (Desktop lg+) & Hamburger (< lg) */}
        <div className="flex shrink-0 items-center justify-self-end gap-2.5">
          <PWAInstallButton
            variant="outline"
            wrapperClassName="hidden lg:inline-flex"
            className="h-9 px-4 py-0 text-xs"
          />

          <Button
            to="/portal"
            variant="primary"
            className="hidden h-9 px-4 py-0 text-xs lg:inline-flex"
          >
            <span>{BRAND_CONTENT.portalLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="glass-pill inline-flex h-10 w-10 items-center justify-center rounded-full text-[#F5F5F7] lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="mx-4 mt-3 max-h-[calc(100vh-5.5rem)] overflow-y-auto lg:hidden"
          >
            <div className="glass-surface border-holographic flex flex-col gap-1.5 rounded-2xl p-4">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                    activeId === item.id
                      ? 'bg-white/[0.08] text-[#F5F5F7]'
                      : 'text-[#A1A1AA] hover:bg-white/[0.04] hover:text-[#F5F5F7]'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-2 flex flex-col gap-2.5 border-t border-white/10 pt-3">
                <PWAInstallButton
                  variant="outline"
                  magnetic={false}
                  wrapperClassName="w-full"
                  className="w-full justify-center"
                  onAction={() => setMobileOpen(false)}
                />
                <Button
                  to="/portal"
                  variant="primary"
                  magnetic={false}
                  onClick={() => setMobileOpen(false)}
                  className="w-full justify-center"
                >
                  <span>{BRAND_CONTENT.portalLabel}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
