import {useRef} from 'react'
import {useFrame} from '@react-three/fiber'
import {MathUtils} from 'three'
// Lightweight procedural scenery: unique silhouettes, animated machinery and crystals.
export default function Biomes({kind,dim=false}){
 const spin=useRef(),hover=useRef()
 const color=dim?'#64748b':({orbit:'#79f7ff',peaks:'#c1e8ff',grove:'#80ffb5',forge:'#ffcd71',cavern:'#ba9aff'}[kind]||'#43e1bd')
 useFrame(({clock},dt)=>{
   if(spin.current)spin.current.rotation.y+=dt*.6
   if(hover.current)hover.current.position.y=1.05+Math.sin(clock.elapsedTime*1.8)*.15
 })
 if(kind==='peaks')return <group>
   {[-.7,0,.65].map((x,i)=><mesh key={i} position={[x,.65+i*.13,-.15]}><coneGeometry args={[.52,1.3+i*.26,5]}/><meshStandardMaterial color={dim?'#536078':'#657ea3'} flatShading roughness={.8}/></mesh>)}
   <mesh ref={hover}><octahedronGeometry args={[.22]}/><meshStandardMaterial color={color} emissive={color} emissiveIntensity={dim?.15:1.7}/></mesh>
 </group>
 if(kind==='grove')return <group>
   {[[-.65,0,.2],[.6,0,.3],[0,0,-.55]].map((p,i)=><group position={p} key={i}><mesh position={[0,.45,0]}><cylinderGeometry args={[.07,.13,.9,7]}/><meshStandardMaterial color="#624634"/></mesh><mesh position={[0,.95,0]}><icosahedronGeometry args={[.45,0]}/><meshStandardMaterial color={dim?'#405c55':'#31a67b'} flatShading/></mesh></group>)}
   <group ref={hover}><mesh ref={spin}><octahedronGeometry args={[.24]}/><meshStandardMaterial color={color} emissive={color} emissiveIntensity={dim?.1:2}/></mesh></group>
 </group>
 if(kind==='cavern')return <group>
   {[-.65,-.25,.2,.65].map((x,i)=><mesh key={i} position={[x,.48+(i%2)*.2,-.15]} rotation={[0,i,.1*(i-2)]}><octahedronGeometry args={[.52+(i%2)*.2]}/><meshStandardMaterial color={color} emissive={color} emissiveIntensity={dim?.07:.7} metalness={.4} roughness={.2}/></mesh>)}
   <mesh position={[0,.17,.6]}><torusGeometry args={[.33,.1,8,24]}/><meshStandardMaterial color="#45576b"/></mesh>
 </group>
 if(kind==='forge')return <group>
   <mesh position={[0,.23,0]}><cylinderGeometry args={[.65,.85,.46,6]}/><meshStandardMaterial color="#48516a" metalness={.8} roughness={.3}/></mesh>
   <group ref={hover}><group ref={spin}>{[0,1,2,3,4,5,6,7].map(i=><mesh key={i} position={[Math.cos(i*Math.PI/4)*.48,0,Math.sin(i*Math.PI/4)*.48]} rotation={[0, -i*Math.PI/4,0]}><boxGeometry args={[.24,.3,.15]}/><meshStandardMaterial color={color} metalness={.6} roughness={.25}/></mesh>)}<mesh><torusGeometry args={[.42,.15,10,28]}/><meshStandardMaterial color={color} emissive={color} emissiveIntensity={dim?.1:.6}/></mesh></group></group>
 </group>
 return <group>
   <mesh position={[0,.23,0]}><cylinderGeometry args={[.63,.8,.46,12]}/><meshStandardMaterial color="#485c76" metalness={.55} roughness={.4}/></mesh>
   <group ref={hover}><mesh><icosahedronGeometry args={[.38,1]}/><meshStandardMaterial color="#365f91" emissive={color} emissiveIntensity={dim?.1:.4} metalness={.4} roughness={.3}/></mesh><group ref={spin}>{[0,1,2].map(i=><mesh key={i} rotation={[MathUtils.degToRad(55+i*40),i,0]}><torusGeometry args={[.65,.024,8,40]}/><meshStandardMaterial color={color} emissive={color} emissiveIntensity={dim?.1:1.6}/></mesh>)}</group></group>
 </group>
}
