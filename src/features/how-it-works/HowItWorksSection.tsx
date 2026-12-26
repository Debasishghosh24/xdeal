import { Activity, Cpu, Database, Sparkles } from 'lucide-react'
import aiAlgorithmsImg from '../../assets/images/hero/hero-ai-algorithms.png'
import { ScrollReveal } from '../../components/animations/ScrollReveal'
import { SectionHeading } from '../../components/ui/SectionHeading'

const WORKFLOW_STAGES = [
  {
    step: '01',
    title: 'Market Data Collection',
    description:
      'Collects and structures large financial datasets across global market feeds for continuous evaluation.',
    icon: Database,
    accent: 'text-[#D8C4FF]',
  },
  {
    step: '02',
    title: 'AI Market Analysis',
    description:
      'Processes market data 24/7 faster than human analysis to detect emerging patterns and trends.',
    icon: Activity,
    accent: 'text-[#A8F5DA]',
  },
  {
    step: '03',
    title: 'Strategy Processing',
    description:
      'Machine learning algorithms evaluate opportunities to support smart automated investment strategies.',
    icon: Cpu,
    accent: 'text-[#D8C4FF]',
  },
  {
    step: '04',
    title: 'Market Insights',
    description:
      'Delivers transparent AI-based decision making and actionable investment insights.',
    icon: Sparkles,
    accent: 'text-[#A8F5DA]',
  },
]

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="relative border-t border-white/10 bg-[#060608] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="AI WORKFLOW"
            title="How XDeal AI"
            highlight="Works"
            description="A structured four-stage pipeline built around XDealAI's automated market analysis and transparent decision-making engine."
            align="center"
          />
        </ScrollReveal>

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-12">
          {/* Centerpiece Processor Artwork */}
          <div className="flex justify-center lg:col-span-4">
            <ScrollReveal>
              <img
                src={aiAlgorithmsImg}
                alt="XDealAI Neural Processor"
                className="h-auto w-56 object-contain [mask-image:radial-gradient(ellipse_at_center,black_64%,transparent_98%)] sm:w-64"
              />
            </ScrollReveal>
          </div>

          {/* 4-Stage Pipeline */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {WORKFLOW_STAGES.map((stage, idx) => {
              const Icon = stage.icon
              return (
                <ScrollReveal key={stage.step} delay={idx * 0.06}>
                  <div className="glass-surface border-holographic h-full rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                        <Icon className={`h-4 w-4 ${stage.accent}`} />
                      </span>
                      <span className="text-xs font-medium tracking-widest text-[#71717A]">
                        {stage.step}
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-[#F5F5F7]">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                      {stage.description}
                    </p>
                  </div>
                </ScrollReveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
