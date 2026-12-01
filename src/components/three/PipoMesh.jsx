import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MathUtils } from 'three'

// The 3D Pipo mascot. Bobs gently and looks towards the pointer.
export default function PipoMesh({ position = [0, 0, 0], scale = 1, lookAtPointer = true }) {
  const root = useRef()
  const body = useRef()
  useFrame((state, dt) => {
    if (!root.current) return
    const t = state.clock.elapsedTime
    if (body.current) body.current.scale.set(1, 1 + Math.sin(t * 2.4) * 0.035, 1)
    if (lookAtPointer) {
      root.current.rotation.y = MathUtils.damp(root.current.rotation.y, state.pointer.x * 0.7, 4, dt)
      root.current.rotation.x = MathUtils.damp(root.current.rotation.x, -state.pointer.y * 0.15, 4, dt)
    }
  })
  return (
    <group position={position} scale={scale}>
      <group ref={root}>
        <mesh position={[0, 0.08, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.42, 0.13, 10, 24]} />
          <meshStandardMaterial color="#ffc14d" flatShading />
        </mesh>
        <group ref={body} position={[0, 0.62, 0]}>
          <mesh><sphereGeometry args={[0.56, 18, 14]} /><meshStandardMaterial color="#2dd4bf" /></mesh>
          <mesh position={[0, -0.12, 0.2]} scale={[1, 1, 0.8]}><sphereGeometry args={[0.38, 14, 12]} /><meshStandardMaterial color="#a7f3e6" /></mesh>
          {[-1, 1].map((s) => (
            <group key={s} position={[s * 0.22, 0.14, 0.44]}>
              <mesh><sphereGeometry args={[0.15, 12, 10]} /><meshStandardMaterial color="#ffffff" /></mesh>
              <mesh position={[0, 0, 0.1]}><sphereGeometry args={[0.075, 10, 8]} /><meshStandardMaterial color="#0b1026" /></mesh>
            </group>
          ))}
          {[-1, 1].map((s) => (
            <mesh key={s} position={[s * 0.4, -0.08, 0.38]}><sphereGeometry args={[0.07, 8, 6]} /><meshStandardMaterial color="#ff6eb4" /></mesh>
          ))}
        </group>
      </group>
    </group>
  )
}
