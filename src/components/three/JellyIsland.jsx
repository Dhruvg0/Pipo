import {useMemo} from 'react'
import {SphereGeometry,Color} from 'three'
// A terraced floating world: solid terrain platform, luminous crystal core.
export default function JellyIsland({radius=1.3,grass='#75dfbc',accent='#2ccba5',dim=false,children}){
 const geom=useMemo(()=>{
  const g=new SphereGeometry(1,48,28),a=g.attributes.position
  for(let i=0;i<a.count;i++){
   const x=a.getX(i),y=a.getY(i),z=a.getZ(i),r=1+.08*Math.cos(6*Math.atan2(z,x))+.035*Math.sin(3*Math.atan2(z,x))
   a.setXYZ(i,x*r,y>0?y*.16:y*.79,z*r)
  }
  g.computeVertexNormals();return g
 },[])
 const land=dim?new Color(grass).lerp(new Color('#777b9c'),.68):grass,core=dim?new Color(accent).lerp(new Color('#555775'),.75):accent
 return <group>
  <mesh geometry={geom} scale={radius}><meshPhysicalMaterial color={core} roughness={.15} clearcoat={1} clearcoatRoughness={.07} metalness={.02}/></mesh>
  <mesh position={[0,.025,0]} scale={[radius*.99,radius*.20,radius*.99]}><sphereGeometry args={[1,40,20]}/><meshPhysicalMaterial color={land} roughness={.17} clearcoat={1} clearcoatRoughness={.08}/></mesh>
  <mesh position={[0,-radius*.63,0]} rotation={[0,.35,.08]} scale={[.34,.58,.34]}><octahedronGeometry args={[1,0]}/><meshPhysicalMaterial color={land} emissive={core} emissiveIntensity={dim?.04:.25} metalness={.22} roughness={.12} clearcoat={1}/></mesh>
  <group position={[0,radius*.17,0]}>{children}</group>
 </group>
}
