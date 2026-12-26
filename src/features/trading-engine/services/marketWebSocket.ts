import type { UTCTimestamp } from 'lightweight-charts'
import type { CandleData, Timeframe } from '../types/market'

interface BinanceKlineStreamPayload {
  k?: {
    t: number
    o: string
    h: string
    l: string
    c: string
    v: string
  }
}

interface SubscribeKlineOptions {
  symbol: string
  timeframe: Timeframe
  onCandle: (candle: CandleData) => void
  onStatusChange: (connected: boolean) => void
}

export function subscribeToKlineStream({
  symbol,
  timeframe,
  onCandle,
  onStatusChange,
}: SubscribeKlineOptions): () => void {
  let ws: WebSocket | null = null
  let reconnectTimer: number | null = null
  let closedByCaller = false
  let attempt = 0

  const connect = () => {
    if (closedByCaller) return
    const streamName = `${symbol.toLowerCase()}@kline_${timeframe}`
    ws = new WebSocket(`wss://stream.binance.com:9443/ws/${streamName}`)

    ws.onopen = () => {
      attempt = 0
      onStatusChange(true)
    }

    ws.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data as string) as BinanceKlineStreamPayload
        if (!msg.k) return
        const k = msg.k
        onCandle({
          time: Math.floor(k.t / 1000) as UTCTimestamp,
          open: parseFloat(k.o),
          high: parseFloat(k.h),
          low: parseFloat(k.l),
          close: parseFloat(k.c),
          volume: parseFloat(k.v),
        })
      } catch {
        // Ignore malformed frame
      }
    }

    ws.onerror = () => {
      onStatusChange(false)
    }

    ws.onclose = () => {
      onStatusChange(false)
      if (!closedByCaller) {
        const delay = Math.min(15000, 1500 * Math.pow(1.6, attempt))
        attempt += 1
        reconnectTimer = window.setTimeout(connect, delay)
      }
    }
  }

  connect()

  return () => {
    closedByCaller = true
    if (reconnectTimer !== null) {
      window.clearTimeout(reconnectTimer)
    }
    if (ws) {
      ws.close()
      ws = null
    }
  }
}
