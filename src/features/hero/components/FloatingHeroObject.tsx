import { motion, useSpring, useTransform, type MotionValue } from 'framer-motion'
import type { HeroFeatureAsset } from '../config/heroAssets'

interface FloatingHeroObjectProps {
  asset: HeroFeatureAsset
  index: number
  pointerX: MotionValue<number>
  pointerY: MotionValue<number>
  reducedMotion: boolean
  isInView: boolean
  onNavigate: (href: string) => void
  className?: string
}

export function FloatingHeroObject({
  asset,
  index,
  pointerX,
  pointerY,
  reducedMotion,
  isInView,
  onNavigate,
  className = '',
}: FloatingHeroObjectProps) {
  const shouldFloat = !reducedMotion && isInView
  const rawX = useTransform(pointerX, (v) => (reducedMotion ? 0 : v * asset.parallaxFactor))
  const rawY = useTransform(
    pointerY,
    (v) => (reducedMotion ? 0 : v * Math.abs(asset.parallaxFactor) * 0.65)
  )
  const springX = useSpring(rawX, { stiffness: 120, damping: 20 })
  const springY = useSpring(rawY, { stiffness: 120, damping: 20 })

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 16, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.72,
        delay: 0.16 + index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      <motion.div style={reducedMotion ? undefined : { x: springX, y: springY }}>
        <motion.a
          href={asset.href}
          onClick={(e) => {
            e.preventDefault()
            onNavigate(asset.href)
          }}
          whileHover={
            reducedMotion
              ? undefined
              : {
                  scale: 1.05,
                  rotateX: 4,
                  rotateY: asset.parallaxFactor > 0 ? 5 : -5,
                }
          }
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          style={{ perspective: 800 }}
          className="group flex flex-col items-center rounded-2xl p-0.5 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B98CFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#060608]"
        >
          <motion.div
            animate={shouldFloat ? { y: [0, -7, 0] } : { y: 0 }}
            transition={
              shouldFloat
                ? {
                    duration: 6.2,
                    delay: asset.floatDelay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }
                : { duration: 0.25 }
            }
            className="relative flex items-center justify-center"
          >
            <img
              src={asset.image}
              alt={asset.alt}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              draggable={false}
              className="h-auto w-[clamp(66px,18vw,92px)] select-none object-contain [mask-image:radial-gradient(ellipse_at_center,black_64%,transparent_98%)] md:w-[155px] lg:w-[185px]"
            />
          </motion.div>

          <span className="mt-1 inline-flex max-w-[140px] items-center gap-1 text-[8.5px] font-medium tracking-[0.06em] text-[#A1A1AA] uppercase transition-colors duration-200 group-hover:text-[#F5F5F7] sm:max-w-none sm:text-[10px] md:mt-1.5 md:gap-1.5 md:text-[11px] md:tracking-[0.14em]">
            <span
              className={`h-1 w-1 shrink-0 rounded-full ${
                asset.pulseColor === 'mint' ? 'bg-[#A8F5DA]' : 'bg-[#B98CFF]'
              }`}
            />
            <span className="truncate sm:whitespace-nowrap">{asset.title}</span>
          </span>
        </motion.a>
      </motion.div>
    </motion.div>
  )
}
