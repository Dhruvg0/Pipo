import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { AdditiveBlending, BackSide, CanvasTexture, Color, PMREMGenerator } from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { makeNoise } from './noise'

let glowTexture
function getGlow() {
  if (!glowTexture) {
    const size = 128
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = size
    const g = canvas.getContext('2d')
    const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
    grad.addColorStop(0, 'rgba(255,255,255,1)')
    grad.addColorStop(0.25, 'rgba(255,255,255,0.45)')
    grad.addColorStop(1, 'rgba(255,255,255,0)')
    g.fillStyle = grad
    g.fillRect(0, 0, size, size)
    glowTexture = new CanvasTexture(canvas)
  }
  return glowTexture
}

// Deep-space gradient with a teal horizon glow
export function SkyDome() {
  const args = useMemo(
    () => [{
      side: BackSide,
      depthWrite: false,
      fog: false,
      uniforms: { top: { value: new Color('#03050d') }, mid: { value: new Color('#0a1233') }, low: { value: new Color('#10304f') }, glow: { value: new Color('#1d7f86') } },
      vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: `varying vec3 vP; uniform vec3 top; uniform vec3 mid; uniform vec3 low; uniform vec3 glow;
        void main(){ float h = vP.y; vec3 c = mix(low, mid, smoothstep(-0.35, 0.25, h)); c = mix(c, top, smoothstep(0.15, 0.85, h));
          c += glow * 0.35 * smoothstep(0.25, -0.15, abs(h + 0.02)) * (0.6 + 0.4 * vP.x);
          gl_FragColor = vec4(c, 1.0); }`,
    }],
    [],
  )
  return (
    <mesh renderOrder={-10} scale={90}>
      <sphereGeometry args={[1, 32, 20]} />
      <shaderMaterial args={args} />
    </mesh>
  )
}

export function Stars({ count = 1100 }) {
  const ref = useRef()
  const { positions, colors } = useMemo(() => {
    const { rnd } = makeNoise(7)
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const tint = [new Color('#ffffff'), new Color('#9fe8ff'), new Color('#ffe2b0')]
    for (let i = 0; i < count; i++) {
      const u = rnd() * Math.PI * 2
      const v = Math.acos(2 * rnd() - 1)
      const r = 55 + rnd() * 25
      positions.set([r * Math.sin(v) * Math.cos(u), Math.abs(r * Math.cos(v)) * 0.8 + 2, r * Math.sin(v) * Math.sin(u) - 10], i * 3)
      const col = tint[Math.floor(rnd() * 3)].clone().multiplyScalar(0.4 + rnd() * 0.9)
      colors.set([col.r, col.g, col.b], i * 3)
    }
    return { positions, colors }
  }, [count])
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.004
  })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.28} sizeAttenuation vertexColors transparent depthWrite={false} fog={false} />
    </points>
  )
}

// Big soft colour clouds far behind the scene give depth
export function Nebula() {
  const tex = getGlow()
  const blobs = [
    { p: [-18, 6, -38], s: 34, c: '#1b8f9a', o: 0.3 },
    { p: [20, -2, -42], s: 40, c: '#7a4fd6', o: 0.18 },
    { p: [4, 14, -50], s: 46, c: '#ffb454', o: 0.07 },
  ]
  return (
    <group>
      {blobs.map((b, i) => (
        <mesh key={i} position={b.p} scale={b.s}>
          <planeGeometry />
          <meshBasicMaterial map={tex} color={b.c} transparent opacity={b.o} depthWrite={false} blending={AdditiveBlending} fog={false} />
        </mesh>
      ))}
    </group>
  )
}

// Slowly drifting glowing motes
export function Dust({ count = 90, spread = [14, 7, 8], color = '#bff7ee' }) {
  const ref = useRef()
  const tex = getGlow()
  const base = useMemo(() => {
    const { rnd } = makeNoise(21)
    return Float32Array.from({ length: count * 3 }, (_, i) => (rnd() - 0.5) * 2 * spread[i % 3])
  }, [count, spread])
  const positions = useMemo(() => new Float32Array(base), [base])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    const attr = ref.current?.geometry.attributes.position
    if (!attr) return
    for (let i = 0; i < count; i++) {
      attr.setXYZ(i, base[i * 3] + Math.sin(t * 0.2 + i) * 0.4, base[i * 3 + 1] + Math.sin(t * 0.3 + i * 1.7) * 0.5, base[i * 3 + 2] + Math.cos(t * 0.15 + i) * 0.4)
    }
    attr.needsUpdate = true
  })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial map={tex} size={0.14} color={color} transparent opacity={0.85} depthWrite={false} blending={AdditiveBlending} sizeAttenuation />
    </points>
  )
}

export function GlowSprite({ position, color = '#2dd4bf', scale = 2, opacity = 0.6 }) {
  return (
    <mesh position={position} scale={scale}>
      <planeGeometry />
      <meshBasicMaterial map={getGlow()} color={color} transparent opacity={opacity} depthWrite={false} blending={AdditiveBlending} fog={false} />
    </mesh>
  )
}

// Neutral studio reflections for metals and glossy surfaces (generated in code, nothing downloaded)
export function Reflections({ intensity = 0.35 }) {
  const gl = useThree((s) => s.gl)
  const scene = useThree((s) => s.scene)
  useEffect(() => {
    const pmrem = new PMREMGenerator(gl)
    const room = new RoomEnvironment()
    const target = pmrem.fromScene(room, 0.04)
    // Applying an environment map is a direct three.js scene setting
    /* eslint-disable react-hooks/immutability */
    scene.environment = target.texture
    scene.environmentIntensity = intensity
    /* eslint-enable react-hooks/immutability */
    return () => {
      scene.environment = null
      target.dispose()
      pmrem.dispose()
    }
  }, [gl, scene, intensity])
  return null
}
