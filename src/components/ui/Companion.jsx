import {lazy,useState} from 'react'
import {useReducedMotion} from 'framer-motion'
import Mascot from './Mascot'
import Safe3D from '../three/Safe3D'
import {Sparkles} from 'lucide-react'
const Canvas=lazy(()=>import('../three/CompanionCanvas'))
export default function Companion({mood='happy',interactive=true}){
 const [bounce,setBounce]=useState(0),reduced=useReducedMotion()
 const fallback=<Mascot className="companion-fallback" mood={bounce%2?'cheer':mood}/>
 return <div className="companion-stage">
  {reduced?fallback:<Safe3D fallback={fallback} loading={fallback}><Canvas bounce={bounce} mood={bounce%2?'cheer':mood}/></Safe3D>}
  {interactive&&<button type="button" className="companion-poke" onClick={()=>setBounce(x=>x+1)} aria-label="Play with Pipo"><Sparkles size={16}/></button>}
 </div>
}
