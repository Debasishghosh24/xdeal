import type { IndicatorKey } from '../types/market'

interface IndicatorControlsProps {
  activeIndicators: IndicatorKey[]
  onToggle: (key: IndicatorKey) => void
}

const INDICATOR_ITEMS: { key: IndicatorKey; label: string; dotColor: string }[] = [
  { key: 'sma', label: 'SMA 20', dotColor: '#D8C4FF' },
  { key: 'ema', label: 'EMA 20', dotColor: '#A8F5DA' },
  { key: 'rsi', label: 'RSI 14', dotColor: '#F59E0B' },
  { key: 'macd', label: 'MACD', dotColor: '#60A5FA' },
]

export function IndicatorControls({
  activeIndicators,
  onToggle,
}: IndicatorControlsProps) {
  return (
    <div
      className="flex flex-wrap items-center gap-1.5"
      role="group"
      aria-label="Technical Indicators"
    >
      {INDICATOR_ITEMS.map((item) => {
        const active = activeIndicators.includes(item.key)
        return (
          <button
            key={item.key}
            type="button"
            onClick={() => onToggle(item.key)}
            aria-pressed={active}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
              active
                ? 'border-[#B98CFF]/50 bg-[#B98CFF]/15 text-[#F5F5F7]'
                : 'border-white/10 bg-white/[0.02] text-[#A1A1AA] hover:border-white/25 hover:text-[#F5F5F7]'
            }`}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: item.dotColor }}
            />
            <span>{item.label}</span>
          </button>
        )
      })}
    </div>
  )
}
