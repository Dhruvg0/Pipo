import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { MathUtils, Vector3 } from 'three'
import Island from './Island'
import { Crystal, Debris, Monolith, DataStack, Halo, Portal, Rock, Tree } from './props'
import PipoMesh from './PipoMesh'
import { Dust, GlowSprite, Nebula, Reflections, SkyDome, Stars } from './Atmosphere'
import Effects from './Effects'

const BASE_CAMERA = [0, 4.2, 13]
const portalPoint = new Vector3()
const diveTarget = new Vector3()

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

export default function HeroScene({ quality = 'high', diving = false, onPortalClick }) {
  const rig = useRef()
  const portalRef = useRef()
  const size = useThree((s) => s.size)
  const viewport = useThree((s) => s.viewport)
  const wide = size.width / size.height > 1.15

  useFrame((state, dt) => {
    const g = rig.current
    if (!g) return
    g.rotation.y = MathUtils.damp(g.rotation.y, diving ? 0 : -0.28 + state.pointer.x * 0.22, 3, dt)
    g.rotation.x = MathUtils.damp(g.rotation.x, 0.1 - state.pointer.y * 0.07, 3, dt)
    g.position.x = MathUtils.damp(g.position.x, wide ? viewport.width * 0.16 : 0, 4, dt)
    g.position.y = MathUtils.damp(g.position.y, wide ? -0.3 : -viewport.height * 0.12, 4, dt)
    const s = MathUtils.clamp(wide ? viewport.height / 11.8 : viewport.width / 11, 0.4, 1.1)
    g.scale.setScalar(MathUtils.damp(g.scale.x, s, 4, dt))

    // Stepping through the portal: fly the camera into the glowing ring
    const cam = state.camera
    if (diving && portalRef.current) {
      portalRef.current.getWorldPosition(portalPoint)
      portalPoint.y += 1.42 * g.scale.x
      diveTarget.copy(portalPoint).add({ x: 0, y: 0, z: 1.6 })
      cam.position.lerp(diveTarget, 1 - Math.exp(-2.4 * dt))
      cam.lookAt(portalPoint)
    } else {
      cam.position.x = MathUtils.damp(cam.position.x, BASE_CAMERA[0], 3, dt)
      cam.position.y = MathUtils.damp(cam.position.y, BASE_CAMERA[1], 3, dt)
      cam.position.z = MathUtils.damp(cam.position.z, BASE_CAMERA[2], 3, dt)
      cam.lookAt(0, 0, 0)
    }
  })

  return (
    <>
      <fogExp2 attach="fog" args={['#0a1433', 0.022]} />
      <SkyDome />
      <Stars count={quality === 'low' ? 500 : 1100} />
      <Nebula />
      <Reflections intensity={0.45} />

      <hemisphereLight args={['#6f8cff', '#1a1030', 0.5]} />
      <directionalLight position={[6, 7, 5]} intensity={2.4} color="#ffd9a8" />
      <directionalLight position={[-7, 3, -5]} intensity={2.2} color="#2dd4bf" />
      <directionalLight position={[0, -4, 6]} intensity={0.5} color="#5a6cff" />

      <group ref={rig}>
        <Bob position={[0, 0, 0]} amp={0.1} speed={0.7}>
          <Island radius={2.5} seed={4} grass="#35c08a" accent="#2dd4bf">
            <Portal position={[0.1, 0, -0.9]} scale={1.05} groupRef={portalRef} onActivate={onPortalClick} />
            <Tree position={[-1.55, 0, 0.1]} scale={1.15} />
            <Tree position={[-1.05, 0, 0.9]} scale={0.7} />
            <Tree position={[1.75, 0, 0.35]} scale={0.9} color="#2a8f78" />
            <Crystal position={[1.45, 0, 1.0]} scale={0.75} color="#2dd4bf" />
            <Crystal position={[-0.4, 0, -1.55]} scale={0.6} color="#ffb454" />
            <Rock position={[1.2, 0, -0.3]} scale={0.7} />
            <Rock position={[-2.0, 0, -0.8]} scale={0.9} />
            <PipoMesh position={[0.1, 0, 1.55]} scale={1.25} />
          </Island>
          <GlowSprite position={[0.1, 1.9, -0.6]} color="#2dd4bf" scale={5.5} opacity={0.35} />
        </Bob>

        <Bob position={[-2.6, 2.6, -2.8]} amp={0.18} speed={0.9} phase={1}>
          <Island radius={1.1} seed={9} grass="#3a8d86" accent="#ffb454">
            <Monolith position={[0, 0, 0]} scale={0.85} />
          </Island>
        </Bob>
        <Bob position={[4.3, -1.5, -0.6]} amp={0.16} speed={0.8} phase={2}>
          <Island radius={1.0} seed={13} grass="#4b8f6c" accent="#2dd4bf">
            <DataStack position={[0, 0, 0]} />
          </Island>
        </Bob>
        <Bob position={[3.1, 3.0, -3.4]} amp={0.2} speed={1.1} phase={3}>
          <Island radius={0.75} seed={21} grass="#5b8aa8" accent="#2dd4bf">
            <Halo position={[0, 0, 0]} radius={0.4} color="#2dd4bf" />
            <Crystal position={[0, 0, 0]} scale={0.35} color="#ffc14d" pulse={false} />
          </Island>
        </Bob>
        <Debris count={quality === 'low' ? 5 : 10} spread={7} />
        <Dust count={quality === 'low' ? 40 : 100} />
      </group>
      <Effects quality={quality} />
    </>
  )
}
