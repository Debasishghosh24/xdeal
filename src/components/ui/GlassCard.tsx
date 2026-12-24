import type { ReactNode } from 'react'

interface GlassCardProps {
  children: ReactNode
  className?: string
  showReticles?: boolean
  interactive?: boolean
}

export function GlassCard({
  children,
  className = '',
  showReticles = true,
  interactive = false,
}: GlassCardProps) {
  return (
    <div
      className={`glass-surface border-holographic relative rounded-2xl ${
        interactive
          ? 'transition-transform duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_20px_70px_rgba(185,140,255,0.12)]'
          : ''
      } ${className}`}
    >
      {showReticles && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2.5 left-2.5 h-2.5 w-2.5 border-t border-l border-white/25"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2.5 right-2.5 h-2.5 w-2.5 border-t border-r border-white/25"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2.5 left-2.5 h-2.5 w-2.5 border-b border-l border-white/25"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-2.5 bottom-2.5 h-2.5 w-2.5 border-r border-b border-white/25"
          />
        </>
      )}
      {children}
    </div>
  )
}
