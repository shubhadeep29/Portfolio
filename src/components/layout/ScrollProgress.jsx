import { motion, useScroll, useSpring } from 'framer-motion'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001
  })

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: 3,
        zIndex: 110, // Sits above nav gutters
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    >
      <motion.div
        style={{
          height: '100%',
          background: 'linear-gradient(90deg, var(--accent) 0%, var(--gold) 100%)',
          transformOrigin: '0%',
          scaleX,
          boxShadow: '0 0 8px rgba(182, 88, 66, 0.4)',
        }}
      />
    </div>
  )
}
