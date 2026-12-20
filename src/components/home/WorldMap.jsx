import {useState} from 'react'
import {BookOpen,Lock,Zap,ArrowLeft,ArrowRight,Check,Terminal,Repeat2,Braces,Database,Bug,Box,Timer,Hash,ArrowLeftRight,ArrowDownUp,Layers,Link2,GitBranch,ListOrdered,Target,Puzzle,Network,Waypoints,Binary,Grid3X3,Calculator} from 'lucide-react'
import {modules,totals} from '../../data/curriculum'
import {useAuth} from '../../context/useAuth'
import {useProgress} from '../../context/useProgress'
import Button from '../ui/Button'
const realms=[
 {name:'Python District',color:'#c8ed8e',short:'Foundations'},
 {name:'Algorithm District',color:'#9fdecf',short:'Core patterns'},
 {name:'Logic District',color:'#f7cb98',short:'Advanced DSA'},
 {name:'Mastery District',color:'#c9b8ed',short:'Expert topics'}
]
const icons=[Terminal,Repeat2,Braces,Database,Bug,Box,Timer,Hash,ArrowLeftRight,ArrowDownUp,Layers,Link2,GitBranch,ListOrdered,Target,Puzzle,Network,Waypoints,Calculator,Binary,Grid3X3]
export default function WorldMap({unlockedCount=modules.length,showHeading=true}){
 const {user}=useAuth(),p=useProgress()
 const [selectedId,setSelectedId]=useState(()=>showHeading?1:Math.max(1,unlockedCount))
 const mod=modules.find(m=>m.id===selectedId)||modules[0]
 const locked=mod.id>unlockedCount
 const sector=Math.floor((mod.id-1)/6),visible=modules.slice(sector*6,sector*6+6),realm=realms[sector]
 const completed=user?p.worldLessonsDone(mod.id):0
 const change=n=>setSelectedId(n*6+1)
 const SelectedIcon=icons[mod.id-1]||Terminal
 return <section id="worlds" className="circuit-section" style={{'--realm':realm.color}}>
  <div className="circuit-wrap">
   {showHeading&&<div className="circuit-intro"><h2>Your learning circuit.</h2><p>Travel through 21 interactive worlds, from your first Python program to advanced algorithms.</p></div>}
   <nav className="circuit-districts" aria-label="Choose learning district">
    {realms.map((r,i)=><button type="button" key={r.name} aria-pressed={sector===i} onClick={()=>change(i)} style={{'--district':r.color}}><span className="district-light"/><span><strong>{r.name}</strong><small>{r.short}</small></span></button>)}
   </nav>
   <div className="circuit-layout">
    <div className="circuit-board">
     <div className="circuit-board-top"><div><span className="circuit-label">District {sector+1} of {realms.length}</span><h3>{realm.name}</h3></div><div className="circuit-arrows"><button type="button" aria-label="Previous district" disabled={sector===0} onClick={()=>change(sector-1)}><ArrowLeft size={19}/></button><button type="button" aria-label="Next district" disabled={sector===realms.length-1} onClick={()=>change(sector+1)}><ArrowRight size={19}/></button></div></div>
     <div className={'circuit-path '+(visible.length<=3?'single-row':'')} role="group" aria-label="Choose a world">
      {visible.map((m,i)=>{
       const isLocked=m.id>unlockedCount,active=m.id===selectedId,complete=user&&p.worldLessonsDone(m.id)===m.lessons
       const Icon=icons[m.id-1]||Terminal
       return <button type="button" key={m.id} aria-pressed={active} aria-label={`World ${m.id}: ${m.world}${isLocked?' (locked)':''}`} onClick={()=>setSelectedId(m.id)} className={`circuit-node circuit-node-${i} ${active?'active':''} ${isLocked?'locked':''} ${complete?'cleared':''}`} style={{'--node-color':m.grass}}>
        <span className="circuit-node-top"><span>{String(m.id).padStart(2,'0')}</span>{isLocked?<Lock size={14}/>:complete?<Check size={14}/>:<span className="node-power"/>}</span>
        <span className="circuit-chip"><Icon size={34} strokeWidth={1.8}/></span>
        <strong>{m.world}</strong><small>{m.level}</small>
       </button>
      })}
     </div>
     <div className="circuit-board-foot"><span><i/> Available</span><span><Check size={14}/> Cleared</span><span><Lock size={14}/> Locked</span></div>
    </div>
    <aside className="circuit-detail" aria-live="polite">
     <div className="circuit-detail-header"><span className="circuit-detail-icon" style={{'--node-color':mod.grass}}><SelectedIcon size={30}/></span><span className={'circuit-status '+(locked?'locked':'')}>{locked?<Lock size={13}/>:<span/>}{locked?'Locked':user&&completed===mod.lessons?'Complete':'Available'}</span></div>
     <p className="circuit-label">WORLD {String(mod.id).padStart(2,'0')}</p><h3>{mod.world}</h3><h4>{mod.title}</h4><p className="circuit-summary">{mod.summary}</p>
     <div className="circuit-topics" aria-label="Topics covered">{mod.topics.map(t=><span key={t}>{t}</span>)}</div>
     <div className="circuit-counts"><div><BookOpen size={19}/><strong>{mod.lessons}</strong><small>Lessons</small></div><div><Zap size={19}/><strong>{mod.exercises}</strong><small>Challenges</small></div></div>
     {user&&<div className="atlas-world-progress"><span>{completed}/{mod.lessons} lessons complete</span><div><i style={{width:completed/mod.lessons*100+'%'}}/></div></div>}
     <div className="circuit-action">{locked?<Button variant="cream" disabled className="w-full"><Lock size={16}/> Finish world {mod.id-1}</Button>:<Button to={user?`/learn/${mod.id}`:'/signup'} className="w-full">{user?'Enter this world':'Start this world'} <ArrowRight size={19}/></Button>}</div>
    </aside>
   </div>
   {showHeading&&<p className="circuit-total">{totals.lessons} guided lessons · {totals.exercises} campaign challenges</p>}
  </div>
 </section>
}
