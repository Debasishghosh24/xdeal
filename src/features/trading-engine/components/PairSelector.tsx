import { ChevronDown, Search } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { SUPPORTED_PAIRS } from '../config/chartConfig'

interface PairSelectorProps {
  selectedSymbol: string
  onSelect: (symbol: string) => void
}

export function PairSelector({ selectedSymbol, onSelect }: PairSelectorProps) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const containerRef = useRef<HTMLDivElement>(null)

  const currentPair =
    SUPPORTED_PAIRS.find((p) => p.symbol === selectedSymbol) ?? SUPPORTED_PAIRS[0]

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return SUPPORTED_PAIRS
    return SUPPORTED_PAIRS.filter(
      (p) =>
        p.symbol.toLowerCase().includes(q) ||
        p.name.toLowerCase().includes(q) ||
        p.baseAsset.toLowerCase().includes(q)
    )
  }, [query])

  useEffect(() => {
    if (!open) return
    const handleOutside = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('pointerdown', handleOutside)
    window.addEventListener('keydown', handleEsc)
    return () => {
      window.removeEventListener('pointerdown', handleOutside)
      window.removeEventListener('keydown', handleEsc)
    }
  }, [open])

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-[#F5F5F7] transition-colors hover:border-[#B98CFF]/60 cursor-pointer"
      >
        <span
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: currentPair.accentColor }}
        />
        <span>
          {currentPair.baseAsset}/{currentPair.quoteAsset}
        </span>
        <ChevronDown className="h-3.5 w-3.5 text-[#A1A1AA]" />
      </button>

      {open && (
        <div className="glass-surface border-holographic absolute top-full left-0 z-40 mt-2 w-60 rounded-2xl p-2 shadow-2xl">
          <div className="relative mb-2">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#71717A]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search pair..."
              aria-label="Search cryptocurrency pair"
              className="w-full rounded-lg border border-white/10 bg-[#050507] py-1.5 pr-3 pl-8 text-xs text-[#F5F5F7] placeholder-[#71717A] focus:border-[#B98CFF] focus:outline-none"
            />
          </div>

          <ul role="listbox" className="max-h-56 space-y-0.5 overflow-y-auto">
            {filtered.length === 0 ? (
              <li className="px-3 py-2 text-xs text-[#71717A]">No pairs found</li>
            ) : (
              filtered.map((pair) => {
                const active = pair.symbol === selectedSymbol
                return (
                  <li key={pair.symbol}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={active}
                      onClick={() => {
                        onSelect(pair.symbol)
                        setOpen(false)
                        setQuery('')
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#B98CFF]/15 text-[#F5F5F7]'
                          : 'text-[#A1A1AA] hover:bg-white/[0.05] hover:text-[#F5F5F7]'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: pair.accentColor }}
                        />
                        <span className="font-medium text-[#F5F5F7]">
                          {pair.baseAsset}/{pair.quoteAsset}
                        </span>
                      </span>
                      <span className="text-[11px] text-[#71717A]">{pair.name}</span>
                    </button>
                  </li>
                )
              })
            )}
          </ul>
        </div>
      )}
    </div>
  )
}
