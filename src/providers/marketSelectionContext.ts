import { createContext } from 'react'
import type { MarketOverviewItem } from '../features/trading-engine/types/market'

export interface MarketSelectionContextValue {
  selectedSymbol: string
  selectSymbol: (symbol: string, scrollToChart?: boolean) => void
  markets: MarketOverviewItem[]
  marketsLoading: boolean
  marketsError: string | null
  refreshMarkets: () => void
}

export const MarketSelectionContext = createContext<MarketSelectionContextValue>({
  selectedSymbol: 'BTCUSDT',
  selectSymbol: () => {},
  markets: [],
  marketsLoading: true,
  marketsError: null,
  refreshMarkets: () => {},
})
