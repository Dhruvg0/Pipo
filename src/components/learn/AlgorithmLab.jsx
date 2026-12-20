import {useState} from 'react'
import {ArrowLeft,ArrowRight,RotateCcw} from 'lucide-react'
const demos = {
 binary_search:{title:'Binary search',values:[-1,0,3,5,9,12],steps:[
  {a:[0,1,2,3,4,5],hit:2,desc:'Target = 9. Midpoint is index 2 (3). Discard indices 0 through 2.'},
  {a:[3,4,5],hit:4,desc:'Midpoint of the remaining range is index 4 (9). Target found.'}
 ]},
 two_sum:{title:'Hash-map lookup',values:[2,7,11,15],steps:[
  {a:[0],hit:0,desc:'Target = 9. Complement of 2 is 7. Store 2 → index 0.'},
  {a:[0,1],hit:1,desc:'Complement of 7 is 2. It is already stored. Return [0, 1].'}
 ]},
 max_area:{title:'Two pointers',values:[1,8,6,2,5,4,8,3,7],steps:[
  {a:[0,8],hit:0,desc:'Width 8 × min(1,7) = 8. Move the left pointer because height 1 limits the area.'},
  {a:[1,8],hit:8,desc:'Width 7 × min(8,7) = 49. Best = 49. Move the right pointer.'},
  {a:[1,7],hit:7,desc:'Width 6 × min(8,3) = 18. Best stays 49. Continue shrinking toward the centre.'},
  {a:[1,6],hit:6,desc:'Width 5 × min(8,8) = 40. Best stays 49. Either pointer can move on a tie.'}
 ]},
 max_window:{title:'Fixed sliding window',values:[1,4,2,8],steps:[
  {a:[0,1],hit:1,desc:'Initial window sum = 1 + 4 = 5.'},
  {a:[1,2],hit:2,desc:'Subtract outgoing 1, add incoming 2. Sum = 6.'},
  {a:[2,3],hit:3,desc:'Subtract outgoing 4, add incoming 8. Sum = 10, the best sum.'}
 ]},
 range_sums:{title:'Prefix sum construction',values:[0,2,6,5],steps:[
  {a:[0],hit:0,desc:'Prefix starts at 0.'},{a:[0,1],hit:1,desc:'Add first input 2: prefix[1] = 2.'},{a:[0,1,2],hit:2,desc:'Add 4: prefix[2] = 6.'},{a:[0,1,2,3],hit:3,desc:'Add -1: prefix[3] = 5. Sum of range [1,3) = 5 - 2 = 3.'}
 ]},
 warmer_days:{title:'Monotonic stack',values:[73,74,75,71,69,72,76,73],steps:[
  {a:[0],hit:0,desc:'Push index 0; it has no warmer day yet.'},{a:[1],hit:1,desc:'74 resolves index 0: wait 1 day. Push index 1.'},{a:[2],hit:2,desc:'75 resolves index 1: wait 1 day.'},{a:[2,3,4],hit:4,desc:'71 and 69 are cooler: keep their indices on the stack.'},{a:[2,5],hit:5,desc:'72 resolves 69 and 71, but not 75.'},{a:[6],hit:6,desc:'76 resolves 72 and 75; push index 6.'},{a:[6,7],hit:7,desc:'73 cannot resolve 76. Remaining indices get zero.'}
 ]},
 stairs:{title:'Dynamic programming',values:[1,1,2,3,5,8],steps:[
  {a:[0,1],hit:1,desc:'Base cases: one way to stand still and one way to climb one stair.'},
  {a:[0,1,2],hit:2,desc:'Two stairs: 1 + 1 = 2 ways.'},{a:[1,2,3],hit:3,desc:'Three stairs: 1 + 2 = 3 ways.'},{a:[2,3,4],hit:4,desc:'Four stairs: 2 + 3 = 5 ways.'},{a:[3,4,5],hit:5,desc:'Five stairs: 3 + 5 = 8 ways.'}
 ]}
}
export default function AlgorithmLab({slug}){
 const demo=demos[slug?.replaceAll('-','_')]
 const [step,setStep]=useState(0)
 if(!demo)return null
 const current=demo.steps[step]
 return <section className="algo-lab my-6 rounded-2xl p-4 text-white">
  <h2 className="text-lg font-extrabold !text-white">{demo.title} simulator</h2>
  <p className="mt-1 text-xs text-slate-300">Step through the algorithm</p>
  <div className="my-5 flex flex-wrap justify-center gap-2">
    {demo.values.map((v,i)=><div key={i} className="text-center"><div className={`lab-cell ${current.hit===i?'lab-hit':current.a.includes(i)?'lab-active':''}`}>{v}</div><small className="text-slate-300">{i}</small></div>)}
  </div>
  <p aria-live="polite" className="min-h-20 text-sm leading-relaxed text-slate-200">{current.desc}</p>
  <div className="flex items-center justify-between gap-2"><button type="button" className="sector-btn" aria-label="Previous step" disabled={!step} onClick={()=>setStep(s=>s-1)}><ArrowLeft size={18}/></button><span className="text-xs text-slate-300">{step+1} / {demo.steps.length}</span><button type="button" className="sector-btn" aria-label="Reset steps" onClick={()=>setStep(0)}><RotateCcw size={18}/></button><button type="button" className="sector-btn" aria-label="Next step" disabled={step===demo.steps.length-1} onClick={()=>setStep(s=>s+1)}><ArrowRight size={18}/></button></div>
 </section>
}
