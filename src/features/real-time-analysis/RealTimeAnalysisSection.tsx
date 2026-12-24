import { Activity, Cpu, ShieldCheck } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { ScrollReveal } from '../../components/animations/ScrollReveal'
import { Button } from '../../components/ui/Button'
import { FEATURES_CONTENT, PORTAL_URL } from '../../constants/content'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

type Timeframe = '1m' | '5m' | '15m' | '1h' | '4h' | '1D'
const TIMEFRAMES: Timeframe[] = ['1m', '5m', '15m', '1h', '4h', '1D']
const PAIRS = ['BTC/USDT', 'ETH/USDT', 'SOL/USDT'] as const

interface Candle {
  open: number
  close: number
  high: number
  low: number
  volume: number
}

function generateCandles(seed: number, count = 48): Candle[] {
  const list: Candle[] = []
  let prev = 66000 + seed * 120
  for (let i = 0; i < count; i++) {
    const wave = Math.sin((i + seed) * 0.28) * 340 + Math.cos((i + seed) * 0.14) * 210
    const delta = wave * 0.35 + (i % 3 === 0 ? 1 : -1) * 140
    const open = prev
    const close = Math.max(65200, Math.min(68800, open + delta))
    const high = Math.max(open, close) + 120 + ((i * 37) % 180)
    const low = Math.min(open, close) - 110 - ((i * 29) % 160)
    const volume = 25 + ((i * 53 + seed * 17) % 75)
    list.push({ open, close, high, low, volume })
    prev = close
  }
  return list
}

export function RealTimeAnalysisSection() {
  const feature = FEATURES_CONTENT[1]
  const [timeframe, setTimeframe] = useState<Timeframe>('1h')
  const [pairIndex, setPairIndex] = useState(0)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reducedMotion = usePrefersReducedMotion()

  const seed = useMemo(
    () => TIMEFRAMES.indexOf(timeframe) * 7 + pairIndex * 13,
    [timeframe, pairIndex]
  )

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const candles = generateCandles(seed)

    const draw = () => {
      const w = canvas.width
      const h = canvas.height
      ctx.clearRect(0, 0, w, h)

      const padRight = 66
      const padBottom = 26
      const chartW = w - padRight
      const chartH = h - padBottom
      const minPrice = 65000
      const maxPrice = 69200
      const toY = (p: number) =>
        chartH - ((p - minPrice) / (maxPrice - minPrice)) * (chartH - 20) - 10

      // Grid lines + right price axis labels
      ctx.font = '11px Inter, sans-serif'
      ctx.textAlign = 'left'
      for (let p = 65500; p <= 69000; p += 500) {
        const y = toY(p)
        ctx.strokeStyle = 'rgba(255,255,255,0.05)'
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(chartW, y)
        ctx.stroke()

        ctx.fillStyle = '#71717A'
        ctx.fillText(p.toLocaleString('en-US', { minimumFractionDigits: 2 }), chartW + 8, y + 4)
      }

      const step = chartW / candles.length
      const candleW = Math.max(4, step * 0.56)

      // Volume bars at bottom
      candles.forEach((c, idx) => {
        const x = idx * step + step * 0.5 - candleW * 0.5
        const isBull = c.close >= c.open
        const barH = (c.volume / 100) * 42
        ctx.fillStyle = isBull ? 'rgba(168, 245, 218, 0.24)' : 'rgba(185, 140, 255, 0.22)'
        ctx.fillRect(x, chartH - barH, candleW, barH)
      })

      // Candlesticks matched to UI mint & holographic purple/rose
      candles.forEach((c, idx) => {
        const cx = idx * step + step * 0.5
        const isBull = c.close >= c.open
        const color = isBull ? '#A8F5DA' : '#F472B6'

        ctx.strokeStyle = color
        ctx.lineWidth = 1.2
        ctx.beginPath()
        ctx.moveTo(cx, toY(c.high))
        ctx.lineTo(cx, toY(c.low))
        ctx.stroke()

        const yOpen = toY(c.open)
        const yClose = toY(c.close)
        const bodyTop = Math.min(yOpen, yClose)
        const bodyH = Math.max(2.5, Math.abs(yClose - yOpen))
        ctx.fillStyle = color
        ctx.fillRect(cx - candleW * 0.5, bodyTop, candleW, bodyH)
      })

      // Moving Average Line 1 (Holographic Purple)
      ctx.strokeStyle = '#B98CFF'
      ctx.lineWidth = 1.6
      ctx.beginPath()
      candles.forEach((_, idx) => {
        const slice = candles.slice(Math.max(0, idx - 5), idx + 1)
        const avg = slice.reduce((acc, c) => acc + c.close, 0) / slice.length
        const cx = idx * step + step * 0.5
        const cy = toY(avg)
        if (idx === 0) ctx.moveTo(cx, cy)
        else ctx.lineTo(cx, cy)
      })
      ctx.stroke()

      // Moving Average Line 2 (Soft Lavender / Silver)
      ctx.strokeStyle = '#D8C4FF'
      ctx.lineWidth = 1.25
      ctx.beginPath()
      candles.forEach((_, idx) => {
        const slice = candles.slice(Math.max(0, idx - 10), idx + 1)
        const avg = slice.reduce((acc, c) => acc + c.close, 0) / slice.length
        const cx = idx * step + step * 0.5
        const cy = toY(avg)
        if (idx === 0) ctx.moveTo(cx, cy)
        else ctx.lineTo(cx, cy)
      })
      ctx.stroke()

      // Highlighted last price badge on right axis
      const lastClose = candles[candles.length - 1].close
      const lastY = toY(lastClose)
      ctx.fillStyle = '#A8F5DA'
      ctx.fillRect(chartW + 4, lastY - 9, 60, 18)
      ctx.fillStyle = '#050505'
      ctx.font = 'bold 10px Inter, sans-serif'
      ctx.fillText(lastClose.toFixed(2), chartW + 8, lastY + 3.5)
    }

    draw()

    if (reducedMotion) return
    const timer = window.setInterval(() => {
      const last = candles[candles.length - 1]
      const nextOpen = last.close
      const delta = (Math.random() - 0.48) * 320
      const nextClose = Math.max(65400, Math.min(68600, nextOpen + delta))
      candles.shift()
      candles.push({
        open: nextOpen,
        close: nextClose,
        high: Math.max(nextOpen, nextClose) + Math.random() * 160,
        low: Math.min(nextOpen, nextClose) - Math.random() * 160,
        volume: 25 + Math.random() * 70,
      })
      draw()
    }, 1200)

    return () => window.clearInterval(timer)
  }, [seed, reducedMotion])

  return (
    <section
      id={feature.sectionId}
      className="relative border-t border-white/10 bg-[#050505] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="glass-surface border-holographic overflow-hidden rounded-3xl">
            {/* Top Console Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-7">
              <div className="flex items-center gap-3">
                <img
                  src="/images/xdeal-mark.jpg"
                  alt="XDealAI"
                  className="h-7 w-7 rounded-md border border-white/15 object-cover"
                />
                <span className="text-sm font-medium text-[#F5F5F7]">
                  XDealAI <span className="text-[#71717A]">| Engine Console</span>
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <span className="inline-flex items-center gap-2 text-xs font-medium text-[#A8F5DA]">
                  <span className="h-2 w-2 rounded-full bg-[#A8F5DA] shadow-[0_0_8px_#A8F5DA]" />
                  Real Time Analysis · 24/7
                </span>
                <Button
                  href={PORTAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  className="px-4 py-1.5 text-xs"
                >
                  Start Investing
                </Button>
              </div>
            </div>

            {/* Main Console Grid */}
            <div className="grid divide-y divide-white/10 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
              {/* Left: Market Pattern Recognition + Candlestick Chart */}
              <div className="p-5 sm:p-7 lg:col-span-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-medium tracking-[0.16em] text-[#A1A1AA] uppercase">
                      MARKET PATTERN RECOGNITION
                    </div>
                    <h2 className="mt-1 text-2xl font-semibold text-[#F5F5F7] sm:text-3xl">
                      AI Powered <span className="text-holographic">Trading Engine</span>
                    </h2>
                  </div>
                  <span className="rounded-full border border-[#B98CFF]/35 bg-[#B98CFF]/10 px-4 py-1.5 text-xs font-medium text-[#D8C4FF]">
                    Automated Strategy
                  </span>
                </div>

                {/* Inner Chart Panel */}
                <div className="mt-6 rounded-2xl border border-white/10 bg-[#050507]/90 p-4">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
                    <div className="flex flex-wrap items-center gap-2">
                      {PAIRS.map((pair, idx) => (
                        <button
                          key={pair}
                          type="button"
                          onClick={() => setPairIndex(idx)}
                          className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                            pairIndex === idx
                              ? 'border-[#B98CFF]/50 bg-[#B98CFF]/15 text-[#D8C4FF]'
                              : 'border-white/10 bg-white/[0.03] text-[#A1A1AA] hover:text-[#F5F5F7]'
                          }`}
                        >
                          {pair}
                        </button>
                      ))}
                      <span className="ml-1 text-[11px] text-[#71717A]">
                        Illustrative Pattern Feed
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-1">
                      {TIMEFRAMES.map((tf) => (
                        <button
                          key={tf}
                          type="button"
                          onClick={() => setTimeframe(tf)}
                          className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                            timeframe === tf
                              ? 'bg-[#B98CFF] text-[#050505]'
                              : 'text-[#A1A1AA] hover:bg-white/[0.05] hover:text-[#F5F5F7]'
                          }`}
                        >
                          {tf}
                        </button>
                      ))}
                    </div>
                  </div>

                  <canvas
                    ref={canvasRef}
                    width={760}
                    height={300}
                    aria-label="XDealAI Pattern Recognition Candlestick Chart"
                    className="h-[240px] w-full sm:h-[300px]"
                  />
                </div>
              </div>

              {/* Right: Original 3 Feature Cards */}
              <div className="flex flex-col justify-center gap-4 p-5 sm:p-7 lg:col-span-4">
                {[
                  {
                    icon: Cpu,
                    title: FEATURES_CONTENT[0].title,
                    description: FEATURES_CONTENT[0].description,
                    href: `#${FEATURES_CONTENT[0].sectionId}`,
                    accent: 'text-[#D8C4FF] border-[#B98CFF]/30 bg-[#B98CFF]/10',
                  },
                  {
                    icon: Activity,
                    title: FEATURES_CONTENT[1].title,
                    description: FEATURES_CONTENT[1].description,
                    href: `#${FEATURES_CONTENT[1].sectionId}`,
                    accent: 'text-[#A8F5DA] border-[#A8F5DA]/30 bg-[#A8F5DA]/10',
                  },
                  {
                    icon: ShieldCheck,
                    title: FEATURES_CONTENT[2].title,
                    description: FEATURES_CONTENT[2].description,
                    href: `#${FEATURES_CONTENT[2].sectionId}`,
                    accent: 'text-[#D8C4FF] border-white/15 bg-white/[0.05]',
                  },
                ].map((item) => {
                  const Icon = item.icon
                  return (
                    <a
                      key={item.title}
                      href={item.href}
                      className="rounded-2xl border border-white/10 bg-[#0B0B0F]/80 p-5 transition-colors hover:border-[#B98CFF]/45"
                    >
                      <div className="flex items-start gap-3.5">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${item.accent}`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <h3 className="text-sm font-semibold text-[#F5F5F7]">
                            {item.title}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </a>
                  )
                })}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
