import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import Biomes from './Biomes'
import { BoxGeometry, DoubleSide, EdgesGeometry } from 'three'

const STONE = '#2c3350'
const STONE_LIGHT = '#4a5478'

export function Tree({ position = [0, 0, 0], scale = 1, color = '#1f8f70', fruit = '#ffc14d' }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.05, 0.1, 0.62, 7]} />
        <meshStandardMaterial color="#4a3a30" roughness={0.95} />
      </mesh>
      {[[0, 0.82, 0, 0.42], [0.1, 1.12, 0.04, 0.32], [-0.04, 1.38, 0, 0.22]].map(([x, y, z, r], i) => (
        <mesh key={i} position={[x, y, z]} rotation={[i, i * 2, 0]}>
          <icosahedronGeometry args={[r, 1]} />
          <meshStandardMaterial color={color} roughness={0.65} flatShading emissive="#0b3f33" emissiveIntensity={0.5} />
        </mesh>
      ))}
      {[[0.3, 0.8, 0.2], [-0.25, 1.05, 0.22], [0.1, 1.3, 0.2]].map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.035, 8, 6]} />
          <meshStandardMaterial color={fruit} emissive={fruit} emissiveIntensity={3} toneMapped={false} />
        </mesh>
      ))}
    </group>
  )
}

export function Crystal({ position = [0, 0, 0], scale = 1, color = '#2dd4bf', pulse = true }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (!pulse || !ref.current) return
    ref.current.children.forEach((m, i) => {
      m.material.emissiveIntensity = 1.6 + Math.sin(clock.elapsedTime * 1.4 + i) * 0.5
    })
  })
  const shards = [[0, 0, 1, 0, 0], [0.22, 0.1, 0.65, 0.35, 0.2], [-0.2, 0.08, 0.7, -0.4, -0.15], [0.05, -0.2, 0.55, 0.15, -0.3]]
  return (
    <group position={position} scale={scale}>
      <group ref={ref}>
        {shards.map(([x, z, h, rx, rz], i) => (
          <mesh key={i} position={[x, 0.34 * h, z]} rotation={[rx, i, rz]} scale={[1, h, 1]}>
            <cylinderGeometry args={[0.11, 0.14, 0.7, 6]} />
            <meshPhysicalMaterial color={color} emissive={color} emissiveIntensity={1.8} roughness={0.12} metalness={0.15} clearcoat={1} toneMapped={false} />
          </mesh>
        ))}
      </group>
      {shards.map(([x, z, h, rx, rz], i) => (
        <mesh key={`t${i}`} position={[x + rz * 0.35, 0.7 * h + 0.1, z - rx * 0.35]} rotation={[rx, i, rz]} scale={[1, h, 1]}>
          <coneGeometry args={[0.11, 0.3, 6]} />
          <meshPhysicalMaterial color={color} emissive={color} emissiveIntensity={2.2} roughness={0.1} clearcoat={1} toneMapped={false} />
        </mesh>
      ))}
    </group>
  )
}

export function Rock({ position = [0, 0, 0], scale = 1, color = '#2a3045' }) {
  return (
    <mesh position={[position[0], position[1] + 0.12 * scale, position[2]]} scale={[scale, scale * 0.75, scale * 0.9]} rotation={[0.3, scale * 3, 0.1]}>
      <dodecahedronGeometry args={[0.28, 0]} />
      <meshStandardMaterial color={color} roughness={0.95} flatShading />
    </mesh>
  )
}

const portalShader = {
  transparent: true,
  depthWrite: false,
  side: DoubleSide,
  uniforms: { uTime: { value: 0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: `varying vec2 vUv; uniform float uTime;
    void main(){ vec2 p = vUv - 0.5; float r = length(p) * 2.0; float a = atan(p.y, p.x);
      float swirl = sin(a * 3.0 + r * 9.0 - uTime * 1.6) * 0.5 + 0.5;
      float spark = pow(sin(a * 6.0 - r * 7.0 + uTime * 1.2) * 0.5 + 0.5, 8.0);
      float edge = smoothstep(1.0, 0.9, r);
      vec3 deep = vec3(0.01, 0.10, 0.22); vec3 cyan = vec3(0.15, 0.95, 0.9); vec3 violet = vec3(0.4, 0.35, 1.0);
      vec3 col = mix(deep, mix(cyan, violet, r * 0.7), swirl * (0.35 + r * 0.75));
      col += vec3(1.0, 0.72, 0.3) * spark * 0.9 * r;
      float alpha = edge * (0.82 + 0.18 * swirl);
      gl_FragColor = vec4(col * 1.35, alpha); }`,
}

// A glowing gateway: the "door into code" for the hero
export function Portal({ position = [0, 0, 0], scale = 1, groupRef, onActivate }) {
  const mat = useRef()
  const [hover, setHover] = useState(false)
  useEffect(() => {
    if (!onActivate) return
    document.body.style.cursor = hover ? 'pointer' : ''
    return () => {
      document.body.style.cursor = ''
    }
  }, [hover, onActivate])
  const lightRef = useRef()
  const args = useMemo(() => [{ ...portalShader, uniforms: { uTime: { value: 0 } } }], [])
  useFrame(({ clock }) => {
    if (mat.current) mat.current.uniforms.uTime.value = clock.elapsedTime
    if (lightRef.current) lightRef.current.intensity = 5 + Math.sin(clock.elapsedTime * 2) * 1.2
  })
  return (
    <group
      ref={groupRef}
      position={position}
      scale={scale}
      onPointerOver={onActivate ? (e) => { e.stopPropagation(); setHover(true) } : undefined}
      onPointerOut={onActivate ? () => setHover(false) : undefined}
      onClick={onActivate ? (e) => { e.stopPropagation(); onActivate() } : undefined}
    >
      {[-1.25, 1.25].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <mesh position={[0, 0.12, 0]}>
            <cylinderGeometry args={[0.28, 0.34, 0.24, 8]} />
            <meshStandardMaterial color={STONE_LIGHT} roughness={0.85} />
          </mesh>
          <mesh position={[0, 1.1, 0]} rotation={[0, Math.PI / 8, 0]}>
            <cylinderGeometry args={[0.13, 0.19, 2, 8]} />
            <meshStandardMaterial color={STONE} roughness={0.8} />
          </mesh>
          <mesh position={[0, 2.2, 0]}>
            <octahedronGeometry args={[0.16]} />
            <meshStandardMaterial color="#2dd4bf" emissive="#2dd4bf" emissiveIntensity={3} toneMapped={false} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 1.35, 0]}>
        <torusGeometry args={[1.0, 0.07, 16, 72]} />
        <meshStandardMaterial color="#9ffcf0" emissive="#2dd4bf" emissiveIntensity={hover ? 4.4 : 2.6} roughness={0.2} toneMapped={false} />
      </mesh>
      <mesh position={[0, 1.35, 0]}>
        <torusGeometry args={[1.13, 0.025, 8, 72]} />
        <meshStandardMaterial color="#ffd48a" emissive="#ffb454" emissiveIntensity={2.4} toneMapped={false} />
      </mesh>
      <mesh position={[0, 1.35, 0]}>
        <circleGeometry args={[1.0, 64]} />
        <shaderMaterial ref={mat} args={args} />
      </mesh>
      <pointLight ref={lightRef} position={[0, 1.4, 1.2]} color="#34e0cc" intensity={5} distance={7} decay={1.6} />
    </group>
  )
}

export function Monolith({ position = [0, 0, 0], scale = 1, rune = '#2dd4bf' }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.9, 0]} rotation={[0, Math.PI / 4, 0]}>
        <cylinderGeometry args={[0.24, 0.42, 1.8, 4]} />
        <meshStandardMaterial color={STONE} roughness={0.7} metalness={0.15} />
      </mesh>
      {[0.5, 0.95, 1.35].map((y, i) => (
        <mesh key={i} position={[0, y, 0.2 + (1.35 - y) * 0.12]} rotation={[-0.12, 0, 0]}>
          <boxGeometry args={[0.16 - i * 0.03, 0.05, 0.02]} />
          <meshStandardMaterial color={rune} emissive={rune} emissiveIntensity={3} toneMapped={false} />
        </mesh>
      ))}
    </group>
  )
}

function GlowCube({ position, size, tint = '#2dd4bf' }) {
  const edges = useMemo(() => new EdgesGeometry(new BoxGeometry(size, size, size)), [size])
  return (
    <group position={[position[0], position[1] + size / 2, position[2]]}>
      <mesh>
        <boxGeometry args={[size, size, size]} />
        <meshStandardMaterial color="#141a2e" roughness={0.3} metalness={0.8} />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color={tint} toneMapped={false} />
      </lineSegments>
    </group>
  )
}

export function DataStack({ position = [0, 0, 0], tint = '#2dd4bf' }) {
  return (
    <group position={position}>
      <GlowCube position={[-0.3, 0, 0.05]} size={0.55} tint={tint} />
      <GlowCube position={[0.32, 0, -0.05]} size={0.5} tint="#ffc14d" />
      <GlowCube position={[0, 0.55, 0]} size={0.42} tint={tint} />
      <GlowCube position={[0.15, 0, 0.55]} size={0.32} tint="#ffc14d" />
    </group>
  )
}

export function Forge({ position = [0, 0, 0] }) {
  const gear = useRef()
  useFrame((_, dt) => {
    if (gear.current) gear.current.rotation.z += dt * 0.5
  })
  return (
    <group position={position}>
      <mesh position={[0, 0.12, 0]}>
        <boxGeometry args={[0.8, 0.24, 0.5]} />
        <meshStandardMaterial color="#1b2033" metalness={0.9} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.34, 0]}>
        <boxGeometry args={[0.4, 0.2, 0.3]} />
        <meshStandardMaterial color="#232a42" metalness={0.9} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.52, 0]}>
        <boxGeometry args={[0.85, 0.16, 0.34]} />
        <meshStandardMaterial color="#2b3350" metalness={0.9} roughness={0.28} />
      </mesh>
      {[[-0.2, 0.62, 0.05], [0.05, 0.61, -0.04], [0.22, 0.62, 0.06]].map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.07, 8, 6]} />
          <meshStandardMaterial color="#ff8a3d" emissive="#ff6a1f" emissiveIntensity={3.5} toneMapped={false} />
        </mesh>
      ))}
      <group ref={gear} position={[0.1, 1.15, -0.4]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.42, 0.42, 0.12, 12]} />
          <meshStandardMaterial color="#b88a3c" metalness={0.95} roughness={0.3} />
        </mesh>
        {Array.from({ length: 10 }, (_, i) => (
          <mesh key={i} position={[Math.cos((i / 10) * Math.PI * 2) * 0.47, Math.sin((i / 10) * Math.PI * 2) * 0.47, 0]} rotation={[0, 0, (i / 10) * Math.PI * 2]}>
            <boxGeometry args={[0.14, 0.1, 0.12]} />
            <meshStandardMaterial color="#b88a3c" metalness={0.95} roughness={0.3} />
          </mesh>
        ))}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.14, 0.14, 0.16, 12]} />
          <meshStandardMaterial color="#ff8a3d" emissive="#ff6a1f" emissiveIntensity={2} toneMapped={false} />
        </mesh>
      </group>
      <pointLight position={[0, 0.9, 0.3]} color="#ff7a30" intensity={3} distance={3} />
    </group>
  )
}

const poolShader = {
  uniforms: { uTime: { value: 0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: `varying vec2 vUv; uniform float uTime;
    void main(){ vec2 p = vUv - 0.5; float d = length(p) * 2.0;
      float w = sin(d * 26.0 - uTime * 1.8) * 0.5 + 0.5; float w2 = sin(d * 11.0 + uTime) * 0.5 + 0.5;
      vec3 deep = vec3(0.02, 0.18, 0.3); vec3 light = vec3(0.1, 0.8, 0.85);
      vec3 col = mix(deep, light, (w * 0.35 + w2 * 0.25) * (1.0 - d * 0.6)) + vec3(0.05, 0.3, 0.3) * smoothstep(0.85, 1.0, d);
      gl_FragColor = vec4(col, 1.0) * step(d, 1.0); }`,
}

export function Pool({ position = [0, 0, 0], radius = 0.8 }) {
  const mat = useRef()
  const args = useMemo(() => [{ ...poolShader, uniforms: { uTime: { value: 0 } }, transparent: true }], [])
  useFrame(({ clock }) => {
    if (mat.current) mat.current.uniforms.uTime.value = clock.elapsedTime
  })
  return (
    <mesh position={[position[0], position[1] + 0.03, position[2]]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[radius, 48]} />
      <shaderMaterial ref={mat} args={args} />
    </mesh>
  )
}

export function Halo({ position = [0, 0, 0], radius = 0.5, color = '#ffc14d' }) {
  const ref = useRef()
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.9
  })
  return (
    <mesh ref={ref} position={[position[0], position[1] + radius + 0.35, position[2]]} rotation={[0.3, 0, 0.2]}>
      <torusGeometry args={[radius, 0.05, 12, 48]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2.6} roughness={0.25} toneMapped={false} />
    </mesh>
  )
}

export function Lantern({ position = [0, 0, 0], scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.06, 0]}>
        <cylinderGeometry args={[0.16, 0.2, 0.12, 6]} />
        <meshStandardMaterial color={STONE_LIGHT} roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.05, 0.07, 0.6, 6]} />
        <meshStandardMaterial color={STONE} roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.82, 0]}>
        <boxGeometry args={[0.2, 0.22, 0.2]} />
        <meshStandardMaterial color="#ffd48a" emissive="#ffb454" emissiveIntensity={3.2} toneMapped={false} />
      </mesh>
      <mesh position={[0, 1.0, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[0.2, 0.16, 4]} />
        <meshStandardMaterial color={STONE} roughness={0.8} />
      </mesh>
      <pointLight position={[0, 0.85, 0]} color="#ffb454" intensity={2.2} distance={3.2} />
    </group>
  )
}

export function BrokenPillar({ position = [0, 0, 0] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.45, 0]} rotation={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.2, 0.26, 0.9, 7]} />
        <meshStandardMaterial color={STONE} roughness={0.85} flatShading />
      </mesh>
      <mesh position={[0.5, 0.14, 0.3]} rotation={[0.2, 0.5, Math.PI / 2 - 0.1]}>
        <cylinderGeometry args={[0.18, 0.2, 0.7, 7]} />
        <meshStandardMaterial color={STONE} roughness={0.85} flatShading />
      </mesh>
    </group>
  )
}

export function Citadel({ position = [0, 0, 0] }) {
  const tower = (x, z, h, w, roof) => (
    <group position={[x, 0, z]} key={`${x}${z}`}>
      <mesh position={[0, h / 2, 0]}>
        <boxGeometry args={[w, h, w]} />
        <meshStandardMaterial color="#3a4363" roughness={0.75} metalness={0.1} />
      </mesh>
      <mesh position={[0, h + w * 0.4, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[w * 0.82, w * 0.8, 4]} />
        <meshStandardMaterial color={roof} roughness={0.6} metalness={0.2} />
      </mesh>
      {[0.3, 0.6].map((k) => (
        <mesh key={k} position={[0, h * k + 0.1, w / 2 + 0.005]}>
          <boxGeometry args={[w * 0.18, h * 0.12, 0.02]} />
          <meshStandardMaterial color="#ffd48a" emissive="#ffb454" emissiveIntensity={3} toneMapped={false} />
        </mesh>
      ))}
    </group>
  )
  return (
    <group position={position}>
      {tower(0, 0, 1.5, 0.7, '#2b6f86')}
      {tower(-0.65, 0.3, 0.9, 0.42, '#4b3f78')}
      {tower(0.62, 0.25, 0.75, 0.38, '#4b3f78')}
      <mesh position={[0, 2.25, 0]}>
        <sphereGeometry args={[0.07, 12, 10]} />
        <meshStandardMaterial color="#9ffcf0" emissive="#2dd4bf" emissiveIntensity={4} toneMapped={false} />
      </mesh>
    </group>
  )
}

export function Debris({ count = 9, spread = 6 }) {
  const ref = useRef()
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.05
  })
  const list = useMemo(
    () => Array.from({ length: count }, (_, i) => {
      const a = (i / count) * Math.PI * 2 + i
      const r = spread * (0.65 + ((i * 37) % 10) / 22)
      return { p: [Math.cos(a) * r, ((i * 53) % 9) / 3 - 1.2, Math.sin(a) * r * 0.5 - 1.5], s: 0.08 + ((i * 17) % 7) / 40 }
    }),
    [count, spread],
  )
  return (
    <group ref={ref}>
      {list.map((d, i) => (
        <mesh key={i} position={d.p} rotation={[i, i * 1.3, 0]} scale={d.s * 3}>
          <dodecahedronGeometry args={[0.5, 0]} />
          <meshStandardMaterial color="#303852" roughness={0.9} flatShading />
        </mesh>
      ))}
    </group>
  )
}

// Scenery chosen by a module's `kind` in data/curriculum.js
export function Decor({ kind, dim = false }) {
  const accent = dim ? '#44506a' : undefined
  switch (kind) {
    case 'orbit': case 'peaks': case 'grove': case 'forge': case 'cavern': return <Biomes kind={kind} dim={dim} />
    case 'home':
      return (<><Tree position={[-0.6, 0, 0.1]} /><Tree position={[0.15, 0, 0.7]} scale={0.6} /><Lantern position={[0.55, 0, -0.15]} scale={0.9} /><Rock position={[-0.2, 0, -0.6]} scale={0.8} /></>)
    case 'loop':
      return (<><Pool position={[0, 0, 0.05]} radius={0.78} /><Halo position={[0, 0, 0.05]} radius={0.5} /><Crystal position={[-0.75, 0, -0.2]} scale={0.7} color={accent ?? '#2dd4bf'} /></>)
    case 'func':
      return (<><Forge position={[0, 0, 0]} /><Crystal position={[0.7, 0, 0.45]} scale={0.5} color={accent ?? '#ffb454'} /></>)
    case 'data':
      return (<><DataStack position={[0, 0, 0]} tint={accent ?? '#2dd4bf'} /><Rock position={[-0.8, 0, 0.4]} scale={0.7} /></>)
    case 'files':
      return (<><BrokenPillar position={[-0.3, 0, 0]} /><Crystal position={[0.55, 0, 0.2]} scale={0.8} color={accent ?? '#ff5a4d'} /><Rock position={[0.2, 0, -0.7]} scale={1.1} /></>)
    default:
      return (<><Citadel position={[0, 0, 0]} /><Rock position={[0.9, 0, 0.5]} scale={0.7} /></>)
  }
}
