import { Activity, Cpu, ShieldCheck, Smartphone } from 'lucide-react'
import { ScrollReveal } from '../../components/animations/ScrollReveal'
import { SectionHeading } from '../../components/ui/SectionHeading'

export function WhyXDealSection() {
  return (
    <section
      id="why-xdeal"
      className="relative border-t border-white/10 bg-[#050505] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="PLATFORM CAPABILITIES"
            title="Why"
            highlight="XDeal AI"
            description="Designed to combine automated market analysis, transparent AI decisioning, and direct Android accessibility."
          />
        </ScrollReveal>

        {/* Asymmetrical Bento Grid */}
        <div className="mt-12 grid gap-4 md:grid-cols-12">
          <ScrollReveal className="md:col-span-7">
            <div className="glass-surface border-holographic flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8">
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#B98CFF]/30 bg-[#B98CFF]/10 text-[#D8C4FF]">
                  <Cpu className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-xl font-semibold text-[#F5F5F7]">
                  AI-Powered Market Engine
                </h3>
                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#A1A1AA]">
                  XDealAI uses artificial intelligence to analyze large financial datasets,
                  detect patterns, and identify trading opportunities faster than manual
                  human analysis.
                </p>
              </div>
              <div className="mt-6 border-t border-white/10 pt-4 text-xs text-[#71717A]">
                Automated pattern recognition across global market feeds
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.08} className="md:col-span-5">
            <div className="glass-surface border-holographic flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8">
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#A8F5DA]/30 bg-[#A8F5DA]/10 text-[#A8F5DA]">
                  <Activity className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-xl font-semibold text-[#F5F5F7]">
                  24/7 Real-Time Analysis
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                  Market data analyzed continuously for smarter, data-informed decisions
                  without manual monitoring gaps.
                </p>
              </div>
              <div className="mt-6 border-t border-white/10 pt-4 text-xs text-[#71717A]">
                Continuous chart & indicator inspection
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.12} className="md:col-span-5">
            <div className="glass-surface border-holographic flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8">
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] text-[#D8C4FF]">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-xl font-semibold text-[#F5F5F7]">
                  Transparent AI Decisioning
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                  Structured, transparent AI-based decision making paired with an
                  interactive return calculator for plan exploration.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.16} className="md:col-span-7">
            <div className="glass-surface border-holographic flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8">
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#A8F5DA]/30 bg-[#A8F5DA]/10 text-[#A8F5DA]">
                  <Smartphone className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-xl font-semibold text-[#F5F5F7]">
                  Android Mobile Accessibility
                </h3>
                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#A1A1AA]">
                  Access XDealAI directly from your Android device using the official
                  XDEAL-1-v1.0.apk package or connect via the web portal.
                </p>
              </div>
              <div className="mt-6 border-t border-white/10 pt-4 text-xs text-[#71717A]">
                Web portal + direct Android APK v1.0
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
