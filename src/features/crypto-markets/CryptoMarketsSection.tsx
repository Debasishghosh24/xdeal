import { ArrowUpDown, RefreshCw, Search } from 'lucide-react'
import { useContext, useMemo, useState } from 'react'
import { ScrollReveal } from '../../components/animations/ScrollReveal'
import { SectionHeading } from '../../components/ui/SectionHeading'
import { MarketSelectionContext } from '../../providers/marketSelectionContext'
import type { MarketOverviewItem } from '../trading-engine/types/market'

type Category = 'all' | 'trending' | 'gainers' | 'losers'
type SortKey = 'volume24h' | 'price' | 'change24h' | 'marketCap'

function Sparkline({ points, positive }: { points: number[]; positive: boolean }) {
  if (points.length < 2) {
    return <span className="text-[11px] text-[#71717A]">—</span>
  }
  const min = Math.min(...points)
  const max = Math.max(...points)
  const span = max - min || 1
  const w = 96
  const h = 28
  const d = points
    .map((p, i) => {
      const x = (i / (points.length - 1)) * w
      const y = h - ((p - min) / span) * (h - 4) - 2
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none" aria-hidden="true">
      <path
        d={d}
        stroke={positive ? '#A8F5DA' : '#F472B6'}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function formatUsd(val: number): string {
  if (val >= 1000) return `$${val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  if (val >= 1) return `$${val.toFixed(2)}`
  return `$${val.toFixed(4)}`
}

function formatCompact(val: number | null): string {
  if (val === null || val === 0) return '—'
  if (val >= 1e9) return `$${(val / 1e9).toFixed(2)}B`
  if (val >= 1e6) return `$${(val / 1e6).toFixed(2)}M`
  return `$${val.toLocaleString('en-US', { maximumFractionDigits: 0 })}`
}

export function CryptoMarketsSection() {
  const {
    markets,
    marketsLoading,
    marketsError,
    refreshMarkets,
    selectedSymbol,
    selectSymbol,
  } = useContext(MarketSelectionContext)

  const [category, setCategory] = useState<Category>('all')
  const [search, setSearch] = useState('')
  const [sortKey, setSortKey] = useState<SortKey>('volume24h')
  const [sortAsc, setSortAsc] = useState(false)

  const filteredMarkets = useMemo(() => {
    let list: MarketOverviewItem[] = markets.slice()

    if (category === 'trending') {
      list = list.sort((a, b) => b.volume24h - a.volume24h).slice(0, 6)
    } else if (category === 'gainers') {
      list = list.filter((m) => m.change24h > 0).sort((a, b) => b.change24h - a.change24h)
    } else if (category === 'losers') {
      list = list.filter((m) => m.change24h < 0).sort((a, b) => a.change24h - b.change24h)
    }

    const q = search.trim().toLowerCase()
    if (q) {
      list = list.filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.baseAsset.toLowerCase().includes(q) ||
          m.symbol.toLowerCase().includes(q)
      )
    }

    if (category === 'all') {
      list.sort((a, b) => {
        const av = (a[sortKey] ?? 0) as number
        const bv = (b[sortKey] ?? 0) as number
        return sortAsc ? av - bv : bv - av
      })
    }

    return list
  }, [markets, category, search, sortKey, sortAsc])

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc((prev) => !prev)
    } else {
      setSortKey(key)
      setSortAsc(false)
    }
  }

  return (
    <section
      id="markets"
      className="relative border-t border-white/10 bg-[#050505] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="XDEALAI MARKET EXPLORER"
              title="Explore Crypto"
              highlight="Markets"
              description="Monitor public market feeds across major pairs and load any asset directly into the XDealAI Trading Engine. Market prices are informational; account actions take place in the XDealAI Portal."
            />

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#71717A]" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search BTC, ETH, SOL…"
                  aria-label="Search cryptocurrency markets"
                  className="w-56 rounded-full border border-white/12 bg-[#0B0B0F] py-2 pr-4 pl-9 text-xs text-[#F5F5F7] placeholder-[#71717A] focus:border-[#B98CFF] focus:outline-none sm:w-64"
                />
              </div>
              <button
                type="button"
                onClick={refreshMarkets}
                aria-label="Refresh market data"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-[#A1A1AA] transition-colors hover:border-[#B98CFF]/50 hover:text-[#F5F5F7] cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="mt-8 flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'all', label: 'All Markets' },
                { id: 'trending', label: 'Trending' },
                { id: 'gainers', label: 'Top Gainers' },
                { id: 'losers', label: 'Top Losers' },
              ] as { id: Category; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategory(tab.id)}
                className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  category === tab.id
                    ? 'border-[#B98CFF]/60 bg-[#B98CFF]/15 text-[#F5F5F7]'
                    : 'border-white/10 bg-white/[0.02] text-[#A1A1AA] hover:border-white/25 hover:text-[#F5F5F7]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Market Table */}
          <div className="glass-surface border-holographic mt-6 overflow-hidden rounded-2xl">
            {marketsLoading && markets.length === 0 ? (
              <div className="p-10 text-center text-sm text-[#A1A1AA]">
                Loading live cryptocurrency markets…
              </div>
            ) : marketsError && markets.length === 0 ? (
              <div className="p-10 text-center">
                <p className="text-sm text-[#A1A1AA]">{marketsError}</p>
                <button
                  type="button"
                  onClick={refreshMarkets}
                  className="mt-4 rounded-full border border-white/15 px-4 py-1.5 text-xs text-[#F5F5F7] hover:border-[#B98CFF] cursor-pointer"
                >
                  Retry
                </button>
              </div>
            ) : filteredMarkets.length === 0 ? (
              <div className="p-10 text-center text-sm text-[#71717A]">
                No cryptocurrencies match the current filter.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px] text-left text-sm">
                  <thead className="border-b border-white/10 text-[11px] tracking-wider text-[#71717A] uppercase">
                    <tr>
                      <th className="px-5 py-3.5 font-medium">Asset</th>
                      <th className="px-4 py-3.5 font-medium">
                        <button
                          type="button"
                          onClick={() => handleSort('price')}
                          className="inline-flex items-center gap-1 hover:text-[#F5F5F7] cursor-pointer"
                        >
                          <span>Price</span>
                          <ArrowUpDown className="h-3 w-3" />
                        </button>
                      </th>
                      <th className="px-4 py-3.5 font-medium">
                        <button
                          type="button"
                          onClick={() => handleSort('change24h')}
                          className="inline-flex items-center gap-1 hover:text-[#F5F5F7] cursor-pointer"
                        >
                          <span>24h Change</span>
                          <ArrowUpDown className="h-3 w-3" />
                        </button>
                      </th>
                      <th className="px-4 py-3.5 font-medium">
                        <button
                          type="button"
                          onClick={() => handleSort('volume24h')}
                          className="inline-flex items-center gap-1 hover:text-[#F5F5F7] cursor-pointer"
                        >
                          <span>24h Volume</span>
                          <ArrowUpDown className="h-3 w-3" />
                        </button>
                      </th>
                      <th className="px-4 py-3.5 font-medium">
                        <button
                          type="button"
                          onClick={() => handleSort('marketCap')}
                          className="inline-flex items-center gap-1 hover:text-[#F5F5F7] cursor-pointer"
                        >
                          <span>Market Cap</span>
                          <ArrowUpDown className="h-3 w-3" />
                        </button>
                      </th>
                      <th className="px-5 py-3.5 font-medium">7d Trend</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {filteredMarkets.map((coin) => {
                      const positive = coin.change24h >= 0
                      const isSelected = coin.symbol === selectedSymbol
                      return (
                        <tr
                          key={coin.symbol}
                          onClick={() => selectSymbol(coin.symbol, true)}
                          className={`transition-colors hover:bg-white/[0.04] cursor-pointer ${
                            isSelected ? 'bg-[#B98CFF]/[0.06]' : ''
                          }`}
                        >
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              {coin.logoUrl ? (
                                <img
                                  src={coin.logoUrl}
                                  alt={coin.name}
                                  className="h-7 w-7 rounded-full object-contain"
                                />
                              ) : (
                                <span
                                  className="flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold text-[#050505]"
                                  style={{ backgroundColor: coin.accentColor }}
                                >
                                  {coin.baseAsset.slice(0, 2)}
                                </span>
                              )}
                              <div>
                                <div className="font-semibold text-[#F5F5F7]">
                                  {coin.name}
                                </div>
                                <div className="text-xs text-[#71717A]">
                                  {coin.baseAsset}/USDT
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4 font-medium text-[#F5F5F7] tabular-nums">
                            {formatUsd(coin.price)}
                          </td>
                          <td
                            className={`px-4 py-4 font-medium tabular-nums ${
                              positive ? 'text-[#A8F5DA]' : 'text-[#F472B6]'
                            }`}
                          >
                            {positive ? '+' : ''}
                            {coin.change24h.toFixed(2)}%
                          </td>
                          <td className="px-4 py-4 text-[#A1A1AA] tabular-nums">
                            {formatCompact(coin.volume24h)}
                          </td>
                          <td className="px-4 py-4 text-[#A1A1AA] tabular-nums">
                            {formatCompact(coin.marketCap)}
                          </td>
                          <td className="px-5 py-4">
                            <div className="flex items-center justify-between gap-3">
                              <Sparkline points={coin.sparkline7d} positive={positive} />
                              <span className="hidden rounded-full border border-white/10 px-2.5 py-0.5 text-[10px] font-medium text-[#D8C4FF] sm:inline-block">
                                Chart
                              </span>
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <p className="mt-3 text-xs text-[#71717A]">
            Public market data via Binance & CoinGecko for informational analysis only.
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}
