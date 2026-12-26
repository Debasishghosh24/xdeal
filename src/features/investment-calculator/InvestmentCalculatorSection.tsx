import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Calculator } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { ScrollReveal } from '../../components/animations/ScrollReveal'
import { Button } from '../../components/ui/Button'
import { GlassCard } from '../../components/ui/GlassCard'
import { SectionHeading } from '../../components/ui/SectionHeading'
import { CALCULATOR_CONTENT } from '../../constants/content'

interface CalculationResult {
  principal: number
  rate: number
  days: number
  profit: number
  total: number
}

export function InvestmentCalculatorSection() {
  const [amount, setAmount] = useState<string>('')
  const [rate, setRate] = useState<string>(String(CALCULATOR_CONTENT.plans[0].value))
  const [days, setDays] = useState<string>('')
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<CalculationResult | null>(null)

  const handleCalculate = (e: FormEvent) => {
    e.preventDefault()
    const parsedAmount = parseFloat(amount)
    const parsedRate = parseFloat(rate)
    const parsedDays = parseFloat(days)

    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      setError('Please enter a valid investment amount in USDT.')
      setResult(null)
      return
    }
    if (!Number.isFinite(parsedDays) || parsedDays <= 0) {
      setError('Please enter a valid duration in days.')
      setResult(null)
      return
    }

    setError(null)
    // Exact original formula from xdealai.com/script.js
    const profit = parsedAmount * parsedRate * parsedDays
    const total = parsedAmount + profit

    setResult({
      principal: parsedAmount,
      rate: parsedRate,
      days: parsedDays,
      profit,
      total,
    })
  }

  return (
    <section
      id="calculator"
      className="bg-dot-matrix relative border-t border-white/10 bg-[#050505] py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B98CFF]/10 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow={CALCULATOR_CONTENT.eyebrow}
            title="Investment"
            highlight="Calculator"
            align="center"
          />
        </ScrollReveal>

        <ScrollReveal delay={0.12} className="mt-12">
          <GlassCard className="mx-auto max-w-xl p-6 sm:p-10">
            <form onSubmit={handleCalculate} className="space-y-5" noValidate>
              <div>
                <label
                  htmlFor="amount"
                  className="mb-2 block text-xs font-medium tracking-wider text-[#A1A1AA] uppercase"
                >
                  Investment Amount (USDT)
                </label>
                <input
                  id="amount"
                  type="number"
                  min="0"
                  step="any"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder={CALCULATOR_CONTENT.amountPlaceholder}
                  className="w-full rounded-xl border border-white/12 bg-[#050505]/85 px-4 py-3.5 text-sm text-[#F5F5F7] placeholder-[#71717A] transition-colors focus:border-[#B98CFF] focus:outline-none"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="plan"
                    className="mb-2 block text-xs font-medium tracking-wider text-[#A1A1AA] uppercase"
                  >
                    Daily Plan
                  </label>
                  <select
                    id="plan"
                    value={rate}
                    onChange={(e) => setRate(e.target.value)}
                    className="w-full rounded-xl border border-white/12 bg-[#050505]/85 px-4 py-3.5 text-sm text-[#F5F5F7] transition-colors focus:border-[#B98CFF] focus:outline-none"
                  >
                    {CALCULATOR_CONTENT.plans.map((plan) => (
                      <option key={plan.value} value={plan.value} className="bg-[#0B0B0F]">
                        {plan.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="days"
                    className="mb-2 block text-xs font-medium tracking-wider text-[#A1A1AA] uppercase"
                  >
                    Duration (Days)
                  </label>
                  <input
                    id="days"
                    type="number"
                    min="1"
                    step="1"
                    value={days}
                    onChange={(e) => setDays(e.target.value)}
                    placeholder={CALCULATOR_CONTENT.daysPlaceholder}
                    className="w-full rounded-xl border border-white/12 bg-[#050505]/85 px-4 py-3.5 text-sm text-[#F5F5F7] placeholder-[#71717A] transition-colors focus:border-[#B98CFF] focus:outline-none"
                  />
                </div>
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-rose-400">
                  {error}
                </p>
              )}

              <Button type="submit" variant="primary" className="w-full justify-center py-3.5">
                <Calculator className="h-4 w-4" />
                <span>{CALCULATOR_CONTENT.buttonLabel}</span>
              </Button>
            </form>

            <AnimatePresence mode="wait">
              {result && (
                <motion.div
                  key={`${result.total}-${result.days}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3 }}
                  className="mt-7 rounded-2xl border border-[#A8F5DA]/30 bg-[#050505]/90 p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                    <span className="text-xs tracking-wider text-[#A1A1AA] uppercase">
                      Calculation Output
                    </span>
                    <span className="text-xs font-medium text-[#B98CFF]">
                      {(result.rate * 100).toFixed(0)}% Daily × {result.days} Days
                    </span>
                  </div>

                  <h3
                    id="result"
                    className="text-holographic mt-4 text-2xl font-bold sm:text-3xl"
                  >
                    Total Return: {result.total.toFixed(2)} USDT
                  </h3>

                  <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
                      <span className="block text-[#A1A1AA]">Principal</span>
                      <span className="mt-1 block font-semibold text-[#F5F5F7]">
                        {result.principal.toFixed(2)} USDT
                      </span>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
                      <span className="block text-[#A1A1AA]">Estimated Profit</span>
                      <span className="mt-1 block font-semibold text-[#A8F5DA]">
                        +{result.profit.toFixed(2)} USDT
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-[11px] text-[#71717A]">
                      Hypothetical projection only; not a guarantee of actual returns.
                    </span>
                    <Button to="/portal" variant="secondary" className="px-5 py-2 text-xs">
                      <span>Start Investing</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#A8F5DA]" />
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </GlassCard>
        </ScrollReveal>
      </div>
    </section>
  )
}
