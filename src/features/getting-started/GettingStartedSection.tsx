import { ArrowRight, ArrowUpRight, Calculator, Download, Globe } from 'lucide-react'
import { ScrollReveal } from '../../components/animations/ScrollReveal'
import { AppDownloadButton } from '../../components/ui/AppDownloadButton'
import { Button } from '../../components/ui/Button'
import { SectionHeading } from '../../components/ui/SectionHeading'
import { useSmoothScroll } from '../../hooks/useSmoothScroll'

export function GettingStartedSection() {
  const { scrollTo } = useSmoothScroll()

  return (
    <section
      id="getting-started"
      className="relative border-t border-white/10 bg-[#060608] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="ONBOARDING"
            title="Getting"
            highlight="Started"
            description="Start using XDealAI in three steps: install the Android app, access the XDealAI Portal, and inspect market tools."
            align="center"
          />
        </ScrollReveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <ScrollReveal>
            <div className="glass-surface border-holographic flex h-full flex-col justify-between rounded-2xl p-6">
              <div>
                <div className="flex items-center justify-between text-xs text-[#71717A]">
                  <span>STEP 01</span>
                  <Download className="h-4 w-4 text-[#A8F5DA]" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#F5F5F7]">
                  Download XDealAI APK
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  Download the official Android application (`XDEAL-1-v1.0.apk`) directly
                  to your Android device.
                </p>
              </div>
              <div className="mt-6">
                <AppDownloadButton
                  variant="outline"
                  wrapperClassName="w-full"
                  className="w-full justify-center"
                />
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.08}>
            <div className="glass-surface border-holographic flex h-full flex-col justify-between rounded-2xl p-6">
              <div>
                <div className="flex items-center justify-between text-xs text-[#71717A]">
                  <span>STEP 02</span>
                  <Globe className="h-4 w-4 text-[#D8C4FF]" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#F5F5F7]">
                  Login or Register
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  Open the XDealAI Portal to sign in with your Login ID or complete new
                  account registration.
                </p>
              </div>
              <div className="mt-6">
                <Button to="/portal" variant="primary" className="w-full justify-center">
                  <span>Start Investing</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.16}>
            <div className="glass-surface border-holographic flex h-full flex-col justify-between rounded-2xl p-6">
              <div>
                <div className="flex items-center justify-between text-xs text-[#71717A]">
                  <span>STEP 03</span>
                  <Calculator className="h-4 w-4 text-[#A8F5DA]" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#F5F5F7]">
                  Inspect Charts & Calculator
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  Use the Trading Engine chart and USDT calculator to evaluate market
                  conditions and plan projections.
                </p>
              </div>
              <div className="mt-6">
                <Button
                  href="#calculator"
                  variant="secondary"
                  onClick={(e) => {
                    e.preventDefault()
                    scrollTo('#calculator')
                  }}
                  className="w-full justify-center"
                >
                  <span>Open Calculator</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
