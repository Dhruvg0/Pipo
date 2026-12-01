import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

const Flat = ({ color, ...rest }) => <meshStandardMaterial color={color} flatShading {...rest} />

export function Tree({ position = [0, 0, 0], scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.3, 0]}><cylinderGeometry args={[0.08, 0.11, 0.6, 6]} /><Flat color="#8a5a3c" /></mesh>
      <mesh position={[0, 0.85, 0]}><coneGeometry args={[0.44, 0.85, 6]} /><Flat color="#2fb866" /></mesh>
      <mesh position={[0, 1.3, 0]}><coneGeometry args={[0.32, 0.7, 6]} /><Flat color="#43d17b" /></mesh>
    </group>
  )
}

export function House({ position = [0, 0, 0], scale = 1, rotation = 0 }) {
  return (
    <group position={position} scale={scale} rotation={[0, rotation, 0]}>
      <mesh position={[0, 0.27, 0]}><boxGeometry args={[0.85, 0.54, 0.7]} /><Flat color="#fff6e5" /></mesh>
      <mesh position={[0, 0.76, 0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[0.7, 0.5, 4]} /><Flat color="#ff6eb4" /></mesh>
      <mesh position={[0, 0.17, 0.36]}><boxGeometry args={[0.2, 0.34, 0.04]} /><Flat color="#7a4a2e" /></mesh>
    </group>
  )
}

export function Crystal({ position = [0, 0, 0], scale = 1, color = '#2dd4bf' }) {
  return (
    <mesh position={[position[0], position[1] + 0.5 * scale, position[2]]} scale={[0.7 * scale, 1.4 * scale, 0.7 * scale]}>
      <octahedronGeometry args={[0.4]} />
      <Flat color={color} emissive={color} emissiveIntensity={0.25} />
    </mesh>
  )
}

export function Crate({ position = [0, 0, 0], size = 0.5, color = '#c98b4a', rotation = 0 }) {
  return (
    <mesh position={[position[0], position[1] + size / 2, position[2]]} rotation={[0, rotation, 0]}>
      <boxGeometry args={[size, size, size]} />
      <Flat color={color} />
    </mesh>
  )
}

export function Rock({ position = [0, 0, 0], scale = 1, color = '#8b93a8' }) {
  return (
    <mesh position={[position[0], position[1] + 0.2 * scale, position[2]]} scale={scale}>
      <dodecahedronGeometry args={[0.3]} />
      <Flat color={color} />
    </mesh>
  )
}

export function Ring({ position = [0, 0, 0], color = '#ffc14d', radius = 0.55 }) {
  const ref = useRef()
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.9
  })
  return (
    <mesh ref={ref} position={[position[0], position[1] + radius + 0.25, position[2]]}>
      <torusGeometry args={[radius, 0.11, 8, 28]} />
      <Flat color={color} />
    </mesh>
  )
}

export function Gear({ position = [0, 0, 0], color = '#ffc14d' }) {
  const ref = useRef()
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.7
  })
  return (
    <group position={[position[0], position[1] + 0.9, position[2]]} rotation={[Math.PI / 2, 0, 0]}>
      <group ref={ref}>
        <mesh><cylinderGeometry args={[0.42, 0.42, 0.16, 8]} /><Flat color={color} /></mesh>
        <mesh><cylinderGeometry args={[0.15, 0.15, 0.24, 8]} /><Flat color="#0b1026" /></mesh>
      </group>
    </group>
  )
}

export function Tower({ position = [0, 0, 0], color = '#fff6e5', roof = '#ff6eb4' }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.45, 0]}><boxGeometry args={[0.8, 0.9, 0.8]} /><Flat color={color} /></mesh>
      <mesh position={[0, 1.15, 0]}><boxGeometry args={[0.6, 0.5, 0.6]} /><Flat color={color} /></mesh>
      <mesh position={[0, 1.68, 0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[0.55, 0.6, 4]} /><Flat color={roof} /></mesh>
    </group>
  )
}

export function Flag({ position = [0, 0, 0], color = '#ff6eb4' }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.5, 0]}><cylinderGeometry args={[0.025, 0.025, 1, 5]} /><Flat color="#fff6e5" /></mesh>
      <mesh position={[0.2, 0.85, 0]}><boxGeometry args={[0.4, 0.26, 0.03]} /><Flat color={color} /></mesh>
    </group>
  )
}

// Scenery chosen by the module's `kind` in data/curriculum.js
export function Decor({ kind }) {
  switch (kind) {
    case 'home':
      return (<><Tree position={[-0.55, 0, 0.1]} /><House position={[0.45, 0, -0.1]} rotation={-0.4} /><Tree position={[0.2, 0, 0.65]} scale={0.6} /></>)
    case 'loop':
      return (<><Ring position={[0, 0, 0]} color="#ffc14d" /><Crystal position={[-0.7, 0, 0.3]} scale={0.7} /><Rock position={[0.7, 0, 0.35]} scale={0.8} /></>)
    case 'func':
      return (<><Gear position={[0, 0, 0]} /><Crate position={[-0.65, 0, 0.35]} size={0.4} color="#fff6e5" /><Crate position={[0.6, 0, 0.4]} size={0.34} color="#2dd4bf" /></>)
    case 'data':
      return (<><Crate position={[-0.35, 0, 0]} size={0.55} /><Crate position={[0.3, 0, -0.05]} size={0.55} color="#e0a35c" rotation={0.3} /><Crate position={[0, 0.55, 0]} size={0.5} color="#fff6e5" rotation={0.15} /><Crate position={[0.1, 0, 0.62]} size={0.38} color="#2dd4bf" /></>)
    case 'files':
      return (<><Rock position={[-0.5, 0, 0.1]} scale={1.3} /><Rock position={[0.45, 0, 0.3]} scale={0.9} color="#a0a8bd" /><Crystal position={[0.05, 0, -0.3]} scale={0.9} color="#ff6a4d" /></>)
    default:
      return (<><Tower position={[0, 0, 0]} /><Tower position={[-0.75, 0, 0.35]} color="#c7d2fe" roof="#ffc14d" /><Flag position={[0.6, 0, 0.35]} /></>)
  }
}

// Low-poly floating island: grassy top + rocky underside
export function Island({ radius = 1.6, grass = '#6ee7a0', dirt = '#8a5a3c', children, ...props }) {
  const depth = radius * 1.15
  return (
    <group {...props}>
      <mesh><cylinderGeometry args={[radius, radius * 0.94, 0.4, 7]} /><Flat color={grass} /></mesh>
      <mesh position={[0, -0.2 - depth / 2, 0]} rotation={[Math.PI, 0.3, 0]}>
        <coneGeometry args={[radius * 0.94, depth, 7]} />
        <Flat color={dirt} />
      </mesh>
      <group position={[0, 0.2, 0]}>{children}</group>
    </group>
  )
}

export function Cloud({ position = [0, 0, 0], scale = 1, speed = 0.15 }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (ref.current) ref.current.position.x = position[0] + Math.sin(clock.elapsedTime * speed) * 1.4
  })
  return (
    <group ref={ref} position={position} scale={scale}>
      {[[0, 0, 0, 0.55], [0.6, -0.05, 0.1, 0.42], [-0.6, -0.08, 0, 0.4], [0.2, 0.2, -0.1, 0.4]].map(([x, y, z, r], i) => (
        <mesh key={i} position={[x, y, z]}>
          <sphereGeometry args={[r, 12, 10]} />
          <meshBasicMaterial color="#ffeef5" fog={false} />
        </mesh>
      ))}
    </group>
  )
}
