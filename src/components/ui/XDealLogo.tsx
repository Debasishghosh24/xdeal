interface XDealLogoProps {
  className?: string
  showWordmark?: boolean
  size?: number
}

export function XDealLogo({
  className = '',
  showWordmark = true,
  size = 34,
}: XDealLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <img
        src="/images/xdeal-mark.jpg"
        alt="XDealAI Logo"
        width={size}
        height={size}
        style={{ width: size, height: size }}
        className="shrink-0 rounded-lg border border-white/15 object-cover"
      />

      {showWordmark && (
        <span className="font-[var(--font-display)] text-lg font-semibold tracking-tight text-[#F5F5F7]">
          XDeal<span className="bg-gradient-to-r from-[#7ED321] to-[#38BDF8] bg-clip-text text-transparent">AI</span>
        </span>
      )}
    </span>
  )
}
