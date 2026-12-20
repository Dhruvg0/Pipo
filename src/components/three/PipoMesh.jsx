import {useRef,useMemo,useEffect} from 'react'
import {useFrame} from '@react-three/fiber'
import {MathUtils,SphereGeometry,MeshPhysicalMaterial} from 'three'

// Pipo V6: an original squishy creature with two soft ear-lobes, a broad
// gummy silhouette, tiny feet and an expressive face (no antenna or ring).
export default function PipoMesh({position=[0,0,0],scale=1,lookAtPointer=true,color='#98db43',mood='happy',bounce=0,quality='high'}){
 const body=useRef(),hover=useRef(),eyes=useRef(),face=useRef(),earL=useRef(),earR=useRef(),spring=useRef({last:0,age:10})
 const geom=useMemo(()=>{
  const g=new SphereGeometry(1,quality==='low'?28:48,quality==='low'?20:32),a=g.attributes.position
  const power=(v,p)=>Math.sign(v)*Math.pow(Math.abs(v),p)
  for(let i=0;i<a.count;i++){
   const x=a.getX(i),y=a.getY(i),z=a.getZ(i)
   a.setXYZ(i,power(x,.83)*.84,power(y,.90)*.68,power(z,.86)*.68)
  }
  g.computeVertexNormals();return g
 },[quality])
 const material=useMemo(()=>new MeshPhysicalMaterial({color,roughness:.087,metalness:0,clearcoat:1,clearcoatRoughness:.025,envMapIntensity:1.35,transmission:quality==='low'?0:.12,thickness:1.1,ior:1.42,attenuationColor:color,attenuationDistance:2.3}),[color,quality])
 useEffect(()=>()=>{material.dispose()},[material])
 useFrame((state,dt)=>{
  const t=state.clock.elapsedTime,s=spring.current
  if(s.last!==bounce){s.last=bounce;s.age=0}
  s.age+=dt
  const p=Math.exp(-s.age*4)*Math.sin(s.age*14)*.29
  const wave=Math.sin(t*2.4)*.046
  if(hover.current){hover.current.position.y=.76+Math.sin(t*1.9)*.07+Math.abs(p)*.75;hover.current.rotation.z=Math.sin(t*1.3)*.045}
  if(body.current)body.current.scale.set(1+p+wave,1-p*1.2-wave,1+p*.6)
  if(earL.current)earL.current.rotation.z=.32+Math.sin(t*2)*.08-p*.7
  if(earR.current)earR.current.rotation.z=-.44+Math.sin(t*2+.8)*.08+p*.7
  if(face.current&&lookAtPointer){face.current.rotation.y=MathUtils.damp(face.current.rotation.y,state.pointer.x*.14,6,dt);face.current.rotation.x=MathUtils.damp(face.current.rotation.x,-state.pointer.y*.08,6,dt)}
  if(eyes.current){const blink=t%4.7>4.54;eyes.current.scale.y=MathUtils.damp(eyes.current.scale.y,blink?.12:1,24,dt)}
 })
 return <group position={position} scale={scale}>
  <mesh position={[0,.015,0]} rotation={[-Math.PI/2,0,0]} scale={[1.02,.72,1]}><circleGeometry args={[.72,40]}/><meshBasicMaterial color="#171435" transparent opacity={.15} depthWrite={false}/></mesh>
  <group ref={hover} position={[0,.76,0]}>
   <group ref={body}>
    <mesh geometry={geom} material={material}/>
    <mesh ref={earL} position={[-.43,.56,-.04]} scale={[.24,.40,.24]} rotation={[0,0,.32]} material={material}><sphereGeometry args={[1,28,20]}/></mesh>
    <mesh ref={earR} position={[.40,.60,-.04]} scale={[.22,.48,.24]} rotation={[0,0,-.44]} material={material}><sphereGeometry args={[1,28,20]}/></mesh>
    {[-1,1].map(s=><group key={s}>
     <mesh position={[s*.76,-.18,.04]} scale={[.22,.17,.23]} rotation={[0,0,s*.4]} material={material}><sphereGeometry args={[1,24,18]}/></mesh>
     <mesh position={[s*.36,-.55,.22]} scale={[.25,.19,.32]} material={material}><sphereGeometry args={[1,24,18]}/></mesh>
    </group>)}
    <group ref={face}>
     <group ref={eyes} position={[0,.08,0]}>
      {[-1,1].map(s=><group key={s} position={[s*.28,0,.651]} rotation={[0,s*.14,0]}>
        <mesh scale={[.105,.151,.052]}><sphereGeometry args={[1,24,18]}/><meshPhysicalMaterial color="#171c2c" roughness={.11} clearcoat={1}/></mesh>
        <mesh position={[-.025,.052,.048]} scale={[.030,.040,.014]}><sphereGeometry args={[1,14,10]}/><meshBasicMaterial color="#fff"/></mesh>
        <mesh position={[.033,-.045,.045]} scale={[.013,.014,.012]}><sphereGeometry args={[1,10,8]}/><meshBasicMaterial color="#dce9f5"/></mesh>
      </group>)}
     </group>
     {[-1,1].map(s=><mesh key={s} position={[s*.48,-.13,.595]} scale={[.11,.045,.021]} rotation={[0,s*.36,0]}><sphereGeometry args={[1,18,12]}/><meshStandardMaterial color="#ffa8b7" roughness={.4}/></mesh>)}
     {mood==='cheer'?<mesh position={[0,-.19,.69]} scale={[.116,.092,.026]}><sphereGeometry args={[1,20,16]}/><meshStandardMaterial color="#202135"/></mesh>:<mesh position={[0,-.14,.697]} rotation={[0,0,Math.PI]}><torusGeometry args={[.085,.018,10,28,Math.PI]}/><meshStandardMaterial color="#202135"/></mesh>}
    </group>
   </group>
  </group>
 </group>
}
