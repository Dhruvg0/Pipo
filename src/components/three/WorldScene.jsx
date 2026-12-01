import { useEffect, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { MathUtils } from 'three'
import { Island, Decor, Cloud } from './decor'
import { modules } from '../../data/curriculum'

// Two layouts: a winding trail on wide screens, a snake on narrow ones.
const WIDE = { pos: [[-7, 0, 0.5], [-4.2, 0.7, -1.2], [-1.4, 0, 0.6], [1.4, 0.8, -1.2], [4.2, 0.1, 0.5], [7, 0.9, -1]], span: [18.4, 6.4] }
const TALL = { pos: [[-2.9, 2.9, 0], [0, 2.5, -1], [2.9, 2.9, 0], [2.9, -1.6, 0.5], [0, -2.0, -0.5], [-2.9, -1.6, 0.5]], span: [10.8, 12] }

function PathDots({ points }) {
  const dots = []
  for (let i = 0; i < points.length - 1; i++) {
    const [a, b] = [points[i], points[i + 1]]
    for (let k = 1; k <= 4; k++) {
      const t = k / 5
      dots.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - 0.2, a[2] + (b[2] - a[2]) * t])
    }
  }
  return dots.map((p, i) => (
    <mesh key={i} position={p}>
      <sphereGeometry args={[0.08, 8, 6]} />
      <meshStandardMaterial color="#fff6e5" emissive="#fff6e5" emissiveIntensity={0.4} />
    </mesh>
  ))
}

function ModuleIsland({ mod, position, selected, locked, onSelect }) {
  const group = useRef()
  const ring = useRef()
  const [hover, setHover] = useState(false)

  useEffect(() => {
    document.body.style.cursor = hover ? 'pointer' : ''
    return () => {
      document.body.style.cursor = ''
    }
  }, [hover])

  useFrame(({ clock }, dt) => {
    const g = group.current
    if (!g) return
    const target = selected ? 1.15 : hover ? 1.08 : 1
    g.scale.setScalar(MathUtils.damp(g.scale.x, target, 8, dt))
    g.position.y = position[1] + Math.sin(clock.elapsedTime * 0.9 + mod.id) * 0.12 + (selected ? 0.25 : 0)
    if (ring.current) ring.current.rotation.z += dt * 0.6
  })

  const pip = locked ? '#6b7491' : selected ? '#ffc14d' : '#fff6e5'

  return (
    <group
      ref={group}
      position={position}
      onPointerOver={(e) => {
        e.stopPropagation()
        setHover(true)
      }}
      onPointerOut={() => setHover(false)}
      onClick={(e) => {
        e.stopPropagation()
        onSelect(mod.id)
      }}
    >
      <Island radius={1.3} grass={locked ? '#56607a' : mod.grass} dirt={locked ? '#3b4258' : '#8a5a3c'}>
        <Decor kind={mod.kind} />
      </Island>
      {selected && (
        <mesh ref={ring} position={[0, -0.05, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.75, 0.06, 6, 40]} />
          <meshStandardMaterial color="#ffc14d" emissive="#ffc14d" emissiveIntensity={0.6} />
        </mesh>
      )}
      {/* World number shown as dice pips: one sphere per world number (no fonts needed) */}
      <group position={[0, 2.3, 0]}>
        {Array.from({ length: mod.id }, (_, k) => (
          <mesh key={k} position={[(k - (mod.id - 1) / 2) * 0.4, 0, 0]}>
            <sphereGeometry args={[0.15, 12, 10]} />
            <meshStandardMaterial color={pip} emissive={locked ? '#000000' : pip} emissiveIntensity={locked ? 0 : 0.5} />
          </mesh>
        ))}
      </group>
    </group>
  )
}

export default function WorldScene({ selectedId, onSelect, unlockedCount }) {
  const rig = useRef()
  const viewport = useThree((s) => s.viewport)
  const size = useThree((s) => s.size)
  const tall = size.width / size.height < 1.0
  const layout = tall ? TALL : WIDE
  const scale = Math.min(1.1, viewport.width / layout.span[0], viewport.height / layout.span[1])

  useFrame((state, dt) => {
    if (!rig.current) return
    rig.current.rotation.y = MathUtils.damp(rig.current.rotation.y, state.pointer.x * 0.12, 3, dt)
    rig.current.rotation.x = MathUtils.damp(rig.current.rotation.x, 0.12 - state.pointer.y * 0.05, 3, dt)
  })

  return (
    <>
      <ambientLight intensity={0.8} />
      <hemisphereLight args={['#bcd7ff', '#4a2c5a', 0.9]} />
      <directionalLight position={[5, 8, 6]} intensity={2} color="#ffe2b8" />
      <directionalLight position={[-6, 2, -4]} intensity={0.8} color="#2dd4bf" />
      <Cloud position={[-6, 3.2, -4]} scale={1.2} speed={0.1} />
      <Cloud position={[6, -3, -4]} scale={1.4} speed={0.08} />
      <group ref={rig} scale={scale}>
        <PathDots points={layout.pos} />
        {modules.map((mod, i) => (
          <ModuleIsland key={mod.id} mod={mod} position={layout.pos[i]} selected={selectedId === mod.id} locked={mod.id > unlockedCount} onSelect={onSelect} />
        ))}
      </group>
    </>
  )
}
