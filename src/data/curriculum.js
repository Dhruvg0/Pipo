import { campaign } from './lessons/expansion.js'
import { worlds } from './lessons/index.js'
// Edit this file to change the worlds shown on the map, the stats strip and the dashboard.
// Totals are derived automatically. World IDs remain stable across theme updates.
export const modules = [
  { id: 1, available: true, kind: 'home', grass: '#6ee7a0', title: 'Python Foundations', world: 'Hello Meadow', level: 'Beginner', lessons: 8, exercises: 16,
    summary: 'Variables, data types, input and output — your first working programs.',
    topics: ['Variables', 'Strings', 'Numbers', 'print() & input()'] },
  { id: 2, available: true, kind: 'loop', grass: '#5eead4', title: 'Control Flow', world: 'Loop Lagoon', level: 'Beginner', lessons: 9, exercises: 18,
    summary: 'Teach your code to make decisions and repeat work with conditions and loops.',
    topics: ['if / elif / else', 'for loops', 'while loops', 'Boolean logic'] },
  { id: 3, available: true, kind: 'func', grass: '#ff8fc7', title: 'Functions', world: 'Function Forge', level: 'Beginner', lessons: 8, exercises: 17,
    summary: 'Package logic into reusable building blocks and keep your code tidy.',
    topics: ['def & return', 'Arguments', 'Scope', 'Lambda'] },
  { id: 4, available: true, kind: 'data', grass: '#ffd166', title: 'Data Structures', world: 'Crate Canyon', level: 'Intermediate', lessons: 9, exercises: 18,
    summary: 'Organise information with the collections Python gives you out of the box.',
    topics: ['Lists & tuples', 'Dictionaries', 'Sets', 'Comprehensions'] },
  { id: 5, available: true, kind: 'files', grass: '#ff9b7a', title: 'Files & Errors', world: 'Bug Basin', level: 'Intermediate', lessons: 8, exercises: 17,
    summary: 'Read and write data, handle failures gracefully and use libraries.',
    topics: ['File I/O', 'Exceptions', 'Modules', 'pip packages'] },
  ...campaign.map((w,i)=>({id:i+6,available:true,world:w.world,title:w.title,kind:w.kind,grass:w.grass,level:w.level,
    summary:w.chapters.map(c=>c.title.replace('Boss: ','')).join(' · '),
    topics:w.chapters.map(c=>c.title.replace('Boss: ',''))})),
]

// Circuit-city names are display only; all lesson IDs and saved progress remain unchanged.
const districtNames=['Syntax Station', 'Loop Junction', 'Function Studio', 'Collection Depot', 'Debug Workshop', 'Object Factory', 'Complexity Lab', 'Array Terminal', 'Pointer Lane', 'Search Switchyard', 'Stack Tower', 'Link Exchange', 'Tree Hub', 'Heap Station', 'Greedy Workshop', 'Backtrack Lab', 'Graph Network', 'Union Junction', 'DP Engine', 'Cipher Vault', 'Range Reactor']
for (const m of modules) {
  m.world=districtNames[m.id-1]??m.world
  m.lessons=worlds[m.id].length
  m.exercises=worlds[m.id].reduce((n,l)=>n+l.exercises.length,0)
}

const sum = (key) => modules.reduce((total, m) => total + m[key], 0)
const roundDown = (n) => Math.floor(n / 10) * 10

const live = modules.filter((m) => m.available)
const liveSum = (key) => live.reduce((total, m) => total + m[key], 0)

export const totals = {
  liveWorlds: live.length,
  liveLessons: liveSum('lessons'),
  liveExercises: liveSum('exercises'),
  modules: modules.length,
  lessons: sum('lessons'),
  exercises: sum('exercises'),
  lessonsLabel: roundDown(sum('lessons')),
  exercisesLabel: roundDown(sum('exercises')),
}
