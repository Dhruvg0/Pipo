import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'

// Card that tilts in 3D towards the pointer.
export default function TiltCard({ children, className = '', max = 9 }) {
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const spring = { stiffness: 220, damping: 18 }
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [max, -max]), spring)
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-max, max]), spring)

  const onMove = (e) => {
    if (reduce || e.pointerType === 'touch') return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left) / r.width - 0.5)
    y.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div onPointerMove={onMove} onPointerLeave={onLeave} style={{ rotateX, rotateY, transformPerspective: 900 }} className={className}>
      {children}
    </motion.div>
  )
}
