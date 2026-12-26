import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchHistoricalCandles } from '../services/marketDataService'
import { subscribeToKlineStream } from '../services/marketWebSocket'
import type { CandleData, DataStatus, Timeframe } from '../types/market'

export function useMarketCandles(
  symbol: string,
  timeframe: Timeframe,
  isVisible = true
) {
  const [candles, setCandles] = useState<CandleData[]>([])
  const [status, setStatus] = useState<DataStatus>('loading')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [lastUpdated, setLastUpdated] = useState<number | null>(null)
  const [isLoadingOlder, setIsLoadingOlder] = useState(false)
  const isFetchingOlderRef = useRef(false)
  const hasMoreHistoryRef = useRef(true)
  const isVisibleRef = useRef(isVisible)
  const lastUiSyncRef = useRef(0)

  useEffect(() => {
    isVisibleRef.current = isVisible
  }, [isVisible])

  useEffect(() => {
    const controller = new AbortController()
    let unsubscribeWs: (() => void) | null = null
    let staleTimer: number | null = null

    hasMoreHistoryRef.current = true
    isFetchingOlderRef.current = false

    const init = async () => {
      setStatus('loading')
      setErrorMessage(null)

      try {
        const res = await fetchHistoricalCandles(symbol, timeframe, {
          limit: 220,
          signal: controller.signal,
        })

        if (controller.signal.aborted) return

        setCandles(res.candles)
        setLastUpdated(Date.now())

        if (res.isDemo) {
          setStatus('demo')
          setErrorMessage(res.errorMessage ?? 'Live feed unavailable — showing Demo Data.')
          return
        }

        setStatus('live')

        unsubscribeWs = subscribeToKlineStream({
          symbol,
          timeframe,
          onCandle: (incoming) => {
            const now = Date.now()
            // Throttle live UI updates to avoid excessive re-renders and skip when offscreen
            if (!isVisibleRef.current || now - lastUiSyncRef.current < 500) {
              return
            }
            lastUiSyncRef.current = now
            setLastUpdated(now)
            setStatus('live')
            setCandles((prev) => {
              if (prev.length === 0) return [incoming]
              const last = prev[prev.length - 1]
              if (incoming.time === last.time) {
                const next = prev.slice()
                next[next.length - 1] = incoming
                return next
              }
              if (incoming.time > last.time) {
                return [...prev, incoming]
              }
              return prev
            })
          },
          onStatusChange: (connected) => {
            if (!connected && !controller.signal.aborted) {
              setStatus((prev) => (prev === 'demo' ? 'demo' : 'stale'))
            }
          },
        })

        staleTimer = window.setInterval(() => {
          setLastUpdated((prevTs) => {
            if (prevTs && Date.now() - prevTs > 25000) {
              setStatus((s) => (s === 'live' ? 'stale' : s))
            }
            return prevTs
          })
        }, 5000)
      } catch (err) {
        if ((err as Error).name === 'AbortError') return
        setStatus('error')
        setErrorMessage(
          err instanceof Error ? err.message : 'Failed to load market candles.'
        )
      }
    }

    void init()

    return () => {
      controller.abort()
      unsubscribeWs?.()
      if (staleTimer !== null) window.clearInterval(staleTimer)
    }
  }, [symbol, timeframe])

  const loadOlderCandles = useCallback(async () => {
    if (
      isFetchingOlderRef.current ||
      !hasMoreHistoryRef.current ||
      candles.length === 0 ||
      status === 'demo'
    ) {
      return
    }

    isFetchingOlderRef.current = true
    setIsLoadingOlder(true)

    try {
      const oldestTimeMs = Number(candles[0].time) * 1000 - 1000
      const res = await fetchHistoricalCandles(symbol, timeframe, {
        limit: 160,
        endTimeMs: oldestTimeMs,
      })

      if (res.candles.length === 0 || res.isDemo) {
        hasMoreHistoryRef.current = false
        return
      }

      setCandles((prev) => {
        const firstTime = prev[0]?.time ?? Infinity
        const uniqueOlder = res.candles.filter((c) => c.time < firstTime)
        if (uniqueOlder.length === 0) {
          hasMoreHistoryRef.current = false
          return prev
        }
        return [...uniqueOlder, ...prev]
      })
    } catch {
      // Ignore transient pagination error
    } finally {
      isFetchingOlderRef.current = false
      setIsLoadingOlder(false)
    }
  }, [candles, symbol, timeframe, status])

  return {
    candles,
    status,
    errorMessage,
    lastUpdated,
    isLoadingOlder,
    loadOlderCandles,
  }
}
