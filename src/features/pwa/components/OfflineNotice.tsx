import { WifiOff } from 'lucide-react'
import { usePWAInstall } from '../hooks/usePWAInstall'

export function OfflineNotice() {
  const { isOnline } = usePWAInstall()

  if (isOnline) return null

  return (
    <div
      role="status"
      className="fixed top-20 left-1/2 z-40 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center gap-2.5 rounded-full border border-amber-400/30 bg-[#0B0B10]/95 px-4 py-2 text-xs text-amber-200 shadow-lg"
    >
      <WifiOff className="h-3.5 w-3.5 shrink-0 text-amber-300" />
      <span>
        You are offline. Live market data and online features require an internet connection.
      </span>
    </div>
  )
}
