import type { UTCTimestamp } from 'lightweight-charts'
import { SUPPORTED_PAIRS, TIMEFRAME_OPTIONS } from '../config/chartConfig'
import type { CandleData, MarketOverviewItem, Timeframe } from '../types/market'

const BINANCE_REST_BASE = 'https://api.binance.com/api/v3'
const COINGECKO_MARKETS_URL =
  'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&sparkline=true&price_change_percentage=24h'

type BinanceKlineTuple = [
  number,
  string,
  string,
  string,
  string,
  string,
  number,
  string,
  number,
  string,
  string,
  string,
]

interface Binance24hTicker {
  symbol: string
  lastPrice: string
  priceChangePercent: string
  highPrice: string
  lowPrice: string
  quoteVolume: string
}

interface CoinGeckoMarket {
  id: string
  image: string
  market_cap: number
  sparkline_in_7d?: { price?: number[] }
}

function normalizeKline(row: BinanceKlineTuple): CandleData {
  return {
    time: Math.floor(row[0] / 1000) as UTCTimestamp,
    open: parseFloat(row[1]),
    high: parseFloat(row[2]),
    low: parseFloat(row[3]),
    close: parseFloat(row[4]),
    volume: parseFloat(row[5]),
  }
}

export function generateDemoCandles(
  symbol: string,
  timeframe: Timeframe,
  count = 160,
  endTimeSec?: number
): CandleData[] {
  const tfSec = TIMEFRAME_OPTIONS.find((t) => t.value === timeframe)?.seconds ?? 3600
  const baseAnchor =
    symbol.startsWith('BTC')
      ? 67200
      : symbol.startsWith('ETH')
        ? 3420
        : symbol.startsWith('SOL')
          ? 168
          : symbol.startsWith('BNB')
            ? 595
            : 0.62

  const nowSec = endTimeSec ?? Math.floor(Date.now() / 1000)
  const alignedEnd = Math.floor(nowSec / tfSec) * tfSec
  const list: CandleData[] = []
  let price = baseAnchor

  for (let i = count; i > 0; i--) {
    const t = (alignedEnd - i * tfSec) as UTCTimestamp
    const wave = Math.sin(i * 0.22) * (baseAnchor * 0.008)
    const open = price
    const close = Math.max(baseAnchor * 0.5, open + wave * 0.35 + ((i % 3 === 0 ? 1 : -1) * baseAnchor * 0.002))
    const high = Math.max(open, close) + baseAnchor * 0.003
    const low = Math.min(open, close) - baseAnchor * 0.003
    const volume = Math.round(120 + Math.abs(Math.cos(i * 0.4)) * 380)
    list.push({
      time: t,
      open: Number(open.toFixed(4)),
      high: Number(high.toFixed(4)),
      low: Number(low.toFixed(4)),
      close: Number(close.toFixed(4)),
      volume,
    })
    price = close
  }
  return list
}

export async function fetchHistoricalCandles(
  symbol: string,
  timeframe: Timeframe,
  options: { limit?: number; endTimeMs?: number; signal?: AbortSignal } = {}
): Promise<{ candles: CandleData[]; isDemo: boolean; errorMessage?: string }> {
  const { limit = 220, endTimeMs, signal } = options
  const params = new URLSearchParams({
    symbol: symbol.toUpperCase(),
    interval: timeframe,
    limit: String(limit),
  })
  if (endTimeMs) {
    params.set('endTime', String(endTimeMs))
  }

  try {
    const res = await fetch(`${BINANCE_REST_BASE}/klines?${params.toString()}`, {
      signal,
    })

    if (res.status === 429 || res.status === 418) {
      throw new Error('Market data provider rate limit reached. Showing demo fallback.')
    }
    if (!res.ok) {
      throw new Error(`Market data request failed (${res.status}).`)
    }

    const raw = (await res.json()) as BinanceKlineTuple[]
    const candles = raw.map(normalizeKline)
    return { candles, isDemo: false }
  } catch (err) {
    if ((err as Error).name === 'AbortError') {
      throw err
    }
    const endSec = endTimeMs ? Math.floor(endTimeMs / 1000) : undefined
    return {
      candles: generateDemoCandles(symbol, timeframe, limit, endSec),
      isDemo: true,
      errorMessage:
        err instanceof Error ? err.message : 'Unable to reach live market data.',
    }
  }
}

export async function fetchMarketOverview(
  signal?: AbortSignal
): Promise<{ items: MarketOverviewItem[]; isDemo: boolean; errorMessage?: string }> {
  try {
    const symbolsParam = encodeURIComponent(
      JSON.stringify(SUPPORTED_PAIRS.map((p) => p.symbol))
    )
    const binancePromise = fetch(
      `${BINANCE_REST_BASE}/ticker/24hr?symbols=${symbolsParam}`,
      { signal }
    )

    const idsParam = encodeURIComponent(
      SUPPORTED_PAIRS.map((p) => p.coingeckoId).join(',')
    )
    const cgPromise = fetch(`${COINGECKO_MARKETS_URL}&ids=${idsParam}`, {
      signal,
    }).catch(() => null)

    const binanceRes = await binancePromise
    if (!binanceRes.ok) {
      throw new Error(`Ticker fetch failed (${binanceRes.status})`)
    }
    const tickers = (await binanceRes.json()) as Binance24hTicker[]
    const tickerMap = new Map(tickers.map((t) => [t.symbol, t]))

    let cgMap = new Map<string, CoinGeckoMarket>()
    const cgRes = await cgPromise
    if (cgRes && cgRes.ok) {
      const cgData = (await cgRes.json()) as CoinGeckoMarket[]
      cgMap = new Map(cgData.map((c) => [c.id, c]))
    }

    const items: MarketOverviewItem[] = SUPPORTED_PAIRS.map((pair) => {
      const t = tickerMap.get(pair.symbol)
      const cg = cgMap.get(pair.coingeckoId)
      const price = t ? parseFloat(t.lastPrice) : 0
      const change24h = t ? parseFloat(t.priceChangePercent) : 0

      return {
        symbol: pair.symbol,
        baseAsset: pair.baseAsset,
        name: pair.name,
        price,
        change24h,
        high24h: t ? parseFloat(t.highPrice) : 0,
        low24h: t ? parseFloat(t.lowPrice) : 0,
        volume24h: t ? parseFloat(t.quoteVolume) : 0,
        marketCap: cg?.market_cap ?? null,
        sparkline7d: cg?.sparkline_in_7d?.price?.slice(-28) ?? [],
        logoUrl: cg?.image ?? null,
        accentColor: pair.accentColor,
        isDemo: false,
      }
    })

    return { items, isDemo: false }
  } catch (err) {
    if ((err as Error).name === 'AbortError') throw err
    return {
      items: [],
      isDemo: true,
      errorMessage:
        err instanceof Error ? err.message : 'Unable to load live market overview.',
    }
  }
}
