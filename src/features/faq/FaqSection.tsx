import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { ScrollReveal } from '../../components/animations/ScrollReveal'
import { SectionHeading } from '../../components/ui/SectionHeading'

interface FaqItem {
  question: string
  answer: string
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is XDeal AI?',
    answer:
      'XDealAI is an AI-based trading platform that uses machine learning algorithms to analyze large financial datasets, detect market patterns, and deliver automated investment insights.',
  },
  {
    question: 'How does XDeal AI work?',
    answer:
      'XDealAI collects and processes market data 24/7 faster than manual human analysis, using machine learning models to identify trends and support transparent AI-based decision making.',
  },
  {
    question: 'How can I download the Android app?',
    answer:
      'Click any Download App or Download APK button on the website to download the official Android package (XDEAL-1-v1.0.apk). Note that this APK is for Android devices only.',
  },
  {
    question: 'How does the investment calculator work?',
    answer:
      'Enter an investment amount in USDT, choose a plan rate (4% Daily or 2% Daily), and enter the duration in days. The calculator computes a hypothetical projection using: profit = amount × rate × days, and total = amount + profit. Calculator outputs are illustrative projections and not guaranteed returns.',
  },
  {
    question: 'Where does the market data come from?',
    answer:
      'The interactive market ticker, market explorer, and Trading Engine chart stream public market data from Binance Public REST & WebSocket APIs (with optional CoinGecko metadata) for informational analysis only.',
  },
  {
    question: 'What are the risks associated with cryptocurrency markets?',
    answer:
      'Cryptocurrency markets are highly volatile and involve significant risk of capital loss. Historical price action, technical indicators, and hypothetical calculator projections do not guarantee future performance. Users should evaluate their own risk tolerance before participating.',
  },
  {
    question: 'How can users contact support?',
    answer:
      'You can reach XDealAI via the Contact Us section below or visit our office at Jafza One - D55 Tower A 11th Floor, Mina Jebel Ali, Dubai. (Additional dedicated support email/SLA details are pending company confirmation.)',
  },
]

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section
      id="faq"
      className="relative border-t border-white/10 bg-[#050505] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="FREQUENTLY ASKED QUESTIONS"
            title="Common"
            highlight="Questions"
            align="center"
          />
        </ScrollReveal>

        <div className="mt-12 space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <ScrollReveal key={item.question} delay={idx * 0.04}>
                <div className="glass-surface border-holographic overflow-hidden rounded-2xl">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left cursor-pointer"
                  >
                    <span className="text-sm font-semibold text-[#F5F5F7] sm:text-base">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#B98CFF] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-white/10 px-6 py-4 text-sm leading-relaxed text-[#A1A1AA]">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
