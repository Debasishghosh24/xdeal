import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { scrollToSection as performScrollToSection } from '../utils/scrollToSection'
import { SmoothScrollContext, type SmoothScrollContextValue } from './smoothScrollContext'

gsap.registerPlugin(ScrollTrigger)

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const reducedMotion = usePrefersReducedMotion()
  const lenisRef = useRef<Lenis | null>(null)
  const [programmaticTarget, setProgrammaticTarget] = useState<string | null>(null)
  const programmaticRef = useRef<string | null>(null)
  const lockTimerRef = useRef<number | null>(null)

  const clearProgrammaticTarget = useCallback(() => {
    if (lockTimerRef.current !== null) {
      window.clearTimeout(lockTimerRef.current)
      lockTimerRef.current = null
    }
    if (programmaticRef.current !== null) {
      programmaticRef.current = null
      setProgrammaticTarget(null)
    }
  }, [])

  useEffect(() => {
    if (reducedMotion) {
      lenisRef.current = null
      return
    }

    const isTouchDevice =
      typeof window !== 'undefined' &&
      (window.matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0)

    // Keep native 120Hz touch scrolling instant on mobile; use Lenis wheel smoothing on desktop
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      smoothWheel: !isTouchDevice,
      syncTouch: false,
      wheelMultiplier: 0.95,
      autoRaf: false,
    })

    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(updateLenis)
    gsap.ticker.lagSmoothing(0)

    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh()
    }, 300)

    const cancelOnUserInput = () => {
      if (programmaticRef.current !== null) {
        clearProgrammaticTarget()
      }
    }

    window.addEventListener('wheel', cancelOnUserInput, { passive: true })
    window.addEventListener('touchstart', cancelOnUserInput, { passive: true })

    return () => {
      window.clearTimeout(refreshId)
      window.removeEventListener('wheel', cancelOnUserInput)
      window.removeEventListener('touchstart', cancelOnUserInput)
      gsap.ticker.remove(updateLenis)
      lenis.off('scroll', ScrollTrigger.update)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [reducedMotion, clearProgrammaticTarget])

  const scrollTo = useCallback(
    (sectionId: string) => {
      const cleanId = sectionId.replace(/^#/, '')
      if (lockTimerRef.current !== null) {
        window.clearTimeout(lockTimerRef.current)
      }

      performScrollToSection({
        lenis: lenisRef.current,
        sectionId: cleanId,
        reducedMotion,
        onStart: (id) => {
          programmaticRef.current = id
          setProgrammaticTarget(id)
          lockTimerRef.current = window.setTimeout(() => {
            clearProgrammaticTarget()
          }, 1600)
        },
        onComplete: () => {
          clearProgrammaticTarget()
        },
      })
    },
    [reducedMotion, clearProgrammaticTarget]
  )

  const value = useMemo<SmoothScrollContextValue>(
    () => ({
      scrollTo,
      programmaticTarget,
      clearProgrammaticTarget,
    }),
    [scrollTo, programmaticTarget, clearProgrammaticTarget]
  )

  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  )
}
