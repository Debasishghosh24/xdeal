import { Download } from 'lucide-react'
import { useRef, useState } from 'react'
import { APP_DOWNLOAD } from '../../constants/appDownload'
import { Button } from './Button'

interface AppDownloadButtonProps {
  label?: string
  variant?: 'primary' | 'secondary' | 'outline'
  className?: string
  wrapperClassName?: string
  magnetic?: boolean
  showIosHint?: boolean
}

function detectIOS(): boolean {
  if (typeof navigator === 'undefined') return false
  return /iPad|iPhone|iPod/.test(navigator.userAgent)
}

export function AppDownloadButton({
  label = APP_DOWNLOAD.buttonLabel,
  variant = 'outline',
  className = '',
  wrapperClassName = '',
  magnetic = true,
  showIosHint = false,
}: AppDownloadButtonProps) {
  const isDownloadingRef = useRef(false)
  const [iosMessageVisible, setIosMessageVisible] = useState(false)

  const handleDownload = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isDownloadingRef.current) {
      e.preventDefault()
      return
    }

    if (detectIOS()) {
      setIosMessageVisible(true)
    }

    isDownloadingRef.current = true
    window.setTimeout(() => {
      isDownloadingRef.current = false
    }, 1500)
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
        href={APP_DOWNLOAD.apkUrl}
        download={APP_DOWNLOAD.fileName}
        variant={variant}
        magnetic={magnetic}
        onClick={handleDownload}
        className={`group ${className}`}
      >
        <Download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
        <span>{label}</span>
      </Button>

      {(showIosHint || iosMessageVisible) && (
        <span className="mt-2 text-center text-[11px] text-[#A1A1AA]">
          {APP_DOWNLOAD.iosNotice}
        </span>
      )}
    </div>
  )
}
