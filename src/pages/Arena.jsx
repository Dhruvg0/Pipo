import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Check, Search, Swords, Target, Clock, ArrowRight } from 'lucide-react'
import { interviewBank, companyNames } from '../data/interviews'
import { patterns, patternById } from '../data/patterns'
import { modules } from '../data/curriculum'
import { todayString } from '../lib/progress'
import { useAuth } from '../context/useAuth'
import AlgorithmLab from '../components/learn/AlgorithmLab'
import ExercisePanel from '../components/learn/ExercisePanel'
import Button from '../components/ui/Button'
import Mascot from '../components/ui/Mascot'
const getHistory = (key)=>{try {return JSON.parse(localStorage.getItem(key)||'{}') || {}}catch{return {}}}
export default function Arena(){
 const {user}=useAuth()
 return <ArenaView key={user?.id??'guest'} storageKey={'pipo-arena-'+(user?.id??'guest')}/>
}
function ArenaView({storageKey}){
 const [params]=useSearchParams()
 const [pattern,setPattern]=useState(()=>params.get("pattern")||"all")
 const [history,setHistory]=useState(()=>getHistory(storageKey))
 const [query,setQuery]=useState('')
 const [company,setCompany]=useState('All companies')
 const [level,setLevel]=useState('Any difficulty')
 const [unfinished,setUnfinished]=useState(false)
 const [selected,setSelected]=useState(()=>interviewBank.find(e=>e.id===params.get("problem"))||null)
 const [seconds,setSeconds]=useState(0)
 const [round,setRound]=useState(0)
 const [finished,setFinished]=useState(false)
 const filtered=useMemo(()=>interviewBank.filter(e=>
   (pattern==='all'||e.pattern===pattern)&&
   (company==='All companies'||e.companies.some(c=>c.name===company))&&
   (level==='Any difficulty'||e.difficulty===level)&&
   (!unfinished||!history[e.id])&&
   (e.title+' '+e.topic+' '+e.lc+' '+patternById[e.pattern]?.name).toLowerCase().includes(query.toLowerCase())
 ),[query,company,level,unfinished,history,pattern])
 const day=todayString()
 const daily=interviewBank[Math.floor(Date.parse(day+'T00:00:00Z')/86400000)%interviewBank.length]
 useEffect(()=>{
   if(!selected||finished)return
   const t=setInterval(()=>setSeconds(s=>s+1),1000)
   return ()=>clearInterval(t)
 },[selected,finished])
 const open=(e)=>{setSelected(e);setRound(r=>r+1);setSeconds(0);setFinished(false)}
 const complete=()=>{
   setFinished(true)
   setHistory(old=>{
     const next={...old,[selected.id]:{best:Math.min(old[selected.id]?.best??Infinity,seconds),date:day}}
     try{localStorage.setItem(storageKey,JSON.stringify(next))}catch{/* session still works */}
     return next
   })
   return {xpGained:0,lessonCompleted:false}
 }
 const done=interviewBank.filter(e=>history[e.id]).length
 const time=`${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}`
 return <div className="px-4 pt-24 pb-20 sm:px-6">
   <div className="mx-auto max-w-7xl">
     <header className="arena-banner relative overflow-hidden rounded-3xl p-6 sm:p-10">
       <div className="relative z-10 max-w-2xl">
         <div className="flex items-center gap-2 text-sm font-bold text-pipo-teal"><Swords size={20}/> Interview practice</div>
         <h1 className="mt-3 text-4xl font-extrabold sm:text-6xl">The Battle Arena</h1>
         <p className="mt-3 max-w-xl text-slate-200">Choose a problem, sharpen your pattern recognition, and beat your personal best. Campaign locks do not apply here.</p>
         <div className="mt-6 flex flex-wrap gap-5"><span><b className="text-2xl text-white">{done}/{interviewBank.length}</b><span className="block text-xs text-slate-300">Challenges cleared</span></span><span><b className="text-2xl text-white">{companyNames.length}</b><span className="block text-xs text-slate-300">Company filters</span></span></div>
       </div>
       <Mascot className="arena-mascot absolute right-6 bottom-4 w-40 opacity-50 sm:w-52 sm:opacity-100"/>
     </header>
     <div className="my-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#dbd2ef] bg-[#eee8fc] p-5">
       <div><p className="flex items-center gap-2 text-sm font-bold text-[#6043b7]"><Target size={16}/> Daily challenge</p><h2 className="mt-1 text-xl font-extrabold">{daily.title}</h2><p className="text-xs text-slate-300">{daily.difficulty} · {history[daily.id]?'Cleared':'New battle'}</p></div>
       <Button variant="sun" onClick={()=>open(daily)}>Enter battle <ArrowRight size={18}/></Button>
     </div>
     <div className="grid gap-6 lg:grid-cols-[minmax(290px,0.85fr)_minmax(0,1.15fr)]">
       <section className="arena-surface min-w-0 rounded-3xl p-5">
         <h2 className="text-2xl font-extrabold">Choose a challenge</h2>
         <Link to="/patterns" className="arena-notebook-link">Open pattern notebook <ArrowRight size={15}/></Link>
         <label className="mt-4 flex items-center gap-2 rounded-xl border border-white/20 px-3 py-2"><Search size={18}/><input aria-label="Search problems" className="w-full bg-transparent outline-none" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search pattern or title"/></label>
         <div className="mt-3 grid gap-2 sm:grid-cols-2">
           <select aria-label="Company filter" value={company} onChange={e=>setCompany(e.target.value)} className="arena-select"><option>All companies</option>{companyNames.map(c=><option key={c}>{c}</option>)}</select>
           <select aria-label="Difficulty" value={level} onChange={e=>setLevel(e.target.value)} className="arena-select">{['Any difficulty','Easy','Medium','Hard'].map(x=><option key={x}>{x}</option>)}</select>
         </div>
         <select aria-label="Pattern filter" className="arena-select mt-3 w-full" value={pattern} onChange={e=>setPattern(e.target.value)}><option value="all">All patterns</option>{patterns.filter(p=>interviewBank.some(e=>e.pattern===p.id)).map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select>
         <label className="mt-3 flex gap-2 text-sm"><input type="checkbox" checked={unfinished} onChange={e=>setUnfinished(e.target.checked)}/> Unsolved only</label>
         <p className="mt-3 text-xs text-slate-400">{filtered.length} matches. Company labels are community reports, not official or guaranteed questions.</p>
         <div className="mt-3 max-h-[620px] space-y-2 overflow-y-auto pr-1">
           {filtered.map(e=><button type="button" key={e.id} onClick={()=>open(e)} aria-pressed={selected?.id===e.id} className={`arena-question w-full rounded-xl border p-3 text-left ${selected?.id===e.id?'border-pipo-teal bg-pipo-teal/15':'border-white/10 bg-white/5'}`}>
             <div className="flex items-center gap-2"><span className="min-w-0 flex-1 font-bold text-white">{e.title}</span>{history[e.id]&&<Check size={17} className="text-leaf"/>}<span className="text-xs font-bold text-sun">{e.difficulty}</span></div><p className="mt-1 text-xs text-slate-400">{patternById[e.pattern]?.name} · {modules.find(m=>m.id===e.worldId)?.title}</p><p className="mt-1 text-xs text-pipo-teal">{e.companies.map(c=>c.name).join(' · ')||'General practice'}</p>
           </button>)}
           {!filtered.length&&<p className="p-4 text-sm">No matching challenges. Change a filter or search term.</p>}
         </div>
       </section>
       <section className="min-w-0">
         {selected?<div className="panel p-5 sm:p-7">
           <div className="mb-4 flex flex-wrap items-center justify-between gap-2"><span className="flex items-center gap-2 rounded-lg bg-ink px-3 py-2 text-sm font-bold text-white"><Clock size={16}/>{time} {finished?'· Cleared':''}</span>{history[selected.id]&&<span className="text-xs font-bold">Best: {history[selected.id].best}s · {history[selected.id].date}</span>}</div>
           <Link className="arena-notebook-link mb-4" to={'/patterns?pattern='+selected.pattern}>Review {patternById[selected.pattern]?.name} <ArrowRight size={15}/></Link>
           <AlgorithmLab key={selected.id} slug={selected.starter.match(/def (\w+)/)?.[1]}/>
           <ExercisePanel key={selected.id+round} exercise={selected} index={0} total={1} alreadyDone={false} onPass={complete} onNext={()=>{const next=filtered.find(e=>e.id!==selected.id&&!history[e.id]);if(next)open(next);else setSelected(null)}} isLast={false}/>
           <Link className="mt-4 inline-block text-sm font-bold text-ink underline" to={`/learn/${selected.worldId}`}>View campaign world</Link>
         </div>:<div className="arena-surface grid min-h-[420px] place-items-center rounded-3xl p-8 text-center"><div><Mascot className="mx-auto w-28"/><h2 className="mt-5 text-2xl font-bold">Ready for battle?</h2><p className="mt-2 text-slate-300">Pick an exercise to open the Python editor.</p></div></div>}
         <p className="mt-4 text-xs text-slate-400">Arena records are saved on this device. Practice does not award campaign XP or skip world gates.</p>
       </section>
     </div>
   </div>
 </div>
}
