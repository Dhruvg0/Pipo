import {useRef,useState,useMemo} from 'react'
import {useFrame} from '@react-three/fiber'
import {MathUtils,Shape} from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import SceneFrame from './SceneFrame'
import {Reflections} from './Atmosphere'
import PipoMesh from './PipoMesh'
import {detectQuality} from './quality'

function BoardScene({level,pipo,status,bump,quality}){
 const player=useRef(),goal=useRef(),last=useRef(0)
 const {w,h,rocks}=level
 const coords=(x,y)=>[x-(w-1)/2,0,y-(h-1)/2]
 const baseGeo=useMemo(()=>new RoundedBoxGeometry(w+.22,.30,h+.22,4,.16),[w,h])
 const tileGeo=useMemo(()=>new RoundedBoxGeometry(.94,.36,.94,3,.12),[])
 const starShape=useMemo(()=>{const shape=new Shape();for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,r=i%2===0?.36:.16;const x=Math.cos(a)*r,y=Math.sin(a)*r;if(i===0)shape.moveTo(x,y);else shape.lineTo(x,y)}shape.closePath();return shape},[])
 const rockGeo=useMemo(()=>new RoundedBoxGeometry(.64,.76,.64,3,.20),[])
 useFrame(({clock,camera},dt)=>{
   camera.lookAt(0,0,0)
   if(player.current){let [x,,z]=coords(pipo.x,pipo.y)
    player.current.position.x=MathUtils.damp(player.current.position.x,x,11,dt)
    player.current.position.z=MathUtils.damp(player.current.position.z,z,11,dt)
    player.current.position.y=.35+(status==='won'?Math.abs(Math.sin(clock.elapsedTime*7))*.3:0)
    const dir=-pipo.dir*Math.PI/2+Math.PI/2
    player.current.rotation.y=MathUtils.damp(player.current.rotation.y,dir,9,dt)
   }
   if(goal.current){goal.current.rotation.y+=dt*.9;goal.current.position.y=.72+Math.sin(clock.elapsedTime*2.4)*.12}
   if(bump)last.current+=dt
 })
 const [gx,,gz]=coords(level.goal.x,level.goal.y)
 return <>
   <Reflections intensity={.72}/><ambientLight intensity={1.1}/><directionalLight color="#fff5db" position={[3,8,4]} intensity={2.1}/><directionalLight color="#c6d9ff" position={[-5,4,-2]} intensity={1.4}/>
   <group>
    <mesh position={[0,-.25,0]} geometry={baseGeo}><meshPhysicalMaterial color="#9c76ed" roughness={.19} clearcoat={1} clearcoatRoughness={.06}/></mesh>
    {Array.from({length:w*h},(_,i)=>{
     const x=i%w,y=Math.floor(i/w),[px,,pz]=coords(x,y),isGoal=x===level.goal.x&&y===level.goal.y
     return <mesh key={i} geometry={tileGeo} position={[px,0,pz]}><meshPhysicalMaterial color={isGoal?'#ffe27e':(x+y)%2?'#bba1fa':'#e5d0ff'} roughness={.16} clearcoat={1} clearcoatRoughness={.07} metalness={0}/></mesh>
    })}
    {rocks.map(({x,y})=>{const [px,,pz]=coords(x,y);return <mesh key={x+'-'+y} geometry={rockGeo} position={[px,.56,pz]} rotation={[0,(x+y)*.3,0]}><meshPhysicalMaterial color="#eea3d2" roughness={.14} clearcoat={1}/></mesh>})}
    <group position={[gx,0,gz]}><mesh ref={goal} position={[0,.7,0]} rotation={[.25,0,.2]}><extrudeGeometry args={[starShape,{depth:.1,bevelEnabled:true,bevelThickness:.035,bevelSize:.035,bevelSegments:2,steps:1}]}/><meshPhysicalMaterial color="#ffbb39" clearcoat={1} roughness={.14} metalness={.18}/></mesh></group>
    <group ref={player} position={coords(pipo.x,pipo.y)}><PipoMesh scale={.49} quality={quality} lookAtPointer={false} bounce={bump?1:0} mood={status==='won'?'cheer':'happy'}/></group>
   </group>
 </>
}
export default function JellyBoard(props){
 const [quality]=useState(detectQuality)
 const extent=Math.max(props.level.w,props.level.h)
 return <SceneFrame className="jelly-board-canvas" camera={{position:[extent*.95,extent*1.1,extent*1.15],fov:37}} quality={quality} label={`3D grid, Pipo at column ${props.pipo.x+1}, row ${props.pipo.y+1}, goal at ${props.level.goal.x+1}, ${props.level.goal.y+1}`}><BoardScene {...props} quality={quality}/></SceneFrame>
}
