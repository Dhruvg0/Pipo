import {loadPyodide} from 'pyodide'
import {evaluate} from '../src/lib/pyChecks.js'
import {interviewBank} from '../src/data/interviews.js'
import {patternById} from '../src/data/patterns.js'
import assert from 'node:assert/strict'
const py=await loadPyodide()
const ids=new Set(),slugs=new Set()
let errors=0
for(const q of interviewBank){
  assert(!ids.has(q.id),q.id); ids.add(q.id)
  assert(!slugs.has(q.lc),q.lc); slugs.add(q.lc)
  assert(patternById[q.pattern],q.pattern)
  const good=evaluate(py,q.solution,q.checks,q.sampleFiles)
  const bad=evaluate(py,q.starter,q.checks,q.sampleFiles)
  if(!good.passed||bad.passed){errors++;console.error(q.id,good.results.filter(r=>!r.passed),bad.passed?'starter passes':'')}
}
console.log(`${interviewBank.length} Arena exercises; ${errors} problems.`)
process.exit(errors?1:0)
