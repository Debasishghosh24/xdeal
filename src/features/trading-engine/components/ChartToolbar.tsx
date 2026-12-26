import {
  CandlestickChart,
  LineChart,
  Maximize2,
  Minimize2,
  RotateCcw,
  Scan,
  SkipForward,
} from 'lucide-react'
import type { ChartType, IndicatorKey, Timeframe } from '../types/market'
import { IndicatorControls } from './IndicatorControls'
import { PairSelector } from './PairSelector'
import { TimeframeSelector } from './TimeframeSelector'

interface ChartToolbarProps {
  selectedSymbol: string
  onSelectSymbol: (symbol: string) => void
  timeframe: Timeframe
  onChangeTimeframe: (tf: Timeframe) => void
  chartType: ChartType
  onChangeChartType: (type: ChartType) => void
  activeIndicators: IndicatorKey[]
  onToggleIndicator: (key: IndicatorKey) => void
  onFitContent: () => void
  onResetView: () => void
  onScrollToLatest: () => void
  isFullscreen: boolean
  onToggleFullscreen: () => void
}

export function ChartToolbar({
  selectedSymbol,
  onSelectSymbol,
  timeframe,
  onChangeTimeframe,
  chartType,
  onChangeChartType,
  activeIndicators,
  onToggleIndicator,
  onFitContent,
  onResetView,
  onScrollToLatest,
  isFullscreen,
  onToggleFullscreen,
}: ChartToolbarProps) {
  return (
    <div className="flex flex-col gap-3 border-b border-white/10 pb-3">
      {/* Row 1: Pair, Timeframes, Chart Type, View Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2.5">
          <PairSelector selectedSymbol={selectedSymbol} onSelect={onSelectSymbol} />
          <TimeframeSelector timeframe={timeframe} onChange={onChangeTimeframe} />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {/* Chart Type Toggle */}
          <div className="inline-flex rounded-lg border border-white/10 bg-white/[0.02] p-0.5">
            <button
              type="button"
              onClick={() => onChangeChartType('candlestick')}
              aria-label="Candlestick chart"
              aria-pressed={chartType === 'candlestick'}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                chartType === 'candlestick'
                  ? 'bg-white/12 text-[#F5F5F7]'
                  : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
              }`}
            >
              <CandlestickChart className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Candles</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeChartType('line')}
              aria-label="Line chart"
              aria-pressed={chartType === 'line'}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                chartType === 'line'
                  ? 'bg-white/12 text-[#F5F5F7]'
                  : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
              }`}
            >
              <LineChart className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Line</span>
            </button>
          </div>

          {/* Navigation Action Buttons */}
          <button
            type="button"
            onClick={onFitContent}
            title="Fit content"
            aria-label="Fit chart content"
            className="rounded-lg border border-white/10 bg-white/[0.02] p-1.5 text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-[#F5F5F7] cursor-pointer"
          >
            <Scan className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onResetView}
            title="Reset View"
            aria-label="Reset chart view"
            className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.02] px-2 py-1 text-[11px] font-medium text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-[#F5F5F7] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Reset</span>
          </button>
          <button
            type="button"
            onClick={onScrollToLatest}
            title="Back to Live"
            aria-label="Back to latest live candle"
            className="inline-flex items-center gap-1 rounded-lg border border-[#A8F5DA]/25 bg-[#A8F5DA]/10 px-2 py-1 text-[11px] font-medium text-[#A8F5DA] transition-colors hover:border-[#A8F5DA]/50 hover:bg-[#A8F5DA]/15 cursor-pointer"
          >
            <SkipForward className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Live</span>
          </button>
          <button
            type="button"
            onClick={onToggleFullscreen}
            title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen chart'}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen chart'}
            className="rounded-lg border border-white/10 bg-white/[0.02] p-1.5 text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-[#F5F5F7] cursor-pointer"
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Row 2: Optional Technical Indicators */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <IndicatorControls
          activeIndicators={activeIndicators}
          onToggle={onToggleIndicator}
        />
        <span className="text-[11px] text-[#71717A]">
          Drag to pan · Wheel / pinch to zoom · Scroll left for older candles
        </span>
      </div>
    </div>
  )
}
