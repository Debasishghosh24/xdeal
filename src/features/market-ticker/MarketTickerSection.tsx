import { useInView } from 'framer-motion'
import { useContext, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { MarketSelectionContext } from '../../providers/marketSelectionContext'

function MiniSparkline({ points, positive }: { points: number[]; positive: boolean }) {
  if (points.length < 2) return null
  const min = Math.min(...points)
  const max = Math.max(...points)
  const span = max - min || 1
  const w = 52
  const h = 18
  const d = points
    .map((p, i) => {
      const x = (i / (points.length - 1)) * w
      const y = h - ((p - min) / span) * (h - 2) - 1
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none" aria-hidden="true">
      <path
        d={d}
        stroke={positive ? '#A8F5DA' : '#F472B6'}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function formatTickerPrice(price: number): string {
  if (price >= 1000) return `$${price.toLocaleString('en-US', { maximumFractionDigits: 0 })}`
  if (price >= 1) return `$${price.toFixed(2)}`
  return `$${price.toFixed(4)}`
}

export function MarketTickerSection() {
  const { markets, marketsLoading, marketsError, selectSymbol } =
    useContext(MarketSelectionContext)
  const reducedMotion = usePrefersReducedMotion()
  const [paused, setPaused] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { amount: 0.05 })

  if (marketsError && markets.length === 0) {
    return null
  }

  const items = markets.length > 0 ? [...markets, ...markets] : []
  const shouldPause = paused || !isInView

  return (
    <section
      ref={sectionRef}
      aria-label="Live Cryptocurrency Market Ticker"
      className="relative w-full overflow-hidden border-t border-b border-white/10 bg-[#050507] py-3"
    >
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="overflow-x-auto sm:overflow-hidden"
      >
        {marketsLoading && markets.length === 0 ? (
          <div className="mx-auto flex max-w-7xl items-center justify-center gap-6 px-4 py-1 text-xs text-[#71717A]">
            <span>Loading live market ticker…</span>
          </div>
        ) : (
          <div
            className={`flex w-max items-center gap-4 px-4 ${
              reducedMotion ? '' : 'animate-marquee'
            }`}
            style={shouldPause ? { animationPlayState: 'paused' } : undefined}
          >
            {items.map((coin, idx) => {
              const positive = coin.change24h >= 0
              return (
                <button
                  key={`${coin.symbol}-${idx}`}
                  type="button"
                  onClick={() => selectSymbol(coin.symbol, true)}
                  className="inline-flex shrink-0 items-center gap-3 rounded-full border border-white/10 bg-white/[0.02] px-4 py-1.5 text-xs transition-colors hover:border-[#B98CFF]/50 hover:bg-white/[0.05] cursor-pointer"
                >
                  {coin.logoUrl ? (
                    <img
                      src={coin.logoUrl}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="h-4 w-4 rounded-full object-contain"
                    />
                  ) : (
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: coin.accentColor }}
                    />
                  )}
                  <span className="font-semibold text-[#F5F5F7]">{coin.baseAsset}</span>
                  <span className="text-[#D8C4FF] tabular-nums">{formatTickerPrice(coin.price)}</span>
                  <span className={`tabular-nums ${positive ? 'text-[#A8F5DA]' : 'text-[#F472B6]'}`}>
                    {positive ? '+' : ''}
                    {coin.change24h.toFixed(2)}%
                  </span>
                  <MiniSparkline points={coin.sparkline7d} positive={positive} />
                </button>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
