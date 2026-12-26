import type { DeepPartial, ChartOptions } from 'lightweight-charts'
import { ColorType, CrosshairMode } from 'lightweight-charts'
import type { CryptoPair, Timeframe } from '../types/market'

export const SUPPORTED_PAIRS: CryptoPair[] = [
  { symbol: 'BTCUSDT', baseAsset: 'BTC', quoteAsset: 'USDT', name: 'Bitcoin', coingeckoId: 'bitcoin', accentColor: '#F7931A' },
  { symbol: 'ETHUSDT', baseAsset: 'ETH', quoteAsset: 'USDT', name: 'Ethereum', coingeckoId: 'ethereum', accentColor: '#627EEA' },
  { symbol: 'SOLUSDT', baseAsset: 'SOL', quoteAsset: 'USDT', name: 'Solana', coingeckoId: 'solana', accentColor: '#A8F5DA' },
  { symbol: 'BNBUSDT', baseAsset: 'BNB', quoteAsset: 'USDT', name: 'BNB', coingeckoId: 'binancecoin', accentColor: '#F3BA2F' },
  { symbol: 'XRPUSDT', baseAsset: 'XRP', quoteAsset: 'USDT', name: 'XRP', coingeckoId: 'ripple', accentColor: '#B98CFF' },
  { symbol: 'ADAUSDT', baseAsset: 'ADA', quoteAsset: 'USDT', name: 'Cardano', coingeckoId: 'cardano', accentColor: '#3CC8C8' },
  { symbol: 'AVAXUSDT', baseAsset: 'AVAX', quoteAsset: 'USDT', name: 'Avalanche', coingeckoId: 'avalanche-2', accentColor: '#E84142' },
  { symbol: 'DOGEUSDT', baseAsset: 'DOGE', quoteAsset: 'USDT', name: 'Dogecoin', coingeckoId: 'dogecoin', accentColor: '#C2A633' },
  { symbol: 'LINKUSDT', baseAsset: 'LINK', quoteAsset: 'USDT', name: 'Chainlink', coingeckoId: 'chainlink', accentColor: '#375BD2' },
  { symbol: 'DOTUSDT', baseAsset: 'DOT', quoteAsset: 'USDT', name: 'Polkadot', coingeckoId: 'polkadot', accentColor: '#E6007A' },
]

export const TIMEFRAME_OPTIONS: { value: Timeframe; label: string; seconds: number }[] = [
  { value: '1m', label: '1m', seconds: 60 },
  { value: '5m', label: '5m', seconds: 300 },
  { value: '15m', label: '15m', seconds: 900 },
  { value: '1h', label: '1H', seconds: 3600 },
  { value: '4h', label: '4H', seconds: 14400 },
  { value: '1d', label: '1D', seconds: 86400 },
  { value: '1w', label: '1W', seconds: 604800 },
]

export const CHART_THEME_OPTIONS: DeepPartial<ChartOptions> = {
  layout: {
    background: { type: ColorType.Solid, color: '#050507' },
    textColor: '#A1A1AA',
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: 11,
  },
  grid: {
    vertLines: { color: 'rgba(255, 255, 255, 0.04)' },
    horzLines: { color: 'rgba(255, 255, 255, 0.05)' },
  },
  crosshair: {
    mode: CrosshairMode.Normal,
    vertLine: {
      color: 'rgba(185, 140, 255, 0.45)',
      labelBackgroundColor: '#1E1B2E',
    },
    horzLine: {
      color: 'rgba(168, 245, 218, 0.45)',
      labelBackgroundColor: '#132620',
    },
  },
  rightPriceScale: {
    borderColor: 'rgba(255, 255, 255, 0.08)',
    scaleMargins: { top: 0.1, bottom: 0.22 },
  },
  timeScale: {
    borderColor: 'rgba(255, 255, 255, 0.08)',
    timeVisible: true,
    secondsVisible: false,
    rightOffset: 6,
  },
  handleScroll: {
    mouseWheel: true,
    pressedMouseMove: true,
    horzTouchDrag: true,
    // Prevent trapping vertical mobile page scrolling inside the chart
    vertTouchDrag: false,
  },
  handleScale: {
    axisPressedMouseMove: true,
    mouseWheel: true,
    pinch: true,
  },
}
