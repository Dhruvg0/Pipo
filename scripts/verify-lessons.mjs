// Runs every lesson example and every exercise solution in real Python to prove the content works.
import { loadPyodide } from 'pyodide'
import { evaluate, normalize, runOnce } from '../src/lib/pyChecks.js'
import { world1Lessons } from '../src/data/lessons/world1.js'

const worlds = { 1: world1Lessons }
const py = await loadPyodide()
let problems = 0
let examples = 0
let exercises = 0
const fail = (msg) => { problems++; console.error(`  ✗ ${msg}`) }

for (const [worldId, lessons] of Object.entries(worlds)) {
  for (const lesson of lessons) {
    console.log(`World ${worldId} · Lesson ${lesson.id}: ${lesson.title}`)
    for (const s of lesson.sections) {
      if (!s.code) continue
      examples++
      const r = runOnce(py, s.code, { inputs: s.inputs ?? [] })
      if (r.error) fail(`example "${s.heading}" crashed: ${r.error.message}`)
      else if (normalize(r.out) !== normalize(s.output ?? '')) fail(`example "${s.heading}" printed ${JSON.stringify(normalize(r.out))}, lesson says ${JSON.stringify(s.output)}`)
    }
    for (const ex of lesson.exercises) {
      exercises++
      const good = evaluate(py, ex.solution, ex.checks)
      if (!good.passed) fail(`solution for ${ex.id} fails: ${good.results.filter((x) => !x.passed).map((x) => `${x.label} → ${x.detail}`).join('; ')}`)
      const bad = evaluate(py, ex.starter, ex.checks)
      if (bad.passed) fail(`starter code for ${ex.id} already passes (exercise gives the answer away)`)
    }
  }
}
console.log(`\nChecked ${examples} examples and ${exercises} exercises. ${problems ? `${problems} problem(s) found.` : 'All good ✓'}`)
process.exit(problems ? 1 : 0)
