import { useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { useReducedMotion } from 'framer-motion'

// Canvas wrapper: pauses rendering when off-screen, and stills the scene for reduced-motion users.
export default function SceneFrame({ children, camera, className = '', eventSource, label, quality = 'high' }) {
  const wrapRef = useRef(null)
  const [visible, setVisible] = useState(true)
  const reduce = useReducedMotion()

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: '120px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={wrapRef} className={className} role="img" aria-label={label}>
      <Canvas
        dpr={quality === 'low' ? 1 : [1, 1.6]}
        camera={camera}
        frameloop={visible && !reduce ? 'always' : 'demand'}
        gl={{ antialias: quality !== 'low', powerPreference: 'high-performance' }}
        eventSource={eventSource}
        eventPrefix={eventSource ? 'client' : undefined}
        style={{ touchAction: 'pan-y' }}
      >
        {children}
      </Canvas>
    </div>
  )
}
