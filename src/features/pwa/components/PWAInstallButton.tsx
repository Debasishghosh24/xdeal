import { Download } from 'lucide-react'
import { useState } from 'react'
import { Button } from '../../../components/ui/Button'
import { usePWAInstall } from '../hooks/usePWAInstall'

interface PWAInstallButtonProps {
  label?: string
  variant?: 'primary' | 'secondary' | 'outline'
  className?: string
  wrapperClassName?: string
  magnetic?: boolean
  onAction?: () => void
}

export function PWAInstallButton({
  label = 'Install App',
  variant = 'outline',
  className = '',
  wrapperClassName = '',
  magnetic = true,
  onAction,
}: PWAInstallButtonProps) {
  const { isInstalled, environment, triggerInstall } = usePWAInstall()
  const [hint, setHint] = useState<string | null>(null)

  if (isInstalled || environment.isStandalone) {
    return null
  }

  const handleClick = async () => {
    onAction?.()
    const result = await triggerInstall()
    if (result === 'unavailable') {
      if (environment.platform === 'ios') {
        setHint('In Safari, tap Share then Add to Home Screen to install.')
      } else {
        setHint('Open your browser menu and select Install app or Add to Home screen.')
      }
      window.setTimeout(() => setHint(null), 5000)
    } else {
      setHint(null)
    }
  }

  const hasWrapperDisplay = /\b(hidden|block|flex|inline-flex|grid)\b/.test(
    wrapperClassName
  )

  return (
    <div
      className={`${
        hasWrapperDisplay ? '' : 'inline-flex '
      }flex-col items-center ${wrapperClassName}`}
    >
      <Button
        type="button"
        variant={variant}
        magnetic={magnetic}
        onClick={() => void handleClick()}
        className={`group ${className}`}
      >
        <Download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
        <span>{label}</span>
      </Button>

      {hint && (
        <span className="mt-2 max-w-[240px] text-center text-[11px] leading-snug text-[#A1A1AA]">
          {hint}
        </span>
      )}
    </div>
  )
}
