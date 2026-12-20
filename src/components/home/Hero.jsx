import {lazy,useState} from 'react'
import {ArrowUpRight,Play,Layers,Network,GitBranch,Sparkles} from 'lucide-react'
import {motion,useReducedMotion} from 'framer-motion'
import {Link} from 'react-router-dom'
import {totals} from '../../data/curriculum'
import {extraQuestions} from '../../data/arenaExtra'
import Mascot from '../ui/Mascot'
import Safe3D from '../three/Safe3D'
const JellyPlayground=lazy(()=>import('../three/JellyPlayground'))
const modes=[
 {id:'graph',name:'Graph',icon:Network,description:'4 vertices · 5 edges'},
 {id:'tree',name:'Tree',icon:GitBranch,description:'1 root · 2 children'},
 {id:'array',name:'Array',icon:Layers,description:'3 values in indexed order'},
 {id:'explorer',name:'Pipo',icon:Sparkles,description:'Your coding companion'}
]
function FormationFallback({mode,bounce}){
 const count=mode==='explorer'?1:mode==='graph'?4:3
 return <div className={`compact-formation formation-${mode}`} role="img" aria-label={`${mode} formation`}>
  {(mode==='graph'||mode==='tree')&&<div className="formation-edges" aria-hidden="true">{Array.from({length:mode==='graph'?5:2},(_,i)=><i key={i}/>)}</div>}
  {Array.from({length:count},(_,i)=><div key={i} className={'formation-node node-'+i}><Mascot mood={bounce%2?'cheer':'happy'}/></div>)}
 </div>
}
export default function Hero(){
 const [mode,setMode]=useState(modes[0])
 const [bounce,setBounce]=useState(0)
 const reduced=useReducedMotion()
 return <section className="compact-home" aria-labelledby="hero-title">
  <div className="compact-layout">
   <motion.div className="compact-copy" initial={reduced?false:{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.5}}>
    <p className="compact-eyebrow"><span/> The Python &amp; DSA playground</p>
    <h1 id="hero-title">Think. <br/>Code. <br/><em>Grow.</em></h1>
    <p className="compact-description">Master data structures and algorithms, solve real Python challenges, and level up with Pipo.</p>
    <div className="compact-actions"><Link to="/signup" className="compact-primary">Start learning <ArrowUpRight size={20}/></Link><Link to="/#play" className="compact-secondary"><Play size={16} fill="currentColor"/> Play demo</Link></div>
    <div className="compact-stats"><div><strong>{totals.modules}</strong><span>Worlds</span></div><div><strong>{totals.lessons}</strong><span>Lessons</span></div><div><strong>{totals.exercises+extraQuestions.length}</strong><span>Challenges</span></div></div>
   </motion.div>
   <div className="compact-stage" data-mode={mode.id}>
    <div className="compact-stage-top"><div><span>Interactive playground</span><h2>{mode.name}</h2><p>{mode.description}</p></div><button type="button" className="compact-bounce" onClick={()=>setBounce(x=>x+1)} aria-label="Make Pipo bounce"><Sparkles size={19}/> Bounce</button></div>
    <div className="compact-stage-art">
      <span className="compact-grid" aria-hidden="true"/><span className="compact-orbit" aria-hidden="true"/>
      {reduced?<FormationFallback mode={mode.id} bounce={bounce}/>:<Safe3D fallback={<FormationFallback mode={mode.id} bounce={bounce}/>} loading={<FormationFallback mode={mode.id} bounce={bounce}/>}><JellyPlayground mode={mode.id} bounce={bounce}/></Safe3D>}
    </div>
    <div className="compact-tabs" role="group" aria-label="Choose Pipo formation">
      {modes.map(({id,name,icon:Icon,description})=><button key={id} type="button" title={description} aria-pressed={mode.id===id} onClick={()=>{setMode({id,name,icon:Icon,description});setBounce(x=>x+1)}}><Icon size={18}/><span>{name}</span></button>)}
    </div>
   </div>
  </div>
 </section>
}
