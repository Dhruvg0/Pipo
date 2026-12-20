import assert from 'node:assert/strict'
import {modules,totals} from '../src/data/curriculum.js'
import {worlds} from '../src/data/lessons/index.js'
import {interviewBank, companyNames} from '../src/data/interviews.js'
import {deriveProgress,XP_PER_EXERCISE,XP_PER_LESSON} from '../src/lib/progress.js'
import {levels} from '../src/data/levels.js'
import {runProgram} from '../src/lib/pipoInterpreter.js'
const ids=new Set()
for (const m of modules){
 assert.equal(m.id,modules.indexOf(m)+1)
 assert.equal(m.lessons,worlds[m.id].length)
 for (const [i,l] of worlds[m.id].entries()){
  assert.equal(l.id,i+1)
  assert(l.sections.length&&l.exercises.length)
  for(const e of l.exercises){
   assert.match(e.id,/^[0-9]{1,2}-[0-9]{1,2}-[a-z]$/)
   assert(!ids.has(e.id));ids.add(e.id)
   assert(e.checks.length)
  }
 }
}
assert.equal(ids.size,totals.exercises)
const full=deriveProgress(Object.fromEntries([...ids].map(id=>[id,'2026-12-16T12:00:00Z'])),worlds,'2026-12-16')
assert.equal(full.lessonsDone,totals.lessons)
assert.equal(full.xp,totals.exercises*XP_PER_EXERCISE+totals.lessons*XP_PER_LESSON)
assert(Object.values(full.worldsDone).every(Boolean))
for(const e of interviewBank){assert(e.lc);assert(e.companies.every(c=>companyNames.includes(c.name)&&c.url.startsWith('https://github.com/')))}
const move=n=>`for i in range(${n}):\n    move()\n`
const right='turn_right()\n',left='turn_left()\n'
const programs=[
 move(3),move(6),move(4)+right+move(3),
 left+move(1)+right+move(4)+right+move(1),
 'for i in range(4):\n    move()\n    turn_right()\n    move()\n    turn_left()\n',
 move(5)+left+move(4)+left+move(5),
 move(6)+right+move(6)+right+move(6)+right+move(4)+right+move(4)+right+move(1)+right+move(1),
 move(1)+right+move(2)+left+move(2)+left+move(4)+right+move(3)+right+move(2)
]
for(let i=0;i<levels.length;i++){
 const run=runProgram(levels[i],programs[i])
 assert(run.reached,levels[i].title)
 assert(!levels[i].requiresLoop||run.usedLoop,levels[i].title)
}
console.log(`Verified ${modules.length} worlds, ${totals.lessons} lessons, ${ids.size} unique exercises, ${interviewBank.length} arena problems and ${levels.length} maze routes.`)
