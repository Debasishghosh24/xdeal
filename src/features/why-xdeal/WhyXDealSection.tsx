import { Activity, Cpu, ShieldCheck, Smartphone } from 'lucide-react'
import { ScrollReveal } from '../../components/animations/ScrollReveal'
import { SectionHeading } from '../../components/ui/SectionHeading'

export function WhyXDealSection() {
  return (
    <section
      id="why-xdeal"
      className="relative border-t border-white/10 bg-[#050505] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="XDEALAI PLATFORM"
            title="Why"
            highlight="XDeal AI"
            description="Built to combine interactive chart analysis, transparent plan modeling, and direct Android access in one unified experience."
          />
        </ScrollReveal>

        <div className="mt-10 grid gap-4 md:grid-cols-12">
          <ScrollReveal className="md:col-span-7">
            <div className="glass-surface border-holographic flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8">
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#B98CFF]/30 bg-[#B98CFF]/10 text-[#D8C4FF]">
                  <Cpu className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-xl font-semibold text-[#F5F5F7]">
                  XDealAI Trading Engine
                </h3>
                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#A1A1AA]">
                  Combines interactive candlestick charts, volume histograms, and computed
                  technical indicators (SMA, EMA, RSI, MACD) with XDealAI&apos;s automated
                  market pattern analysis.
                </p>
              </div>
              <div className="mt-6 border-t border-white/10 pt-4 text-xs text-[#71717A]">
                Real-time public market feeds + technical indicator overlays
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
                  24/7 Market Monitoring
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                  Continuously processes market datasets without manual monitoring gaps,
                  delivering faster insights than manual chart review.
                </p>
              </div>
              <div className="mt-6 border-t border-white/10 pt-4 text-xs text-[#71717A]">
                Continuous trend & dataset evaluation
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
                  Transparent Plan Calculator
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                  Model USDT investment duration and daily plan rates (2% or 4% daily)
                  with clear hypothetical return breakdowns before proceeding.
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
                  Web Portal + Installable PWA
                </h3>
                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#A1A1AA]">
                  Access your account through the XDealAI Portal or install XDeal AI
                  directly to your home screen on supported mobile and desktop browsers.
                </p>
              </div>
              <div className="mt-6 border-t border-white/10 pt-4 text-xs text-[#71717A]">
                Standalone web app + web portal access
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
