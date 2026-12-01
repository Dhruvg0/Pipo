import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MathUtils } from 'three'
import { Island, Tree, House, Crystal, Crate, Ring, Cloud, Rock } from './decor'
import PipoMesh from './PipoMesh'

function Bob({ children, position, amp = 0.15, speed = 1, phase = 0 }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (ref.current) ref.current.position.y = position[1] + Math.sin(clock.elapsedTime * speed + phase) * amp
  })
  return (
    <group ref={ref} position={position}>
      {children}
    </group>
  )
}

function Bits() {
  const ref = useRef()
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.25
  })
  const bits = [
    [3.2, 1.4, 0.6, '#2dd4bf', 0.28], [-3.4, 2.6, 1.0, '#ff6eb4', 0.22], [2.2, 3.2, -1.4, '#ffc14d', 0.2],
    [-2.4, -0.4, 2.4, '#ffc14d', 0.2], [0.4, 3.8, 1.6, '#2dd4bf', 0.18], [3.8, -0.6, -1.8, '#ff6eb4', 0.2],
  ]
  return (
    <group ref={ref}>
      {bits.map(([x, y, z, c, s], i) => (
        <Bob key={i} position={[x, y, z]} amp={0.18} speed={1.1} phase={i}>
          <mesh rotation={[i, i * 0.7, 0]}>
            <boxGeometry args={[s, s, s]} />
            <meshStandardMaterial color={c} flatShading />
          </mesh>
        </Bob>
      ))}
    </group>
  )
}

export default function HeroScene() {
  const rig = useRef()
  useFrame((state, dt) => {
    if (!rig.current) return
    rig.current.rotation.y = MathUtils.damp(rig.current.rotation.y, -0.35 + state.pointer.x * 0.3, 3, dt)
    rig.current.rotation.x = MathUtils.damp(rig.current.rotation.x, -state.pointer.y * 0.1, 3, dt)
  })

  return (
    <>
      <ambientLight intensity={0.75} />
      <hemisphereLight args={['#bcd7ff', '#4a2c5a', 0.9]} />
      <directionalLight position={[5, 8, 6]} intensity={2.1} color="#ffe2b8" />
      <directionalLight position={[-6, 2, -4]} intensity={0.9} color="#2dd4bf" />
      <fog attach="fog" args={['#2a2160', 16, 34]} />

      <Cloud position={[-4.2, 3.2, -4]} scale={1.1} speed={0.12} />
      <Cloud position={[2.4, 3.6, -5]} scale={1.3} speed={0.09} />
      <Cloud position={[3.2, -2.6, -3]} scale={0.9} speed={0.14} />

      <group ref={rig} position={[0, -0.4, 0]} scale={0.9}>
        <Bob position={[0, 0, 0]} amp={0.12} speed={0.8}>
          <Island radius={2.2} grass="#6ee7a0">
            <Tree position={[-1.15, 0, -0.5]} scale={1.1} />
            <Tree position={[-1.6, 0, 0.3]} scale={0.7} />
            <House position={[1.2, 0, -0.5]} rotation={-0.5} scale={1.1} />
            <Rock position={[1.4, 0, 0.7]} scale={0.7} />
            <PipoMesh position={[0, 0, 0.7]} scale={1.15} />
          </Island>
        </Bob>
        <Bob position={[-3.4, 1.6, -1.2]} amp={0.2} speed={1.0} phase={1}>
          <Island radius={0.95} grass="#5eead4"><Crystal position={[0, 0, 0]} scale={1.3} color="#ff6eb4" /></Island>
        </Bob>
        <Bob position={[3.4, -0.9, -0.4]} amp={0.18} speed={0.9} phase={2}>
          <Island radius={0.9} grass="#ffd166">
            <Crate position={[-0.2, 0, 0]} size={0.5} />
            <Crate position={[0.25, 0, 0.1]} size={0.4} color="#fff6e5" />
          </Island>
        </Bob>
        <Bob position={[2.4, 2.5, -2.6]} amp={0.22} speed={1.2} phase={3}>
          <Island radius={0.7} grass="#a5b4fc"><Ring position={[0, 0, 0]} radius={0.4} color="#2dd4bf" /></Island>
        </Bob>
        <Bits />
      </group>
    </>
  )
}
