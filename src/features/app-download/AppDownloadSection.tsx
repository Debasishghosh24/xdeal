import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { AppDownloadContent } from './components/AppDownloadContent'
import { AppMockup } from './components/AppMockup'

export function AppDownloadSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { amount: 0.1 })
  const reducedMotion = usePrefersReducedMotion()
  const [pointer, setPointer] = useState({ x: 0, y: 0 })

  const handlePointerMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || !sectionRef.current) return
    const rect = sectionRef.current.getBoundingClientRect()
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
    setPointer({ x: nx, y: ny })
  }

  const handlePointerLeave = () => {
    setPointer({ x: 0, y: 0 })
  }

  return (
    <section
      ref={sectionRef}
      id="app-download"
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      className="relative overflow-hidden border-t border-white/10 bg-[#050505] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Mobile: Image Above Content; Desktop: Content Left (50%) */}
          <div className="order-2 lg:order-1 lg:col-span-6">
            <AppDownloadContent />
          </div>
          <div className="order-1 lg:order-2 lg:col-span-6">
            <AppMockup pointer={pointer} isInView={isInView} />
          </div>
        </div>
      </div>
    </section>
  )
}
