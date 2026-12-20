import {Link,Navigate,useLocation} from 'react-router-dom'
import {Flame,Zap,BookOpen,ArrowUpRight,ArrowRight,Swords,Gamepad2,Map,Trophy,Check,Lock} from 'lucide-react'
import {useAuth} from '../context/useAuth'
import {useProgress} from '../context/useProgress'
import {modules,totals} from '../data/curriculum'
import {getLessons} from '../data/lessons'
import Companion from '../components/ui/Companion'
import {rankFor} from '../lib/ranks'

export default function Dashboard(){
 const {user}=useAuth(),p=useProgress(),{hash}=useLocation()
 if(hash==='#worlds')return <Navigate to="/worlds" replace/>
 if(hash==='#trophies')return <Navigate to="/trophies" replace/>
 if(p.loading)return <div role="status" className="player-loading">Loading your progress…</div>
 let next=null
 for(const m of modules){
  if(!p.isWorldUnlocked(m.id))continue
  const lesson=getLessons(m.id)?.find(l=>!p.isLessonDone(m.id,l.id))
  if(lesson){next={world:m,lesson};break}
 }
 const {rank,next:nextRank,progress}=rankFor(p.xp)
 const current=next?.world||modules.at(-1)
 const upcoming=modules.slice(Math.max(0,current.id-1),Math.max(0,current.id-1)+4)
 const href=next?`/learn/${current.id}/${next.lesson.id}`:'/worlds'
 const done=p.worldLessonsDone(current.id)
 const pct=Math.round(done/current.lessons*100)
 const stats=[{label:'Total XP',value:p.xp,icon:Zap,tone:'xp'},{label:'Day streak',value:p.streak,icon:Flame,tone:'streak'},{label:'Lessons',value:`${p.lessonsDone}/${totals.lessons}`,icon:BookOpen,tone:'lessons'}]
 return <div className="mission-page">
  <header className="mission-heading"><div><p>{p.exercisesDone?'Welcome back':'Your adventure begins'}</p><h1>{user.username || 'Player'}<span className="mission-dot">.</span></h1></div><Link to="/worlds" className="mission-link">Explore world atlas <ArrowUpRight size={20}/></Link></header>
  {p.syncError&&<p role="alert" className="mission-sync">Your saved progress could not be loaded. Please refresh to try again.</p>}
  <div className="mission-grid">
   <section className="mission-quest" style={{'--quest-tint':current.grass}}>
    <div className="mission-quest-orbit"/>
    <div className="mission-quest-content"><span className="quest-status"><span/> {next?'Current quest':'Campaign complete'}</span><p className="quest-world">World {String(current.id).padStart(2,'0')} · {current.level}</p><h2>{current.world}</h2><p className="quest-lesson">{next?.lesson.title||'Review any world and keep practicing.'}</p>
     <div className="quest-progress"><div><span>World progress</span><strong>{done}/{current.lessons} lessons</strong></div><div className="quest-bar" role="progressbar" aria-label="World progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}><div style={{width:pct+'%'}}/></div></div>
     <Link className="mission-primary" to={href}>{p.exercisesDone?'Resume quest':next?'Start learning':'Review worlds'} <ArrowRight size={20}/></Link>
    </div>
    <div className="quest-companion"><Companion mood={p.exercisesDone?'cheer':'happy'}/></div>
   </section>
   <aside className="mission-profile">
    <div className="profile-rank"><span className="profile-rank-badge" style={{'--rank-color':rank.color}}><Trophy size={27}/></span><div><p>Your rank</p><h2>{rank.name}</h2></div></div>
    <div className="profile-rank-progress"><div><span>{p.xp} XP</span><span>{nextRank?nextRank.xp-p.xp+' XP to '+nextRank.name:'Max rank'}</span></div><div className="profile-progress-track"><div style={{width:progress*100+'%'}}/></div></div>
    <div className="mission-stats">{stats.map(({label,value,icon:Icon,tone})=><div className="mission-stat" key={label}><span className={'mission-stat-icon '+tone}><Icon size={21}/></span><span>{label}</span><strong>{value}</strong></div>)}</div>
    <Link to="/trophies" className="mission-link">View trophies <ArrowUpRight size={17}/></Link>
   </aside>
  </div>
  <section className="mission-route"><div className="mission-section-head"><h2>Campaign route</h2><Link to="/worlds">Full atlas <ArrowRight size={17}/></Link></div><div className="route-track">
   {upcoming.map(m=>{const unlocked=p.isWorldUnlocked(m.id),complete=p.worldLessonsDone(m.id)===m.lessons;return <Link key={m.id} className={'route-node '+(m.id===current.id?'route-current':'')} to={unlocked?`/learn/${m.id}`:'/worlds'} style={{'--node-tint':m.grass}}><span className="route-icon">{complete?<Check/>:unlocked?<Map/>:<Lock/>}</span><span className="route-name">{m.world}<small>{complete?'Complete':unlocked?'Available':'Locked'}</small></span></Link>})}
  </div></section>
  <section className="mission-extra"><Link to="/play" className="mission-mode trail-mode"><span className="mode-icon"><Gamepad2 size={30}/></span><div><h2>Jelly Trail</h2><p>Guide Pipo with Python commands.</p></div><ArrowUpRight size={22}/></Link><Link to="/arena" className="mission-mode arena-mode"><span className="mode-icon"><Swords size={30}/></span><div><h2>Battle Arena</h2><p>Practice real interview patterns.</p></div><ArrowUpRight size={22}/></Link><Link to="/patterns" className="mission-mode notebook-mode"><span className="mode-icon"><BookOpen size={30}/></span><div><h2>Pattern notebook</h2><p>Review clues, templates, and your saved notes.</p></div><ArrowUpRight size={22}/></Link></section>
 </div>
}
