import { Activity, Cpu, Database, Sparkles } from 'lucide-react'
import aiAlgorithmsImg from '../../assets/images/hero/hero-ai-algorithms.png'
import { ScrollReveal } from '../../components/animations/ScrollReveal'
import { SectionHeading } from '../../components/ui/SectionHeading'

const WORKFLOW_STAGES = [
  {
    step: '01',
    title: 'Dataset Ingestion',
    description:
      'XDealAI collects and structures historical and real-time market feeds across major trading pairs.',
    icon: Database,
    accent: 'text-[#D8C4FF]',
  },
  {
    step: '02',
    title: '24/7 Pattern Detection',
    description:
      'Processes price action and volume faster than manual analysis to surface emerging market trends.',
    icon: Activity,
    accent: 'text-[#A8F5DA]',
  },
  {
    step: '03',
    title: 'Strategy & Plan Modeling',
    description:
      'Evaluates automated strategy signals alongside XDealAI daily plan parameters (2% / 4% calculator modeling).',
    icon: Cpu,
    accent: 'text-[#D8C4FF]',
  },
  {
    step: '04',
    title: 'Portal & App Access',
    description:
      'Review chart insights on the web console and access your account via the XDealAI Portal or installed web app.',
    icon: Sparkles,
    accent: 'text-[#A8F5DA]',
  },
]

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="relative border-t border-white/10 bg-[#060608] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="XDEALAI WORKFLOW"
            title="How XDeal AI"
            highlight="Works"
            description="From market data ingestion to pattern detection and direct portal access, built around XDealAI's automated analysis engine."
            align="center"
          />
        </ScrollReveal>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12">
          <div className="flex justify-center lg:col-span-4">
            <ScrollReveal>
              <img
                src={aiAlgorithmsImg}
                alt="XDealAI Neural Processor"
                loading="lazy"
                decoding="async"
                className="h-auto w-56 object-contain [mask-image:radial-gradient(ellipse_at_center,black_64%,transparent_98%)] sm:w-64"
              />
            </ScrollReveal>
          </div>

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
