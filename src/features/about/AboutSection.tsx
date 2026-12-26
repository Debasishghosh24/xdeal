import { useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { ScrollReveal } from '../../components/animations/ScrollReveal'
import { Button } from '../../components/ui/Button'
import { SectionHeading } from '../../components/ui/SectionHeading'
import { ABOUT_CONTENT, FEATURES_CONTENT } from '../../constants/content'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { useSmoothScroll } from '../../hooks/useSmoothScroll'

export function AboutSection() {
  const { scrollTo } = useSmoothScroll()
  const reducedMotion = usePrefersReducedMotion()
  const videoWrapRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const isVideoInView = useInView(videoWrapRef, { amount: 0.1 })

  useEffect(() => {
    const vid = videoRef.current
    if (!vid || reducedMotion) return
    if (isVideoInView) {
      void vid.play().catch(() => {})
    } else {
      vid.pause()
    }
  }, [isVideoInView, reducedMotion])

  return (
    <section
      id="about"
      className="relative border-t border-white/10 bg-[#060608] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <ScrollReveal>
              <SectionHeading
                eyebrow={ABOUT_CONTENT.eyebrow}
                title="About"
                highlight="XDealAI"
                description={ABOUT_CONTENT.description}
              />
              <div className="mt-8">
                <Button
                  href="#ai-algorithms"
                  variant="outline"
                  onClick={(e) => {
                    e.preventDefault()
                    scrollTo('#ai-algorithms')
                  }}
                >
                  <span>Explore Capabilities</span>
                  <ArrowRight className="h-4 w-4 text-[#B98CFF]" />
                </Button>
              </div>
            </ScrollReveal>

            <div className="mt-12 divide-y divide-white/10 border-t border-b border-white/10">
              {FEATURES_CONTENT.map((feature, idx) => (
                <ScrollReveal key={feature.id} delay={0.07 * (idx + 1)}>
                  <a
                    href={`#${feature.sectionId}`}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollTo(`#${feature.sectionId}`)
                    }}
                    className="group flex items-center justify-between py-5 transition-colors hover:bg-white/[0.015]"
                  >
                    <div className="pr-4">
                      <span className="text-[11px] font-medium tracking-[0.16em] text-[#71717A]">
                        {feature.index}
                      </span>
                      <h3 className="mt-1 text-base font-medium text-[#F5F5F7] transition-colors group-hover:text-[#D8C4FF]">
                        {feature.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#A1A1AA]">{feature.description}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#71717A] transition-transform group-hover:translate-x-1 group-hover:text-[#F5F5F7]" />
                  </a>
                </ScrollReveal>
              ))}
            </div>
          </div>

          <div ref={videoWrapRef} className="relative lg:col-span-6">
            <ScrollReveal delay={0.14}>
              <div className="relative">
                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#050507]">
                  <video
                    ref={videoRef}
                    src="/videos/about-globe.mp4"
                    autoPlay={!reducedMotion}
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    aria-label="Global Financial Dataset Engine visualization"
                    className="h-[320px] w-full object-cover sm:h-[380px]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_55%,rgba(6,6,8,0.72)_100%)]"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3 text-[11px] tracking-[0.14em] text-[#71717A] uppercase">
                  <span>Global Financial Dataset Engine</span>
                  <span className="text-[#A8F5DA]">Pattern Detection</span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
