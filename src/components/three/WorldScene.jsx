import { useEffect, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { MathUtils, CatmullRomCurve3, Vector3 } from 'three'
import Island from './JellyIsland'
import { Decor } from './props'
import { Reflections } from './Atmosphere'
import { modules } from '../../data/curriculum'

// Two layouts: a winding trail on wide screens, a snake on narrow ones.
const WIDE = { pos: [[-7, 0, 0.5], [-4.2, 0.7, -1.2], [-1.4, 0, 0.6], [1.4, 0.8, -1.2], [4.2, 0.1, 0.5], [7, 0.9, -1]], span: [16.8, 5.6] }
const TALL = { pos: [[-3.3, 1.8, 0], [0, 1.9, -.9], [3.3, 1.8, 0], [3.3, -2.0, .3], [0, -1.9, -.5], [-3.3, -2.0, .3]], span: [11.3, 10.6] }
const ACCENTS = { home: '#2dd4bf', loop: '#2dd4bf', func: '#ff8a3d', data: '#ffc14d', files: '#ff5a4d', castle: '#8b9bff' }

function PathDots({points}) {
  const curve=new CatmullRomCurve3(points.map(([x,y,z])=>new Vector3(x,y-.17,z)))
  if(points.length<2)return null
  return <mesh><tubeGeometry args={[curve,100,.035,8,false]}/><meshBasicMaterial color="#a8b0fc" transparent opacity={.7}/></mesh>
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
    const target = selected ? 1.14 : hover ? 1.07 : 1
    g.scale.setScalar(MathUtils.damp(g.scale.x, target, 8, dt))
    g.position.y = position[1] + Math.sin(clock.elapsedTime * 0.9 + mod.id) * 0.1 + (selected ? 0.25 : 0)
    if (ring.current) ring.current.rotation.z += dt * 0.5
  })

  
  const accent = ACCENTS[mod.kind] ?? mod.grass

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
      <Island radius={1.3} grass={mod.grass} accent={accent} dim={locked}>
        <Decor kind={mod.kind} dim={locked} />
      </Island>
      {selected && (
        <>
          <mesh ref={ring} position={[0, -0.05, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.85, 0.035, 8, 64]} />
            <meshStandardMaterial color="#d7ff65" emissive="#d7ff65" emissiveIntensity={0.3} />
          </mesh>
          <mesh position={[0,2.5,.1]} rotation={[.1,.3,.3]}><octahedronGeometry args={[.16,0]}/><meshStandardMaterial color="#d7ff65" emissive="#d7ff65" emissiveIntensity={.6}/></mesh>
        </>
      )}
    </group>
  )
}

export default function WorldScene({ selectedId, onSelect, unlockedCount, visibleModules = modules.slice(0,6) }) {
  const rig = useRef()
  const viewport = useThree((s) => s.viewport)
  const size = useThree((s) => s.size)
  const tall = size.width / size.height < 2.20
  const base = tall ? TALL : WIDE
  const layout = visibleModules.length < 6 ? { ...base, pos: Array.from({length:visibleModules.length},(_,i)=>[(i-(visibleModules.length-1)/2)*3.3, .25*(i%2), 0]),span:[Math.max(10,visibleModules.length*3.8),6.8]} : base
  const scale = .94*Math.min(1.45, viewport.width / layout.span[0], viewport.height / layout.span[1])

  useFrame((state, dt) => {
    if (!rig.current) return
    rig.current.rotation.y = MathUtils.damp(rig.current.rotation.y, state.pointer.x * 0.12, 3, dt)
    rig.current.rotation.x = MathUtils.damp(rig.current.rotation.x, 0.12 - state.pointer.y * 0.05, 3, dt)
  })

  return (
    <>
      <Reflections intensity={.8}/>
      <ambientLight intensity={.95} color="#fff7e8"/>
      <directionalLight position={[5,8,6]} intensity={2.3} color="#fff7dc"/>
      <directionalLight position={[-6,2,-4]} intensity={1.7} color="#e0e5ff"/>
      <group ref={rig} scale={scale}>
        <PathDots points={layout.pos.slice(0,visibleModules.length)} />
        {visibleModules.map((mod, i) => (
          <ModuleIsland key={mod.id} mod={mod} position={layout.pos[i]} selected={selectedId === mod.id} locked={mod.id > unlockedCount} onSelect={onSelect} />
        ))}
      </group>
    </>
  )
}
