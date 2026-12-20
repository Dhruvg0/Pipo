import {useState} from 'react'
import {Link,useSearchParams} from 'react-router-dom'
import {ArrowRight, BookOpen, Bookmark, Check, ChevronRight, Code2, Lightbulb, Search, Sparkles, Swords, Target} from 'lucide-react'
import {patterns} from '../data/patterns'
import {interviewBank} from '../data/interviews'
import {modules} from '../data/curriculum'
import {useAuth} from '../context/useAuth'
import Mascot from '../components/ui/Mascot'
import CodeBlock from '../components/learn/CodeBlock'
const groups=['All','Foundations','Core','Structures','Optimization','Graphs','Advanced']
const read=(key)=>{try{return JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{return {}}}
export default function Patterns(){
 const {user}=useAuth()
 return <PatternView key={user?.id||'guest'} user={user} storageKey={'pipo-notebook-'+(user?.id||'guest')}/>
}
function PatternView({storageKey,user}){
 const [params,setParams]=useSearchParams()
 const [query,setQuery]=useState('')
 const [group,setGroup]=useState('All')
 const [savedOnly,setSavedOnly]=useState(false)
 const [data,setData]=useState(()=>read(storageKey))
 const [arenaHistory]=useState(()=>read('pipo-arena-'+(user?.id||'guest')))
 const [copyStatus,setCopyStatus]=useState('')
 const world=params.get('world')
 const visible=patterns.filter(p=>(group==='All'||p.group===group)&&(!world||p.world===Number(world))&&(!savedOnly||data[p.id]?.saved)&&[p.name,p.summary,p.signals,p.group].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
 const selected=visible.find(p=>p.id===params.get('pattern'))||visible[0]
 const questions=selected?interviewBank.filter(e=>e.pattern===selected.id):[]
 const worked=questions.find(e=>e.id.startsWith('arena-'))||questions[0]
 const chapter=selected&&modules.find(m=>m.id===selected.world)
 const update=(id,patch)=>{
   setData(old=>{
     const next={...old,[id]:{...old[id],...patch}}
     try{localStorage.setItem(storageKey,JSON.stringify(next))}catch{/* keep session */}
     return next
   })
 }
 function select(id){const next=new URLSearchParams(params);next.set('pattern',id);setParams(next,{replace:true});setCopyStatus('');if(window.matchMedia('(max-width:600px)').matches) requestAnimationFrame(()=>document.getElementById('pattern-detail')?.scrollIntoView({block:'start',behavior:'auto'}))}
 async function copy(){try{await navigator.clipboard.writeText(worked.solution);setCopyStatus('Copied')}catch{setCopyStatus('Copy unavailable. Select the code manually.')}}
 return <div className="notes-page">
   <header className="notes-hero">
    <div><span className="notes-kicker"><BookOpen size={18}/> Pipo’s notebook</span><h1>Patterns that stick.</h1><p>Recognize the clues, learn the invariant, and practice until it becomes second nature.</p><div className="notes-hero-stats"><span><strong>{patterns.length}</strong> study cards</span><span><strong>{interviewBank.length}</strong> Python challenges</span><span><strong>{patterns.filter(p=>data[p.id]?.saved).length}</strong> saved</span></div></div>
    <div className="notes-orb" aria-hidden="true"><i/><i/><Mascot mood="cheer" className="notes-mascot"/></div>
   </header>
   <div className="notes-toolbar">
    <label className="notes-search"><Search size={20}/><input aria-label="Search notes" placeholder="Search notes, patterns, or clues…" value={query} onChange={e=>setQuery(e.target.value)}/></label>
    <button type="button" className={'notes-filter '+(savedOnly?'notes-filter-active':'')} onClick={()=>setSavedOnly(s=>!s)} aria-pressed={savedOnly}><Bookmark size={18} fill={savedOnly?'currentColor':'none'}/> Saved</button>
    {world&&<button className="notes-filter" onClick={()=>{const next=new URLSearchParams(params);next.delete('world');setParams(next)}}>Clear world filter ×</button>}
   </div>
   <nav className="notes-groups" aria-label="Pattern categories">{groups.map(g=><button key={g} aria-pressed={group===g} onClick={()=>setGroup(g)} className={group===g?'active':''}>{g}</button>)}</nav>
   <div className="notes-layout">
    <aside className="notes-index" aria-label="Study cards">
     <div className="notes-index-title"><strong>{visible.length} study cards</strong><Sparkles size={16}/></div>
     <div className="notes-list">
     {visible.map(p=><button key={p.id} className={'notes-item '+(selected?.id===p.id?'notes-selected':'')} aria-pressed={selected?.id===p.id} onClick={()=>select(p.id)}><span className={'note-gem gem-'+p.group.toLowerCase()}><Code2 size={20}/></span><span><strong>{p.name}</strong><small>{p.group} · {interviewBank.filter(e=>e.pattern===p.id).length||'chapter'}{interviewBank.some(e=>e.pattern===p.id)?' drills':''}</small></span>{data[p.id]?.saved?<Bookmark size={16} fill="currentColor"/>:<ChevronRight size={16}/>}</button>)}
     {!visible.length&&<p className="p-4 text-sm">No matching notes. Try another search or filter.</p>}
     </div>
    </aside>
    {selected?<article className="notes-detail" id="pattern-detail" key={selected.id}>
     <div className="notes-detail-head"><div><span className="notes-chapter">{chapter?.title}</span><h2>{selected.name}</h2><p>{selected.summary}</p></div><button className={'note-save '+(data[selected.id]?.saved?'saved':'')} aria-label={data[selected.id]?.saved?'Remove bookmark':'Bookmark pattern'} aria-pressed={!!data[selected.id]?.saved} onClick={()=>update(selected.id,{saved:!data[selected.id]?.saved})}><Bookmark fill={data[selected.id]?.saved?'currentColor':'none'} size={22}/></button></div>
     <div className="notes-insight"><Target size={23}/><div><h3>Recognize the clues</h3><p>{selected.signals}</p></div></div>
     <div className="notes-method"><h3>How to think about it</h3><ol>{selected.steps.map((s,i)=><li key={s}><span>{i+1}</span>{s}</li>)}</ol></div>
     <div className="notes-facts"><div><h3>The invariant</h3><p>{selected.invariant}</p></div><div><h3>Complexity</h3><p>{selected.complexity}</p></div></div>
     <div className="notes-example"><Lightbulb size={22}/><div><h3>Walkthrough</h3><p>{selected.example}</p></div></div>
     <div className="notes-pitfalls"><h3>Common traps</h3><p>{selected.pitfalls}</p></div>
     {worked&&<section className="notes-code"><div className="notes-code-title"><div><h3>Worked Python example</h3><p>{worked.title}</p></div><button className="notes-filter" onClick={copy}>{copyStatus==='Copied'?<Check size={15}/>:<Code2 size={15}/>} {copyStatus||'Copy code'}</button></div><CodeBlock code={worked.solution}/></section>}
     <section className="notes-personal"><h3>My notes</h3><textarea aria-label="Personal study notes" placeholder="Write the clue you missed or the trick you want to remember…" rows={3} value={data[selected.id]?.note||''} onChange={e=>update(selected.id,{note:e.target.value})}/><small>Notes and bookmarks are stored on this device.</small></section>
     <div className="notes-next"><Link className="jelly-note-secondary" to={user?'/learn/'+selected.world:'/explore'}><BookOpen size={18}/> Chapter <ArrowRight size={17}/></Link>{questions.length>0&&<Link className="jelly-note-button" to={'/arena?pattern='+selected.id}><Swords size={19}/> Practice {questions.length} challenges <ArrowRight size={17}/></Link>}</div>
     {questions.length>0&&<div className="notes-drills">{questions.map(q=><Link key={q.id} to={'/arena?pattern='+selected.id+'&problem='+q.id}><span>{q.title}</span>{arenaHistory[q.id]&&<Check className="cleared" size={16} aria-label="Cleared"/>}<small>{q.difficulty}</small><ArrowRight size={15}/></Link>)}</div>}
    </article>:<div className="notes-detail notes-empty"><Mascot className="w-28"/><h2>No matching notes</h2><p>Try another search or remove a filter.</p></div>}
   </div>
 </div>
}
