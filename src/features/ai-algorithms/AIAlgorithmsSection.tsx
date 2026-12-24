import { Cpu, GitBranch, Plus, Sparkles, TrendingUp } from 'lucide-react'
import { useState } from 'react'
import { ScrollReveal } from '../../components/animations/ScrollReveal'
import { SectionHeading } from '../../components/ui/SectionHeading'
import { FEATURES_CONTENT } from '../../constants/content'

interface ProcessorNode {
  id: string
  label: string
  detail: string
  icon: typeof Cpu
}

const NODES: ProcessorNode[] = [
  {
    id: 'datasets',
    label: 'Financial Datasets',
    detail: 'Ingests large financial datasets for structured pattern recognition.',
    icon: GitBranch,
  },
  {
    id: 'trends',
    label: 'Trend Identification',
    detail: 'Machine learning identifies trends and opportunities.',
    icon: TrendingUp,
  },
  {
    id: 'strategies',
    label: 'Automated Strategies',
    detail: 'Delivers smart automated investment strategies faster than human analysis.',
    icon: Sparkles,
  },
]

export function AIAlgorithmsSection() {
  const feature = FEATURES_CONTENT[0]
  const [activeNode, setActiveNode] = useState<string>(NODES[1].id)

  return (
    <section
      id={feature.sectionId}
      className="bg-tech-grid relative border-t border-white/10 bg-[#050505] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow={`${feature.index} — CORE ENGINE`}
            title="AI"
            highlight="Algorithms"
            description={feature.description}
            align="center"
          />
        </ScrollReveal>

        {/* Reference Video Style Orthogonal Architecture Diagram */}
        <ScrollReveal delay={0.14} className="mt-16">
          <div className="relative rounded-3xl border border-white/10 bg-[#08080B]/80 p-6 sm:p-10 lg:p-14">
            {/* Corner Reticles */}
            <span className="pointer-events-none absolute top-4 left-4 h-3 w-3 border-t border-l border-white/25" />
            <span className="pointer-events-none absolute top-4 right-4 h-3 w-3 border-t border-r border-white/25" />
            <span className="pointer-events-none absolute bottom-4 left-4 h-3 w-3 border-b border-l border-white/25" />
            <span className="pointer-events-none absolute right-4 bottom-4 h-3 w-3 border-r border-b border-white/25" />

            <div className="relative z-10 grid items-center gap-8 lg:grid-cols-3">
              {/* Left Nodes */}
              <div className="flex flex-col gap-4">
                {NODES.slice(0, 2).map((node) => {
                  const Icon = node.icon
                  const isSelected = activeNode === node.id
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setActiveNode(node.id)}
                      className={`group flex w-full items-center justify-between rounded-2xl border p-4 text-left transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? 'border-white/30 bg-white/[0.05]'
                          : 'border-white/10 bg-transparent hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03]">
                          <Icon className="h-4 w-4 text-[#D8C4FF]" />
                        </span>
                        <div>
                          <div className="text-sm font-medium text-[#F5F5F7]">
                            {node.label}
                          </div>
                          <div className="text-[11px] text-[#71717A]">Inspect module</div>
                        </div>
                      </div>
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-full border transition-transform ${
                          isSelected
                            ? 'rotate-45 border-[#A8F5DA]/60 text-[#A8F5DA]'
                            : 'border-white/15 text-[#71717A]'
                        }`}
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  )
                })}
              </div>

              {/* Center Sculpted Processor */}
              <div className="flex flex-col items-center justify-center py-6">
                <div className="relative flex h-40 w-40 items-center justify-center rounded-3xl border border-white/15 bg-[#050505] shadow-[0_20px_60px_rgba(0,0,0,0.8)]">
                  <div className="absolute inset-2 rounded-2xl border border-white/10" />
                  <div className="text-center">
                    <Cpu className="mx-auto h-9 w-9 text-[#D8C4FF]" />
                    <span className="text-holographic mt-2.5 block text-base font-semibold">
                      XDeal Engine
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Node & Active Readout */}
              <div className="flex flex-col gap-4">
                {(() => {
                  const node = NODES[2]
                  const Icon = node.icon
                  const isSelected = activeNode === node.id
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setActiveNode(node.id)}
                      className={`group flex w-full items-center justify-between rounded-2xl border p-4 text-left transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? 'border-white/30 bg-white/[0.05]'
                          : 'border-white/10 bg-transparent hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03]">
                          <Icon className="h-4 w-4 text-[#A8F5DA]" />
                        </span>
                        <div>
                          <div className="text-sm font-medium text-[#F5F5F7]">
                            {node.label}
                          </div>
                          <div className="text-[11px] text-[#71717A]">Inspect module</div>
                        </div>
                      </div>
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-full border transition-transform ${
                          isSelected
                            ? 'rotate-45 border-[#A8F5DA]/60 text-[#A8F5DA]'
                            : 'border-white/15 text-[#71717A]'
                        }`}
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  )
                })()}

                <div className="rounded-2xl border border-white/10 bg-[#050505]/90 p-5">
                  <div className="text-[11px] font-medium tracking-[0.16em] text-[#71717A] uppercase">
                    Active Module
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#F5F5F7]">
                    {NODES.find((n) => n.id === activeNode)?.label}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                    {NODES.find((n) => n.id === activeNode)?.detail}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
