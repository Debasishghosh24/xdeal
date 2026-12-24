interface SectionHeadingProps {
  eyebrow: string
  title: string
  highlight?: string
  description?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start'

  return (
    <div className={`flex flex-col ${alignment} ${className}`}>
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-[11px] font-medium tracking-[0.16em] text-[#A1A1AA] uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-[#B98CFF] shadow-[0_0_8px_#B98CFF]" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-3xl font-semibold tracking-tight text-[#F5F5F7] sm:text-4xl lg:text-5xl">
        {title}{' '}
        {highlight && <span className="text-holographic">{highlight}</span>}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
          {description}
        </p>
      )}
    </div>
  )
}
