import { useEffect, useState } from 'react'
import { NAV_ITEMS } from '../constants/content'
import { useSmoothScroll } from './useSmoothScroll'

export function useActiveSection(): string {
  const { programmaticTarget } = useSmoothScroll()
  const [detectedId, setDetectedId] = useState<string>('home')

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[]

    if (sections.length === 0) return

    const visibleRatios = new Map<string, number>()

    const observer = new IntersectionObserver(
      (entries) => {
        if (programmaticTarget) return

        for (const entry of entries) {
          visibleRatios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0)
        }

        let bestId = ''
        let bestRatio = 0
        for (const [id, ratio] of visibleRatios.entries()) {
          if (ratio > bestRatio) {
            bestRatio = ratio
            bestId = id
          }
        }

        if (bestId) {
          setDetectedId((prev) => (prev === bestId ? prev : bestId))
        }
      },
      {
        rootMargin: '-18% 0px -45% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      }
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [programmaticTarget])

  return programmaticTarget ?? detectedId
}
