import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

// A thin line that bends into a smile as it scrolls through the viewport.
export default function SmileDivider({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const depth = useTransform(scrollYProgress, [0, 1], [30, 58])
  const d = useTransform(depth, (y) => `M 20 30 Q 600 ${y} 1180 30`)
  const dot = useTransform(scrollYProgress, [0.6, 1], [0, 1])
  return (
    <div ref={ref} className={`wrap ${className}`} aria-hidden>
      <svg viewBox="0 0 1200 70" className="h-10 w-full md:h-14" preserveAspectRatio="none">
        <motion.path d={d} stroke="#1E2A2B" strokeOpacity="0.28" strokeWidth="1.2" fill="none" vectorEffect="non-scaling-stroke" />
      </svg>
      <motion.div style={{ opacity: dot }} className="-mt-3 flex justify-end pr-[1.5%]"><span className="h-2 w-2 rounded-full bg-clay" /></motion.div>
    </div>
  )
}
