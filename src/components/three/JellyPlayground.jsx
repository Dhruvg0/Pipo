import {useRef, useMemo} from 'react'
import {useFrame} from '@react-three/fiber'
import {MathUtils, Quaternion, Vector3} from 'three'
import {Reflections} from './Atmosphere'
import PipoMesh from './PipoMesh'
import SceneFrame from './SceneFrame'
import {detectQuality} from './quality'
import {useState} from 'react'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

const formations={
 explorer:{nodes:[[0,-.65,0]],edges:[],color:'#98db43',size:2.65},
 array:{nodes:[[-2.05,0,0],[0,0,0],[2.05,0,0]],edges:[],color:'#48b6f0',size:.96},
 tree:{nodes:[[0,1.65,0],[-1.45,-.47,0],[1.45,-.47,0]],edges:[[0,1],[0,2]],color:'#9b78e7',size:.77},
 graph:{nodes:[[-1.7,.65,0],[1.7,.65,0],[0,-.9,0],[0,1.92,0]],edges:[[0,1],[1,2],[2,0],[0,3],[3,1]],color:'#ef9570',size:.65}
}
const colors=['#98db43','#53bdee','#c39aeb','#ffba83']
function Connector({from,to,visible}){
 const mesh=useRef()
 useFrame((_,dt)=>{
  if(!mesh.current)return
  const a=new Vector3(...from),b=new Vector3(...to)
  a.y+=.6;b.y+=.6
  const delta=b.clone().sub(a),mid=a.clone().add(b).multiplyScalar(.5)
  mesh.current.position.lerp(mid,1-Math.exp(-7*dt))
  mesh.current.quaternion.slerp(new Quaternion().setFromUnitVectors(new Vector3(0,1,0),delta.clone().normalize()),1-Math.exp(-7*dt))
  mesh.current.scale.y=MathUtils.damp(mesh.current.scale.y,visible?delta.length():.001,9,dt)
 })
 return <mesh ref={mesh} scale={[1,.001,1]}><cylinderGeometry args={[.065,.065,1,16]}/><meshPhysicalMaterial color="#83bcb0" roughness={.22} clearcoat={1}/></mesh>
}
function Node({target,visible,scale,color,bounce,quality,idx}){
 const group=useRef()
 const [origin]=useState(target)
 const [initialScale]=useState(visible?scale:.001)
 useFrame((_,dt)=>{
  if(!group.current)return
  const g=group.current
  g.position.lerp(new Vector3(...target),1-Math.exp(-6*dt))
  g.scale.setScalar(MathUtils.damp(g.scale.x,visible?scale:.001,8,dt))
 })
 return <group ref={group} position={origin} scale={initialScale}><PipoMesh color={color} quality={quality} bounce={bounce} lookAtPointer={idx===0}/></group>
}
function Candy({position,color,size,phase,shape='sphere'}){
 const ref=useRef()
 const box=useMemo(()=>new RoundedBoxGeometry(1,1,1,3,.19),[])
 useFrame(({clock})=>{if(ref.current){ref.current.position.y=position[1]+Math.sin(clock.elapsedTime*1.25+phase)*.18;ref.current.rotation.x=clock.elapsedTime*.25+phase;ref.current.rotation.y=clock.elapsedTime*.22}})
 return <mesh ref={ref} position={position} scale={size} geometry={shape==='box'?box:undefined}>
  {shape!=='box'&&<sphereGeometry args={[.5,24,18]}/>}
  <meshPhysicalMaterial color={color} clearcoat={1} roughness={.18} metalness={.02}/>
 </mesh>
}
function Stage({mode,bounce,quality}){
 const f=formations[mode]??formations.explorer
 const allEdges=[[0,1],[0,2],[1,2],[0,3],[3,1]]
 return <>
   <Reflections intensity={.85}/>
   <ambientLight intensity={.85} color="#fffbea"/>
   <directionalLight position={[-4,7,7]} intensity={2.7} color="#fff7df"/>
   <directionalLight position={[5,3,-4]} intensity={1.8} color="#c8f1ff"/>
   <directionalLight position={[1,-2,5]} intensity={.65} color="#d1fff1"/>
   <group position={[0,-.72,0]}>
     {allEdges.map(([a,b])=><Connector key={a+'-'+b} from={f.nodes[a]??[0,0,0]} to={f.nodes[b]??[0,0,0]} visible={f.edges.some(e=>e[0]===a&&e[1]===b)}/>)}
     {Array.from({length:4},(_,i)=><Node key={i} target={f.nodes[i]??[0,0,0]} visible={i<f.nodes.length} scale={f.size} color={i===0?f.color:colors[i]} bounce={bounce} quality={quality} idx={i}/>)}
     <Candy position={[-2.8,2.25,-.4]} color="#ffb984" size={.5} phase={1} shape="box"/>
     <Candy position={[2.7,-.55,-.3]} color="#8cdaf3" size={.46} phase={3}/>
     <Candy position={[2.7,2.15,-1]} color="#c3a1ff" size={.35} phase={2} shape="box"/>
     <Candy position={[-2.55,-.55,-.5]} color="#f8d06e" size={.47} phase={4}/>
     <mesh position={[0,-.4,-.3]} rotation={[-Math.PI/2,0,0]} scale={[2.55,1.38,1]}><circleGeometry args={[1,64]}/><meshBasicMaterial color="#488a76" transparent opacity={.085} depthWrite={false}/></mesh>
   </group>
 </>
}
export default function JellyPlayground({mode,bounce}){
 const [quality]=useState(detectQuality)
 return <SceneFrame className="absolute inset-0" camera={{position:[0,.9,9.8],fov:42}} quality={quality} label={`Animated Pipo ${mode} formation`}><Stage mode={mode} bounce={bounce} quality={quality}/></SceneFrame>
}
