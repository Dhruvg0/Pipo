import {useState} from 'react'
import SceneFrame from './SceneFrame'
import {Reflections} from './Atmosphere'
import PipoMesh from './PipoMesh'
import {detectQuality} from './quality'
export default function CompanionCanvas({bounce=0,mood='happy'}){
 const [quality]=useState(detectQuality)
 return <SceneFrame className="companion-canvas" camera={{position:[0,.65,5],fov:42}} quality={quality} label="Animated Pipo companion">
  <ambientLight intensity={.95}/><directionalLight position={[-3,5,5]} intensity={2.4} color="#fff7de"/><directionalLight position={[4,2,-4]} intensity={2} color="#d8ceff"/><Reflections intensity={.9}/>
  <group position={[0,-1,0]}><PipoMesh quality={quality} scale={1.45} bounce={bounce} mood={mood}/></group>
 </SceneFrame>
}
