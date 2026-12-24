import { motion, useInView } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { RevealText } from '../../components/animations/RevealText'
import { AppDownloadButton } from '../../components/ui/AppDownloadButton'
import { Button } from '../../components/ui/Button'
import { APP_DOWNLOAD } from '../../constants/appDownload'
import { HERO_CONTENT, PORTAL_URL } from '../../constants/content'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { useSmoothScroll } from '../../hooks/useSmoothScroll'
import { FloatingHeroObject } from './components/FloatingHeroObject'
import { HERO_CENTER_ASSET, HERO_FEATURE_ASSETS } from './config/heroAssets'

gsap.registerPlugin(ScrollTrigger)

export function HeroSection() {
  const { scrollTo } = useSmoothScroll()
  const reducedMotion = usePrefersReducedMotion()
  const [pointer, setPointer] = useState({ x: 0, y: 0 })
  const sectionRef = useRef<HTMLElement>(null)
  const centerWrapRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { amount: 0.05 })

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !centerWrapRef.current) return

    const tween = gsap.to(centerWrapRef.current, {
      y: -32,
      scale: 0.96,
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    })

    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [reducedMotion])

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

  const shouldFloat = !reducedMotion && isInView

  return (
    <section
      ref={sectionRef}
      id="home"
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      className="relative flex flex-col items-center justify-between overflow-hidden bg-[#060608] pt-24 pb-10 sm:pt-28 md:min-h-screen md:pt-32 md:pb-12"
    >
      {/* Subtle Organic Matte Silhouettes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_35%,rgba(255,255,255,0.03),transparent_35%),radial-gradient(circle_at_75%_60%,rgba(255,255,255,0.025),transparent_38%)]"
      />

      {/* Top: Eyebrow + Centered Large Headline */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
        <RevealText delay={0.05}>
          <div className="mb-3 inline-flex items-center rounded-full border border-white/12 bg-white/[0.025] px-3.5 py-1 text-[10px] font-medium tracking-[0.16em] text-[#A1A1AA] uppercase sm:mb-4 sm:px-4 sm:text-[11px]">
            {HERO_CONTENT.eyebrow}
          </div>
        </RevealText>

        <RevealText delay={0.14}>
          <h1 className="text-[32px] leading-[1.08] font-semibold tracking-tight text-[#F5F5F7] sm:text-5xl md:text-6xl lg:text-[66px] lg:leading-[1.04]">
            {HERO_CONTENT.headlineLine1}
            <br />
            <span className="text-holographic">{HERO_CONTENT.headlineLine2}</span>
          </h1>
        </RevealText>
      </div>

      {/* Middle: Unified Connected Ecosystem (Mobile -> Desktop) */}
      <div className="relative z-10 mx-auto my-3 w-full max-w-7xl px-3 sm:my-4 sm:px-6">
        <div className="relative flex h-[300px] items-center justify-center sm:h-[340px] md:h-[420px] lg:h-[480px]">
          {/* Responsive Orthogonal Circuit Traces (Always Visible Across All Viewports) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 480"
            preserveAspectRatio="none"
            fill="none"
            className="pointer-events-none absolute inset-0 z-0 h-full w-full"
          >
            {/* Top-Left (AI Algorithms) -> Center */}
            <path
              d="M 180 95 L 330 95 Q 360 95 360 125 L 360 210 Q 360 238 390 238 L 510 238"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M 180 95 L 330 95 Q 360 95 360 125 L 360 210 Q 360 238 390 238 L 510 238"
              stroke="#B98CFF"
              strokeWidth="1.35"
              vectorEffect="non-scaling-stroke"
              className={shouldFloat ? 'animate-circuit-flow' : ''}
            />

            {/* Bottom-Left (Real Time Analysis) -> Center */}
            <path
              d="M 185 385 L 340 385 Q 370 385 370 355 L 370 272 Q 370 244 400 244 L 510 244"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M 185 385 L 340 385 Q 370 385 370 355 L 370 272 Q 370 244 400 244 L 510 244"
              stroke="#D8C4FF"
              strokeWidth="1.2"
              vectorEffect="non-scaling-stroke"
              className={shouldFloat ? 'animate-circuit-flow' : ''}
            />

            {/* Top-Right (Secure Investment) -> Center */}
            <path
              d="M 1020 95 L 870 95 Q 840 95 840 125 L 840 210 Q 840 238 810 238 L 690 238"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M 1020 95 L 870 95 Q 840 95 840 125 L 840 210 Q 840 238 810 238 L 690 238"
              stroke="#A8F5DA"
              strokeWidth="1.35"
              vectorEffect="non-scaling-stroke"
              className={shouldFloat ? 'animate-circuit-flow' : ''}
            />

            {/* Bottom-Right (Investment Calculator) -> Center */}
            <path
              d="M 1015 385 L 860 385 Q 830 385 830 355 L 830 272 Q 830 244 800 244 L 690 244"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M 1015 385 L 860 385 Q 830 385 830 355 L 830 272 Q 830 244 800 244 L 690 244"
              stroke="#A8F5DA"
              strokeWidth="1.2"
              vectorEffect="non-scaling-stroke"
              className={shouldFloat ? 'animate-circuit-flow' : ''}
            />
          </svg>

          {/* Center Holographic X Logo */}
          <div ref={centerWrapRef} className="relative z-10 flex items-center justify-center">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, scale: 0.92 }}
              animate={{
                opacity: 1,
                scale: 1,
                x: reducedMotion ? 0 : pointer.x * 8,
                y: reducedMotion ? 0 : pointer.y * 6,
              }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.img
                src={HERO_CENTER_ASSET.image}
                alt={HERO_CENTER_ASSET.alt}
                draggable={false}
                animate={shouldFloat ? { y: [0, -7, 0] } : { y: 0 }}
                transition={
                  shouldFloat
                    ? { duration: 6.8, repeat: Infinity, ease: 'easeInOut' }
                    : { duration: 0.25 }
                }
                className="h-auto w-[clamp(115px,33vw,155px)] select-none object-contain [mask-image:radial-gradient(ellipse_at_center,black_62%,transparent_98%)] md:w-[300px] lg:w-[400px]"
              />
            </motion.div>
          </div>

          {/* 4 Surrounding Feature Images (Always in Connected 4-Corner Layout) */}
          {HERO_FEATURE_ASSETS.map((asset, idx) => (
            <FloatingHeroObject
              key={asset.id}
              asset={asset}
              index={idx}
              pointer={pointer}
              reducedMotion={reducedMotion}
              isInView={isInView}
              onNavigate={scrollTo}
              className={`absolute z-20 ${asset.positionClass}`}
            />
          ))}
        </div>
      </div>

      {/* Bottom: Description + Dual Pill CTAs */}
      <div className="relative z-10 mx-auto max-w-2xl px-4 text-center sm:px-6">
        <RevealText delay={0.22}>
          <p className="mx-auto max-w-lg text-xs leading-relaxed text-[#A1A1AA] sm:text-sm md:text-base">
            {HERO_CONTENT.description}
          </p>
        </RevealText>

        <RevealText delay={0.3}>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:mt-6 sm:gap-3.5">
            <Button
              href="#calculator"
              variant="primary"
              onClick={(e) => {
                e.preventDefault()
                scrollTo('#calculator')
              }}
            >
              <span>{HERO_CONTENT.primaryCta}</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              href={PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
            >
              <span>{HERO_CONTENT.secondaryCta}</span>
              <ArrowUpRight className="h-4 w-4 text-[#A8F5DA]" />
            </Button>
            <AppDownloadButton variant="secondary" />
          </div>
          <p className="mt-3 text-[11px] tracking-[0.12em] text-[#71717A]">
            {APP_DOWNLOAD.supportingLabel}
          </p>
        </RevealText>
      </div>
    </section>
  )
}
