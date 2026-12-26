import { TIMEFRAME_OPTIONS } from '../config/chartConfig'
import type { Timeframe } from '../types/market'

interface TimeframeSelectorProps {
  timeframe: Timeframe
  onChange: (tf: Timeframe) => void
}

export function TimeframeSelector({ timeframe, onChange }: TimeframeSelectorProps) {
  return (
    <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Timeframe">
      {TIMEFRAME_OPTIONS.map((tf) => {
        const active = tf.value === timeframe
        return (
          <button
            key={tf.value}
            type="button"
            onClick={() => onChange(tf.value)}
            aria-pressed={active}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
              active
                ? 'bg-[#B98CFF] text-[#050505]'
                : 'text-[#A1A1AA] hover:bg-white/[0.06] hover:text-[#F5F5F7]'
            }`}
          >
            {tf.label}
          </button>
        )
      })}
    </div>
  )
}
