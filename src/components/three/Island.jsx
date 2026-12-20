import { useEffect, useMemo, useRef } from 'react'
import { Object3D } from 'three'
import { buildIsland, scatter } from './islandGeometry'

const dummy = new Object3D()

function Tufts({ list, color }) {
  const ref = useRef()
  useEffect(() => {
    const mesh = ref.current
    if (!mesh) return
    list.forEach((t, i) => {
      dummy.position.set(t.x, t.y - 0.01, t.z)
      dummy.rotation.set(0.1 * Math.sin(t.ry), t.ry, 0.1 * Math.cos(t.ry))
      dummy.scale.set(t.s, t.s, t.s)
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)
    })
    mesh.instanceMatrix.needsUpdate = true
  }, [list])
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, list.length]}>
      <coneGeometry args={[0.024, 0.13, 4]} />
      <meshStandardMaterial color={color} roughness={0.8} emissive={color} emissiveIntensity={0.2} />
    </instancedMesh>
  )
}

// Procedural floating island with glowing crystal veins underneath.
// `dim` mutes it (used for locked worlds).
export default function Island({ radius = 1.6, seed = 1, grass = '#3f9d6b', accent = '#2dd4bf', dim = false, children, ...props }) {
  const geometry = useMemo(() => buildIsland({ radius, seed, grass: dim ? '#4a556d' : grass }), [radius, seed, grass, dim])
  const { tuftList, veinList } = useMemo(() => scatter({ radius, seed }), [radius, seed])
  const glow = dim ? '#44506a' : accent
  return (
    <group {...props}>
      <mesh geometry={geometry}>
        <meshStandardMaterial vertexColors roughness={0.9} metalness={0.03} />
      </mesh>
      <Tufts list={tuftList} color={dim ? '#5b6a82' : '#3fb98a'} />
      {veinList.map((v, i) => (
        <mesh key={i} position={[v.x, v.y, v.z]} rotation={[0.6 * i, i, 0.4]} scale={[v.s, v.s * 2.2, v.s]}>
          <octahedronGeometry args={[1]} />
          <meshStandardMaterial color={glow} emissive={glow} emissiveIntensity={dim ? 0.1 : 2.2} roughness={0.25} toneMapped={false} />
        </mesh>
      ))}
      <mesh position={[0, -radius * 1.5 - 0.1, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[radius * 0.07, radius * 0.45, 6]} />
        <meshStandardMaterial color={glow} emissive={glow} emissiveIntensity={dim ? 0.1 : 2.6} roughness={0.2} toneMapped={false} />
      </mesh>
      <group position={[0, radius * 0.17, 0]}>{children}</group>
    </group>
  )
}
