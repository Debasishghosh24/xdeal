import { useCallback, useEffect, useState } from 'react'
import { fetchMarketOverview } from '../services/marketDataService'
import type { MarketOverviewItem } from '../types/market'

export function useCryptoMarkets() {
  const [markets, setMarkets] = useState<MarketOverviewItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [lastUpdated, setLastUpdated] = useState<number | null>(null)
  const [refreshTick, setRefreshTick] = useState(0)

  const refresh = useCallback(() => {
    setRefreshTick((t) => t + 1)
  }, [])

  useEffect(() => {
    const controller = new AbortController()

    const run = async () => {
      try {
        const res = await fetchMarketOverview(controller.signal)
        if (controller.signal.aborted) return

        if (res.isDemo || res.items.length === 0) {
          setError(res.errorMessage ?? 'Live market overview is currently unavailable.')
          setMarkets([])
        } else {
          setError(null)
          setMarkets(res.items)
          setLastUpdated(Date.now())
        }
      } catch (err) {
        if ((err as Error).name === 'AbortError') return
        setError(err instanceof Error ? err.message : 'Unable to fetch market data.')
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    void run()

    const interval = window.setInterval(() => {
      void run()
    }, 30000)

    return () => {
      controller.abort()
      window.clearInterval(interval)
    }
  }, [refreshTick])

  return {
    markets,
    loading,
    error,
    lastUpdated,
    refresh,
  }
}
