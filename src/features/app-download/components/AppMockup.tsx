import { motion, useSpring, useTransform, type MotionValue } from 'framer-motion'
import phoneDuoImg from '../../../assets/Neon XDealAI Android Phone Duo.png'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion'

interface AppMockupProps {
  pointerX: MotionValue<number>
  pointerY: MotionValue<number>
  isInView?: boolean
}

export function AppMockup({
  pointerX,
  pointerY,
  isInView = true,
}: AppMockupProps) {
  const reducedMotion = usePrefersReducedMotion()
  const shouldFloat = !reducedMotion && isInView

  const springX = useSpring(
    useTransform(pointerX, (v) => (reducedMotion ? 0 : v * 12)),
    { stiffness: 110, damping: 22 }
  )
  const springY = useSpring(
    useTransform(pointerY, (v) => (reducedMotion ? 0 : v * 8)),
    { stiffness: 110, damping: 22 }
  )

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 20, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex w-full items-center justify-center"
    >
      <motion.div
        style={reducedMotion ? undefined : { x: springX, y: springY }}
        className="w-full max-w-[360px] sm:max-w-[440px] lg:max-w-[540px]"
      >
        <motion.div
          whileHover={
            reducedMotion
              ? undefined
              : { scale: 1.025, rotateX: 2.5, rotateY: -3 }
          }
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          style={{ perspective: 900 }}
        >
          <motion.img
            src={phoneDuoImg}
            alt="XDealAI Android Mobile App Showcase"
            loading="lazy"
            decoding="async"
            draggable={false}
            animate={shouldFloat ? { y: [0, -10, 0] } : { y: 0 }}
            transition={
              shouldFloat
                ? { duration: 7, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 0.25 }
            }
            className="h-auto w-full select-none object-contain [mask-image:radial-gradient(ellipse_at_center,black_68%,transparent_100%)]"
          />
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
