import type { UTCTimestamp } from 'lightweight-charts'

export type Timeframe = '1m' | '5m' | '15m' | '1h' | '4h' | '1d' | '1w'

export type ChartType = 'candlestick' | 'line'

export type IndicatorKey = 'sma' | 'ema' | 'rsi' | 'macd'

export type DataStatus = 'loading' | 'live' | 'stale' | 'demo' | 'error'

export interface CandleData {
  time: UTCTimestamp
  open: number
  high: number
  low: number
  close: number
  volume: number
}

export interface CryptoPair {
  symbol: string
  baseAsset: string
  quoteAsset: string
  name: string
  coingeckoId: string
  accentColor: string
}

export interface MarketOverviewItem {
  symbol: string
  baseAsset: string
  name: string
  price: number
  change24h: number
  high24h: number
  low24h: number
  volume24h: number
  marketCap: number | null
  sparkline7d: number[]
  logoUrl: string | null
  accentColor: string
  isDemo: boolean
}

export interface OhlcSnapshot {
  open: number
  high: number
  low: number
  close: number
  volume: number
  changePercent: number
  time: number
}
