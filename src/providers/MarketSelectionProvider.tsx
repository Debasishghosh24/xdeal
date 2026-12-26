import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { useCryptoMarkets } from '../features/trading-engine/hooks/useCryptoMarkets'
import { useSmoothScroll } from '../hooks/useSmoothScroll'
import {
  MarketSelectionContext,
  type MarketSelectionContextValue,
} from './marketSelectionContext'

export function MarketSelectionProvider({ children }: { children: ReactNode }) {
  const [selectedSymbol, setSelectedSymbol] = useState<string>('BTCUSDT')
  const { scrollTo } = useSmoothScroll()
  const { markets, loading, error, refresh } = useCryptoMarkets()

  const selectSymbol = useCallback(
    (symbol: string, scrollToChart = false) => {
      setSelectedSymbol(symbol)
      if (scrollToChart) {
        scrollTo('#real-time-analysis')
      }
    },
    [scrollTo]
  )

  const value = useMemo<MarketSelectionContextValue>(
    () => ({
      selectedSymbol,
      selectSymbol,
      markets,
      marketsLoading: loading,
      marketsError: error,
      refreshMarkets: refresh,
    }),
    [selectedSymbol, selectSymbol, markets, loading, error, refresh]
  )

  return (
    <MarketSelectionContext.Provider value={value}>
      {children}
    </MarketSelectionContext.Provider>
  )
}
