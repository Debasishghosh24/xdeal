import { ArrowUpRight } from 'lucide-react'
import { XDealLogo } from '../../components/ui/XDealLogo'
import { BRAND_CONTENT, NAV_ITEMS, PORTAL_URL } from '../../constants/content'
import { useSmoothScroll } from '../../hooks/useSmoothScroll'

export function Footer() {
  const { scrollTo } = useSmoothScroll()

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#050505] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault()
                scrollTo('#home')
              }}
              aria-label={BRAND_CONTENT.name}
            >
              <XDealLogo size={32} />
            </a>
            <p className="mt-3 text-xs text-[#A1A1AA]">{BRAND_CONTENT.tagline}</p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo(item.href)
                }}
                className="text-sm text-[#A1A1AA] transition-colors hover:text-[#F5F5F7]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-[#A8F5DA] transition-opacity hover:opacity-80"
            >
              <span>{BRAND_CONTENT.portalLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </nav>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-[#71717A] sm:text-left">
          <p>{BRAND_CONTENT.copyright}</p>
        </div>
      </div>
    </footer>
  )
}
