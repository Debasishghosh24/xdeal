import type Lenis from 'lenis'

const NAVBAR_OFFSET = -88

function quinticOut(t: number): number {
  return 1 - Math.pow(1 - t, 4)
}

export interface ScrollToSectionOptions {
  lenis: Lenis | null
  sectionId: string
  reducedMotion?: boolean
  onStart?: (id: string) => void
  onComplete?: () => void
}

export function scrollToSection({
  lenis,
  sectionId,
  reducedMotion = false,
  onStart,
  onComplete,
}: ScrollToSectionOptions): void {
  const cleanId = sectionId.replace(/^#/, '')
  const targetEl = document.getElementById(cleanId)
  if (!targetEl) return

  onStart?.(cleanId)

  const targetTop = targetEl.getBoundingClientRect().top + window.scrollY + (cleanId === 'home' ? 0 : NAVBAR_OFFSET)
  const distance = Math.abs(targetTop - window.scrollY)

  // Distance-aware duration: smooth for nearby sections, cinematic for distant jumps
  const duration = reducedMotion
    ? 0
    : Math.min(1.55, Math.max(0.65, distance / 1900))

  if (lenis) {
    lenis.scrollTo(cleanId === 'home' ? 0 : targetEl, {
      offset: cleanId === 'home' ? 0 : NAVBAR_OFFSET,
      duration,
      easing: quinticOut,
      immediate: reducedMotion,
      force: true,
      onComplete: () => {
        onComplete?.()
      },
    })
    return
  }

  // Fallback if Lenis is not active (e.g., reduced motion)
  window.scrollTo({
    top: Math.max(0, targetTop),
    behavior: reducedMotion ? 'auto' : 'smooth',
  })
  onComplete?.()
}
