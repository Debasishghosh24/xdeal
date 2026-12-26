import { useInView } from 'framer-motion'
import { Activity, Cpu, Loader2, ShieldCheck } from 'lucide-react'
import { useContext, useEffect, useRef, useState } from 'react'
import { ScrollReveal } from '../../components/animations/ScrollReveal'
import { Button } from '../../components/ui/Button'
import { FEATURES_CONTENT } from '../../constants/content'
import { useSmoothScroll } from '../../hooks/useSmoothScroll'
import { MarketSelectionContext } from '../../providers/marketSelectionContext'
import { ChartToolbar } from '../trading-engine/components/ChartToolbar'
import {
  LightweightChartCanvas,
  type ChartHandle,
} from '../trading-engine/components/LightweightChartCanvas'
import { useMarketCandles } from '../trading-engine/hooks/useMarketCandles'
import type {
  ChartType,
  IndicatorKey,
  OhlcSnapshot,
  Timeframe,
} from '../trading-engine/types/market'

function formatPrice(val: number): string {
  if (val >= 1000) return val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  if (val >= 1) return val.toFixed(4)
  return val.toFixed(5)
}

export function RealTimeAnalysisSection() {
  const feature = FEATURES_CONTENT[1]
  const { selectedSymbol, selectSymbol } = useContext(MarketSelectionContext)
  const { scrollTo } = useSmoothScroll()

  const [timeframe, setTimeframe] = useState<Timeframe>('1h')
  const [chartType, setChartType] = useState<ChartType>('candlestick')
  const [activeIndicators, setActiveIndicators] = useState<IndicatorKey[]>(['sma'])
  const [hoverOhlc, setHoverOhlc] = useState<OhlcSnapshot | null>(null)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const chartRef = useRef<ChartHandle>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const isChartVisible = useInView(sectionRef, { amount: 0.05 })

  const {
    candles,
    status,
    errorMessage,
    lastUpdated,
    isLoadingOlder,
    loadOlderCandles,
  } = useMarketCandles(selectedSymbol, timeframe, isChartVisible || isFullscreen)

  const latestCandle = candles[candles.length - 1]
  const displayOhlc: OhlcSnapshot | null =
    hoverOhlc ??
    (latestCandle
      ? {
          open: latestCandle.open,
          high: latestCandle.high,
          low: latestCandle.low,
          close: latestCandle.close,
          volume: latestCandle.volume,
          changePercent:
            latestCandle.open !== 0
              ? ((latestCandle.close - latestCandle.open) / latestCandle.open) * 100
              : 0,
          time: Number(latestCandle.time),
        }
      : null)

  const toggleIndicator = (key: IndicatorKey) => {
    setActiveIndicators((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    )
  }

  useEffect(() => {
    if (!isFullscreen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsFullscreen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isFullscreen])

  const statusBadge =
    status === 'live'
      ? { label: 'Live · Binance Public Stream', dot: 'bg-[#A8F5DA]', text: 'text-[#A8F5DA]' }
      : status === 'stale'
        ? { label: 'Reconnecting Stream…', dot: 'bg-amber-400', text: 'text-amber-300' }
        : status === 'demo'
          ? { label: 'Demo Data (Live Feed Unavailable)', dot: 'bg-[#B98CFF]', text: 'text-[#D8C4FF]' }
          : status === 'error'
            ? { label: 'Feed Error', dot: 'bg-rose-400', text: 'text-rose-300' }
            : { label: 'Loading Candles…', dot: 'bg-[#A1A1AA]', text: 'text-[#A1A1AA]' }

  return (
    <section
      ref={sectionRef}
      id={feature.sectionId}
      className="relative border-t border-white/10 bg-[#050505] py-16 sm:py-24"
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
                <span className={`inline-flex items-center gap-2 text-xs font-medium ${statusBadge.text}`}>
                  <span className={`h-2 w-2 rounded-full ${statusBadge.dot}`} />
                  {statusBadge.label}
                </span>
                <Button to="/portal" variant="secondary" className="px-4 py-1.5 text-xs">
                  Start Investing
                </Button>
              </div>
            </div>

            {/* Main Console Body */}
            <div className="divide-y divide-white/10">
              {/* Full-Width Interactive TradingView Lightweight Chart */}
              <div
                className={
                  isFullscreen
                    ? 'fixed inset-0 z-50 flex flex-col bg-[#050507] p-4 sm:p-6'
                    : 'p-5 sm:p-7'
                }
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-medium tracking-[0.16em] text-[#A1A1AA] uppercase">
                      MARKET PATTERN RECOGNITION
                    </div>
                    <h2 className="mt-1 text-2xl font-semibold text-[#F5F5F7] sm:text-3xl">
                      AI Powered <span className="text-holographic">Trading Engine</span>
                    </h2>
                  </div>

                  {displayOhlc && (
                    <div className="flex flex-wrap items-center gap-3 rounded-xl border border-white/10 bg-[#050507]/90 px-3.5 py-2 text-[11px] tabular-nums">
                      <span className="text-[#71717A]">
                        O <span className="text-[#F5F5F7]">{formatPrice(displayOhlc.open)}</span>
                      </span>
                      <span className="text-[#71717A]">
                        H <span className="text-[#A8F5DA]">{formatPrice(displayOhlc.high)}</span>
                      </span>
                      <span className="text-[#71717A]">
                        L <span className="text-[#F472B6]">{formatPrice(displayOhlc.low)}</span>
                      </span>
                      <span className="text-[#71717A]">
                        C <span className="font-semibold text-[#F5F5F7]">{formatPrice(displayOhlc.close)}</span>
                      </span>
                      <span
                        className={
                          displayOhlc.changePercent >= 0 ? 'text-[#A8F5DA]' : 'text-[#F472B6]'
                        }
                      >
                        {displayOhlc.changePercent >= 0 ? '+' : ''}
                        {displayOhlc.changePercent.toFixed(2)}%
                      </span>
                    </div>
                  )}
                </div>

                {/* Chart Box */}
                <div
                  className={`mt-5 flex flex-col rounded-2xl border border-white/10 bg-[#050507]/95 p-3.5 sm:p-4 ${
                    isFullscreen ? 'flex-1' : ''
                  }`}
                >
                  <ChartToolbar
                    selectedSymbol={selectedSymbol}
                    onSelectSymbol={(sym) => selectSymbol(sym, false)}
                    timeframe={timeframe}
                    onChangeTimeframe={setTimeframe}
                    chartType={chartType}
                    onChangeChartType={setChartType}
                    activeIndicators={activeIndicators}
                    onToggleIndicator={toggleIndicator}
                    onFitContent={() => chartRef.current?.fitContent()}
                    onResetView={() => chartRef.current?.resetView()}
                    onScrollToLatest={() => chartRef.current?.scrollToLatest()}
                    isFullscreen={isFullscreen}
                    onToggleFullscreen={() => setIsFullscreen((prev) => !prev)}
                  />

                  <div className="relative mt-3 flex-1">
                    {candles.length === 0 ? (
                      <div className="flex h-[360px] items-center justify-center gap-2 text-xs text-[#A1A1AA] sm:h-[440px] lg:h-[500px]">
                        <Loader2 className="h-4 w-4 animate-spin text-[#B98CFF]" />
                        <span>Loading market candles…</span>
                      </div>
                    ) : (
                      <LightweightChartCanvas
                        ref={chartRef}
                        candles={candles}
                        chartType={chartType}
                        activeIndicators={activeIndicators}
                        onHoverOhlc={setHoverOhlc}
                        onLoadOlder={() => void loadOlderCandles()}
                        heightClassName={
                          isFullscreen
                            ? 'h-[calc(100vh-220px)]'
                            : 'h-[360px] sm:h-[440px] lg:h-[500px]'
                        }
                      />
                    )}

                    {status === 'loading' && candles.length > 0 && (
                      <div className="pointer-events-none absolute top-3 right-3 z-20 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#050507]/90 px-3 py-1.5 text-[11px] font-medium text-[#D8C4FF] backdrop-blur-md">
                        <Loader2 className="h-3.5 w-3.5 animate-spin text-[#B98CFF]" />
                        <span>Updating {selectedSymbol}…</span>
                      </div>
                    )}

                    {isLoadingOlder && (
                      <div className="pointer-events-none absolute top-3 left-3 z-20 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#050507]/90 px-3 py-1.5 text-[11px] font-medium text-[#D8C4FF] backdrop-blur-md">
                        <Loader2 className="h-3.5 w-3.5 animate-spin text-[#A8F5DA]" />
                        <span>Loading older history…</span>
                      </div>
                    )}
                  </div>

                  {/* Attribution & Timestamp */}
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2.5 text-[11px] text-[#71717A]">
                    <span>
                      {status === 'demo'
                        ? errorMessage ?? 'Demo Data — Offline Fallback'
                        : 'Market data via Binance Public API · Informational only'}
                    </span>
                    {lastUpdated && (
                      <span>
                        Updated {new Date(lastUpdated).toLocaleTimeString()}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Bottom 3-Column Feature Strip */}
              <div className="grid gap-4 p-5 sm:p-7 md:grid-cols-3">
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
                      onClick={(e) => {
                        e.preventDefault()
                        scrollTo(item.href)
                      }}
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
